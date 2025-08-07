import { Controller, Post } from '@nestjs/common';
import { OnboardingService } from 'src/services/onboarding/onboarding.service';

@Controller('onboarding')
export class OnboardingController {
  constructor(private readonly OnboardingService: OnboardingService) {}

  /**
   * A simple rest api example to call and start workflows.
   */
  @Post()
  async onboarding() {
    const workflowId: string = await this.OnboardingService.onboarding();

    return {
      workflowId,
    };
  }
}
