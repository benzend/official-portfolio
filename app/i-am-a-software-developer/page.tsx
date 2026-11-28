'use client';

import { ServicePage } from '../components/site/ServicePage';
import { services } from '../lib/services';

export default function IAmASoftwareDeveloper() {
  return <ServicePage content={services['i-am-a-software-developer']} />;
}
