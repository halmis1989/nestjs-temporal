import { proxyActivities } from '@temporalio/workflow';
import type { OnboardingActivities } from 'src/activities/onboarding.activity';

const { checkCustomer } = proxyActivities<OnboardingActivities>({});

/**
 * An example function to simulate a workflow.
 */
export async function processWorkflow(): Promise<void> {
  console.log('server started');
  // Step 1. - Check customer
  await checkCustomer('my-customer.example@gmail.com');
}
