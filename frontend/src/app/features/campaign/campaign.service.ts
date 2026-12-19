import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { GatewayService } from '../../core/services/gateway.service';

/** Calls the Campaign microservice through the gateway (/api/campaign/...). */
@Injectable({ providedIn: 'root' })
export class CampaignService {
  private readonly gateway = inject(GatewayService);

  hello(): Observable<string> {
    return this.gateway.hello('campaign');
  }

  // Add the Campaign API calls here as the backend grows, e.g.:
  // getAll() { return this.http.get<Campaign[]>(this.gateway.api('campaign')); }
}
