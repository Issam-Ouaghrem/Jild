import { Component, inject, input, OnInit, signal } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { GatewayService } from '../../core/services/gateway.service';
import { Microservice } from '../../core/models/microservice';

type Status = 'loading' | 'up' | 'down';

/** Calls GET /api/<service>/hello through the gateway and shows the result. */
@Component({
  selector: 'app-service-status',
  standalone: true,
  templateUrl: './service-status.component.html',
  styleUrl: './service-status.component.scss',
})
export class ServiceStatusComponent implements OnInit {
  private readonly gateway = inject(GatewayService);

  service = input.required<Microservice>();

  status = signal<Status>('loading');
  message = signal('');

  ngOnInit(): void {
    this.check();
  }

  check(): void {
    this.status.set('loading');
    this.message.set('');
    this.gateway.hello(this.service().key).subscribe({
      next: (text) => {
        this.status.set('up');
        this.message.set(text);
      },
      error: (err: HttpErrorResponse) => {
        this.status.set('down');
        this.message.set(err.status === 0 ? 'Gateway unreachable (is it running on 7777?)' : `HTTP ${err.status} ${err.statusText}`);
      },
    });
  }
}
