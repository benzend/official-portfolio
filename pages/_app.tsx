import type { AppProps } from 'next/app';

import { FontVars, montserratItalic } from '../app/lib/fonts';

import '../app/globals.css';

export default function App({ Component, pageProps }: AppProps) {
  return (
    <>
      <FontVars />
      <span hidden className={montserratItalic.className} aria-hidden="true" />
      <Component {...pageProps} />
    </>
  );
}
