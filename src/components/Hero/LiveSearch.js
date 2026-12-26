import React, { useEffect, useRef, useState } from 'react';

import { live } from '../../constants/constants';
import evaluation from '../../data/evaluation.json';
import { closestQuestions } from '../../lib/closest.mjs';
import {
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
  Result,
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

async function search(repositoryId, query, mode) {
  const body = { repositoryId, query, limit: 3 };
  if (mode) body.mode = mode;
  const res = await fetch(`${live.api}/api/search`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(body),
  });
  const data = await res.json().catch(() => null);
  if (!res.ok) {
    const error = new Error((data && data.message) || '');
    error.status = res.status;
    throw error;
  }
  return data;
}

const Questions = ({ questions, asked, onAsk }) => (
  <QuestionList>
    {questions.map((q) => (
      <li key={q.id}>
        <Question type="button" aria-pressed={q.id === asked} onClick={() => onAsk(q)}>
          {q.question}
        </Question>
      </li>
    ))}
  </QuestionList>
);

// A visitor asks a question about one indexed repository and reads the passages ContextTrace
// returns, each linked to its GitHub source. The recorded questions show the real results of the
// evaluation run, so the box works when the service does not. Without script the form opens the
// same search on the ContextTrace demo.
const LiveSearch = () => {
  const service = useRef(null);
  const [repos, setRepos] = useState([]);
  const [repoId, setRepoId] = useState('');
  const [query, setQuery] = useState('');
  const [state, setState] = useState({ kind: 'idle' });

  useEffect(() => {
    let active = true;
    // An empty list means that the service does not answer.
    service.current = fetch(`${live.api}/api/repositories`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => (data ? data.repositories.filter(searchable) : []))
      .catch(() => []);
    service.current.then((list) => {
      if (!active || list.length === 0) return;
      setRepos(list);
      setRepoId(String(list[0].id));
    });
    return () => {
      active = false;
    };
  }, []);

  const ask = async (question) => {
    setQuery(question.question);
    try {
      const { default: answers } = await import('../../data/recordedAnswers.json');
      setState({ kind: 'recorded', question, results: answers[question.id] });
    } catch (error) {
      setState({ kind: 'error', message: 'Unable to load the recorded answers. Try again.' });
    }
  };

  // The command palette asks a recorded question from any place on the page.
  useEffect(() => {
    const onAsk = (event) => ask(evaluation.questions.find((q) => q.id === event.detail));
    window.addEventListener('ask-question', onAsk);
    return () => window.removeEventListener('ask-question', onAsk);
  }, []);

  const onSubmit = async (event) => {
    event.preventDefault();
    const q = query.trim();
    if (!q) return;
    const recorded = evaluation.questions.find((r) => r.question === q);
    if (recorded) {
      ask(recorded);
      return;
    }
    const offline = { kind: 'offline', questions: closestQuestions(q, evaluation.questions) };
    setState({ kind: 'loading' });
    const list = await service.current;
    const repo = list.find((r) => String(r.id) === repoId) || list[0];
    if (!repo) {
      setState(offline);
      return;
    }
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
      setState({ kind: 'done', response, fallback });
    } catch (error) {
      // A 4xx message from the API says what to change in the query.
      setState(error.status < 500 && error.message ? { kind: 'error', message: error.message } : offline);
    }
  };

  const loading = state.kind === 'loading';
  const results = state.kind === 'done' ? state.response.results : state.results || [];

  const status = {
    error: () => state.message,
    offline: () =>
      `The live service does not answer right now. ${
        state.questions.length > 0 ? 'These recorded questions are close to yours.' : 'Pick a recorded question instead.'
      }`,
    recorded: () => verdict(state.question),
    done: () => {
      if (results.length === 0) return state.response.message || 'No supporting discussion was found for this query.';
      return state.fallback ? 'Keyword matches. The semantic index is paused right now.' : `Passages found: ${results.length}.`;
    },
  }[state.kind];

  return (
    <Box id="ask" data-live data-ui>
      <Form action={`${live.demo}/r/${live.fallbackRepo}`} method="get" onSubmit={onSubmit}>
        <Label htmlFor="live-query">Ask ContextTrace about a repository’s issues and pull requests</Label>
        <Field>
          {repos.length > 0 && (
            <Select aria-label="Repository" value={repoId} onChange={(e) => setRepoId(e.target.value)}>
              {repos.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.full_name}
                </option>
              ))}
            </Select>
          )}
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
          <Submit type="submit" disabled={loading}>
            {loading ? 'Searching…' : 'Search'}
          </Submit>
        </Field>
      </Form>

      <Recorded>
        <p id="recorded-questions">{live.recorded}</p>
        <Questions questions={SHOWN} asked={state.kind === 'recorded' ? state.question.id : ''} onAsk={ask} />
      </Recorded>

      {/* Only this short text is announced; the passages are read on demand. */}
      <Message role="status">{status ? status() : ''}</Message>
      {state.kind === 'offline' && <Questions questions={state.questions} onAsk={ask} />}
      {results.length > 0 && (
        <ResultList key={state.kind === 'recorded' ? state.question.id : 'live'}>
          {results.map((r) => (
            <Result key={r.url || r.passage_id}>
              <ResultTitle href={r.url || r.source_url} target="_blank" rel="noopener noreferrer">
                {r.title} #{r.number}
              </ResultTitle>
              {r.labelled && <Labelled>Labelled answer</Labelled>}
              <ResultMeta>
                {r.locator}
                {r.author ? `, by ${r.author}` : ''}, {r.match ? `${r.match} match` : `score ${r.score.toFixed(3)}`}
              </ResultMeta>
              <ResultText>{r.excerpt}</ResultText>
            </Result>
          ))}
        </ResultList>
      )}

      <Caption>
        {live.caption}{' '}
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
