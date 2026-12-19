import { Component } from '@angular/core';
import { environment } from '../../../environments/environment';
import { MICROSERVICES } from '../../core/models/microservice';
import { ServiceStatusComponent } from '../../shared/service-status/service-status.component';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [ServiceStatusComponent],
  template: `
    <h1>Backend status</h1>
    <p class="lead">
      Each card calls its microservice through the API Gateway
      (<code>{{ gatewayUrl }}</code>).
    </p>
    <div class="grid">
      @for (s of services; track s.key) {
        <app-service-status [service]="s" />
      }
    </div>
  `,
  styles: `
    .lead { color: #556; }
    .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 16px; }
  `,
})
export class DashboardComponent {
  readonly services = MICROSERVICES;
  readonly gatewayUrl = environment.gatewayUrl;
}
