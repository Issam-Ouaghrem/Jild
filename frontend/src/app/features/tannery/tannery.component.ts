import { Component } from '@angular/core';
import { MICROSERVICES } from '../../core/models/microservice';
import { ServiceStatusComponent } from '../../shared/service-status/service-status.component';

@Component({
  selector: 'app-tannery',
  standalone: true,
  imports: [ServiceStatusComponent],
  template: `
    <h1>Tannery</h1>
    <app-service-status [service]="service" />
    <p class="todo">The Tannery screens go here.</p>
  `,
  styles: `
    app-service-status { display: block; max-width: 420px; }
    .todo { color: #889; margin-top: 24px; }
  `,
})
export class TanneryComponent {
  readonly service = MICROSERVICES.find((s) => s.key === 'tannery')!;
}
