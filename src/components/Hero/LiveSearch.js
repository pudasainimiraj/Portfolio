import React, { useEffect, useRef, useState } from 'react';

import { live } from '../../constants/constants';
import evaluation from '../../data/evaluation.json';
import { closestQuestions } from '../../lib/closest.mjs';
import {
  Back,
  Box,
  Caption,
  Field,
  Form,
  Input,
  Label,
  Labelled,
  Message,
  Question,
  QuestionList,
  Recorded,
  Reply,
  Result,
  ResultHead,
  ResultList,
  ResultMeta,
  ResultText,
  ResultTitle,
  Select,
  Submit,
} from './LiveSearchStyles';

const searchable = (repo) => repo.status === 'searchable' || repo.status === 'searchable_partial';

// Two hits, one hit in another repository, one miss and one question that no discussion answers.
const SHOWN = ['q10', 'q16', 'q19', 'q08', 'q21'].map((id) => evaluation.questions.find((q) => q.id === id));

const verdict = ({ answerable, rank, score }) => {
  if (!answerable) {
    return `No discussion answers this question. ContextTrace still returned these passages, with ${score >= 0.8 ? 'high' : 'low'} confidence.`;
  }
  if (rank === null) return 'A miss: the labelled answer is not in the first five passages.';
  if (rank > 3) return `A miss in the top 3: the labelled answer is at rank ${rank}.`;
  return `A hit: the labelled answer is at rank ${rank}.`;
};

// A call to the service. No reply in time counts as a failure of the service.
const TIMEOUT = 6000;
async function call(path, init) {
  const abort = new AbortController();
  const timer = setTimeout(() => abort.abort(), TIMEOUT);
  try {
    const res = await fetch(`${live.api}${path}`, { ...init, signal: abort.signal });
    const data = await res.json().catch(() => null);
    if (res.ok && data) return data;
    throw Object.assign(new Error((data && data.message) || ''), { status: res.status });
  } catch (error) {
    if (abort.signal.aborted) error.status = 504;
    throw error;
  } finally {
    clearTimeout(timer);
  }
}

const search = (repositoryId, query, mode) =>
  call('/api/search', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ repositoryId, query, limit: 3, ...(mode && { mode }) }),
  });

// A visitor asks a question about one indexed repository and reads the passages ContextTrace
// returns, each linked to its GitHub source. The recorded questions show the real results of the
// evaluation run. They work without the service, and the text field appears only when the service
// answers.
const LiveSearch = ({ onAnswer }) => {
  const box = useRef(null);
  // The number of the last request. A reply to an older one must not replace a newer answer.
  const turn = useRef(0);
  // The recorded question that the visitor picked last.
  const picked = useRef('');
  const [repos, setRepos] = useState([]);
  const [repoId, setRepoId] = useState('');
  const [query, setQuery] = useState('');
  const [state, setState] = useState({ kind: 'idle' });
  const ready = repos.length > 0;

  useEffect(() => {
    let active = true;
    call('/api/repositories')
      .then((data) => {
        const list = data.repositories.filter(searchable);
        if (!active || list.length === 0) return;
        setRepos(list);
        setRepoId(String(list[0].id));
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  // Starts a request and gives the function that shows its result, if no newer request started.
  const begin = () => {
    turn.current += 1;
    const mine = turn.current;
    return (next) => {
      if (mine === turn.current) setState(next);
    };
  };

  // The last answer stays, in a weaker colour, until the next one is there.
  const wait = (old) => ({ ...old, loading: true });

  const ask = async (question) => {
    const show = begin();
    picked.current = question.id;
    setQuery(question.question);
    show(wait);
    try {
      const { default: answers } = await import('../../data/recordedAnswers.json');
      show({ kind: 'recorded', question, asked: question.question, results: answers[question.id] });
    } catch (error) {
      show({ kind: 'error', message: 'Unable to load the recorded answers. Try again.' });
    }
  };

  // The hero lights the passages of the repository that the recorded question is about.
  useEffect(() => {
    onAnswer(state.kind === 'recorded' ? state.question : null);
  }, [state, onAnswer]);

  // The command palette asks a recorded question from any place on the page.
  useEffect(() => {
    const onAsk = (event) => ask(evaluation.questions.find((q) => q.id === event.detail));
    window.addEventListener('ask-question', onAsk);
    return () => window.removeEventListener('ask-question', onAsk);
  }, []);

  const onSubmit = async (event) => {
    event.preventDefault();
    const q = query.trim();
    if (!q || loading) return;
    const recorded = evaluation.questions.find((r) => r.question === q);
    if (recorded) {
      ask(recorded);
      return;
    }
    const repo = repos.find((r) => String(r.id) === repoId);
    const show = begin();
    show(wait);
    try {
      let response;
      let fallback = false;
      try {
        response = await search(repo.id, q);
      } catch (error) {
        if (!(error.status >= 500)) throw error;
        // The semantic index can be paused; keyword search still answers.
        response = await search(repo.id, q, 'keyword');
        fallback = true;
      }
      show({ kind: 'done', response, fallback, asked: q, repo: repo.full_name, results: response.results });
    } catch (error) {
      // A 4xx message from the API says what to change in the query.
      show(
        error.status < 500 && error.message
          ? { kind: 'error', message: error.message }
          : { kind: 'offline', close: closestQuestions(q, evaluation.questions) }
      );
    }
  };

  const { kind, loading, asked, results = [], close = [] } = state;
  const answered = results.length > 0;

  const back = () => {
    begin()({ kind: 'idle' });
    setQuery('');
  };

  // The questions and the answer share one place. When the control with the focus goes away, the
  // focus goes to the first control of the part that takes its place.
  useEffect(() => {
    if (turn.current > 0 && !loading && document.activeElement === document.body) {
      (box.current.querySelector('[data-picked]') || box.current.querySelector('[data-first]')).focus({ preventScroll: true });
    }
  }, [answered, loading]);

  const status = {
    error: () => state.message,
    offline: () =>
      `The live service does not answer right now. ${
        close.length > 0 ? 'These recorded questions are close to yours.' : 'Pick a recorded question instead.'
      }`,
    recorded: () => verdict(state.question),
    done: () => {
      if (!answered) return state.response.message || 'No supporting discussion was found for this query.';
      const found = `Passages found in ${state.repo}: ${results.length}.`;
      return state.fallback ? `${found} These are keyword matches, because the semantic index is paused right now.` : found;
    },
  }[kind];

  return (
    <Box id="ask" ref={box} data-live data-ui>
      <Form onSubmit={onSubmit}>
        {/* An answer has its question as the title when there is no text field that shows it. */}
        <Label htmlFor="live-query">
          {answered && !ready ? asked : 'Ask ContextTrace about a repository’s issues and pull requests'}
        </Label>
        <Field hidden={!ready}>
          <Select aria-label="Repository" value={repoId} onChange={(e) => setRepoId(e.target.value)}>
            {repos.map((r) => (
              <option key={r.id} value={r.id}>
                {r.full_name}
              </option>
            ))}
          </Select>
          <Input
            id="live-query"
            name="q"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={live.placeholder}
            autoComplete="off"
            required
          />
          <Submit type="submit" aria-disabled={loading}>
            {loading ? 'Searching…' : 'Search'}
          </Submit>
        </Field>
      </Form>

      <Reply>
        {/* Only this short text is announced; the passages are read on demand. */}
        <Message role="status">
          {loading ? 'Searching…' : status && `${answered && ready ? `“${asked}” ` : ''}${status()}`}
        </Message>
        {answered && (
          <Back type="button" data-first onClick={back}>
            Back to the questions
          </Back>
        )}
      </Reply>

      {answered ? (
        <ResultList key={asked} aria-busy={loading}>
          {results.map((r) => (
            <Result key={r.url || r.passage_id} data-passage>
              <ResultHead>
                <ResultTitle href={r.url || r.source_url} title={`${r.title} #${r.number}`} target="_blank" rel="noopener noreferrer">
                  {r.title} #{r.number}
                </ResultTitle>
                {r.labelled && <Labelled>Labelled answer</Labelled>}
              </ResultHead>
              <ResultMeta>
                {r.locator}
                {r.author ? `, by ${r.author}` : ''}, {r.match ? `${r.match} match` : `score ${r.score.toFixed(3)}`}
              </ResultMeta>
              <ResultText>{r.excerpt}</ResultText>
            </Result>
          ))}
        </ResultList>
      ) : (
        <Recorded>
          {close.length === 0 && (
            <p>
              {ready ? 'Or pick' : 'Pick'} a question. {live.recorded}
            </p>
          )}
          <QuestionList>
            {(close.length > 0 ? close : SHOWN).map((q, i) => (
              <li key={q.id}>
                <Question
                  type="button"
                  data-first={i === 0 || undefined}
                  data-picked={q.id === picked.current || undefined}
                  onClick={() => ask(q)}
                >
                  {q.question}
                </Question>
              </li>
            ))}
          </QuestionList>
        </Recorded>
      )}
      <Caption>
        {!answered && `${live.caption} `}
        <a href={live.evaluation} target="_blank" rel="noopener noreferrer">
          Read the evaluation
        </a>{' '}
        or{' '}
        <a href={live.demo} target="_blank" rel="noopener noreferrer">
          open the full demo
        </a>
        .
      </Caption>
    </Box>
  );
};

export default LiveSearch;
