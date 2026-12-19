import { Component } from '@angular/core';
import { MICROSERVICES } from '../../core/models/microservice';
import { ServiceStatusComponent } from '../../shared/service-status/service-status.component';

@Component({
  selector: 'app-campaign',
  standalone: true,
  imports: [ServiceStatusComponent],
  template: `
    <h1>Campaign</h1>
    <app-service-status [service]="service" />
    <p class="todo">The Campaign screens go here.</p>
  `,
  styles: `
    app-service-status { display: block; max-width: 420px; }
    .todo { color: #889; margin-top: 24px; }
  `,
})
export class CampaignComponent {
  readonly service = MICROSERVICES.find((s) => s.key === 'campaign')!;
}
