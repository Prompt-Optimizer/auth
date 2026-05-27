import { Inject, Injectable } from '@nestjs/common';
import type { WelcomeEmailEvent } from '@prompt-optimizer/common-lib/notification-events';
import { RmqPublisher } from '@prompt-optimizer/common-lib/rmq';

import { NOTIFICATION_ROUTING_KEYS } from './constants/notification-routing-keys';

export const AUTH_NOTIFICATION_PUBLISHER = Symbol('AUTH_NOTIFICATION_PUBLISHER');

@Injectable()
export class NotificationPublisher {
  constructor(@Inject(AUTH_NOTIFICATION_PUBLISHER) private readonly publisher: RmqPublisher) {}

  publishWelcomeEmail(event: WelcomeEmailEvent): void {
    this.publisher.publish(NOTIFICATION_ROUTING_KEYS.EMAIL_WELCOME, event);
  }
}
