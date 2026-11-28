'use client';

import { ServicePage } from '../components/site/ServicePage';
import { services } from '../lib/services';

export default function IAmAnAISoftwareDeveloper() {
  return <ServicePage content={services['i-am-an-ai-software-developer']} />;
}
