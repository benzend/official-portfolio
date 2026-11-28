import type { Metadata } from 'next';

import { NotFoundView } from './components/site/NotFoundView';

export const metadata: Metadata = {
  title: '404: This page could not be found.',
};

export default function NotFound() {
  return <NotFoundView />;
}
