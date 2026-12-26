import Head from 'next/head';
import * as React from 'react';
import Theme from '../styles/theme';


export default function App({ Component, pageProps }) {
  return (
    <>
      <Head>
        {/* "cover" gives the bar on phones the size of the area around the home indicator. */}
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
      </Head>
      <Theme>
        <Component {...pageProps} />
        </Theme>
    </>
  );
}
