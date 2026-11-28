'use client';

import { ServicePage } from '../components/site/ServicePage';
import { services } from '../lib/services';

export default function IBuildWebsites() {
  return <ServicePage content={services['i-build-websites']} />;
}
