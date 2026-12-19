import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { GatewayService } from '../../core/services/gateway.service';

/** Calls the Tannery microservice through the gateway (/api/tannery/...). */
@Injectable({ providedIn: 'root' })
export class TanneryService {
  private readonly gateway = inject(GatewayService);

  hello(): Observable<string> {
    return this.gateway.hello('tannery');
  }

  // Add the Tannery API calls here as the backend grows, e.g.:
  // getAll() { return this.http.get<Tannery[]>(this.gateway.api('tannery')); }
}
