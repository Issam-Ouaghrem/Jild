import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { GatewayService } from '../../core/services/gateway.service';

/** Calls the Declaration microservice through the gateway (/api/declaration/...). */
@Injectable({ providedIn: 'root' })
export class DeclarationService {
  private readonly gateway = inject(GatewayService);

  hello(): Observable<string> {
    return this.gateway.hello('declaration');
  }

  // Add the Declaration API calls here as the backend grows, e.g.:
  // getAll() { return this.http.get<Declaration[]>(this.gateway.api('declaration')); }
}
