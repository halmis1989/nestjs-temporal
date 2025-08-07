import { Injectable } from '@nestjs/common';
import { Activity, ActivityMethod } from 'nestjs-temporal-core';

@Activity()
@Injectable()
export class OnboardingActivities {
  @ActivityMethod({
    name: 'checkCustomer',
    timeout: '1s',
  })
  async checkCustomer(email: string) {
    console.log('CHeck customer ...');
  }
}
