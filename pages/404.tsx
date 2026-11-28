import Head from 'next/head';

import { NotFoundView } from '../app/components/site/NotFoundView';

export default function NotFoundPage() {
  return (
    <>
      <Head>
        <title>404: This page could not be found. | Benjamin Scott</title>
      </Head>
      <NotFoundView />
    </>
  );
}
