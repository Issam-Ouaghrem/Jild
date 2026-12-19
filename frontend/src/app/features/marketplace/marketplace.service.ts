import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { GatewayService } from '../../core/services/gateway.service';

/** Calls the Marketplace microservice through the gateway (/api/marketplace/...). */
@Injectable({ providedIn: 'root' })
export class MarketplaceService {
  private readonly gateway = inject(GatewayService);

  hello(): Observable<string> {
    return this.gateway.hello('marketplace');
  }

  // Add the Marketplace API calls here as the backend grows, e.g.:
  // getAll() { return this.http.get<Marketplace[]>(this.gateway.api('marketplace')); }
}
