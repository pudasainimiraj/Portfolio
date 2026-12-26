# Portfolio

The personal site of Miraj Pudasaini, an AI engineer in London. It is a one-page Next.js 12 site with styled-components, exported as static HTML. DigitalOcean builds `main` on each push and serves the site at https://miraj.com.np. Every line of text on the page comes from one file, `src/constants/constants.js`, so a content change never touches a component.

## Run it

```
npm install
npm run dev
```

Open http://localhost:3000.

## Test

```
npm run build && npm test
```

`tests/content-lock.json` holds the text, the headings, the links and the metadata of the page. The test fails when one of them is lost or changed, so a design change cannot change the content by accident. New text is allowed. To record a wanted content change:

```
npm run build && UPDATE_CONTENT_LOCK=1 npm test
```

A second test keeps the first-load JavaScript at 140 KB gzipped or less.

## Build and deploy

```
npm run build    # static site in out/
npm run deploy   # builds with the /Portfolio base path and pushes out/ to the gh-pages branch
```

The CV link serves `public/Miraj-Pudasaini-CV.pdf`. Its source is `docs/cv/cv.html`. To regenerate the PDF after editing the HTML:

```
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --disable-gpu --no-pdf-header-footer \
  --print-to-pdf=public/Miraj-Pudasaini-CV.pdf "file://$PWD/docs/cv/cv.html"
```
