import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { GatewayService } from '../../core/services/gateway.service';

/** Calls the Collection microservice through the gateway (/api/collection/...). */
@Injectable({ providedIn: 'root' })
export class CollectionService {
  private readonly gateway = inject(GatewayService);

  hello(): Observable<string> {
    return this.gateway.hello('collection');
  }

  // Add the Collection API calls here as the backend grows, e.g.:
  // getAll() { return this.http.get<Collection[]>(this.gateway.api('collection')); }
}
