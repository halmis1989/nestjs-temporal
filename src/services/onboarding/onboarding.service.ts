import { Injectable } from '@nestjs/common';
import { TemporalService } from 'nestjs-temporal-core';

@Injectable()
export class OnboardingService {
  constructor(private readonly temporal: TemporalService) {}

  /**
   * Progress onboarding.
   */
  async onboarding(): Promise<string> {
    const { workflowId } = await this.temporal.startWorkflow(
      'processWorkflow',
      [],
      {
        taskQueue: 'onboarding',
        workflowId: 'custom-workflow-' + new Date().toString(),
      },
    );

    return workflowId;
  }
}
