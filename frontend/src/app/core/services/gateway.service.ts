import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

/**
 * Builds URLs for the API Gateway. Feature services use this so the
 * gateway address lives in one place (src/environments).
 */
@Injectable({ providedIn: 'root' })
export class GatewayService {
  private readonly http = inject(HttpClient);

  /** e.g. api('declaration', '/hello') -> http://localhost:7777/api/declaration/hello */
  api(service: string, path = ''): string {
    return `${environment.gatewayUrl}/api/${service}${path}`;
  }

  /** Calls GET /api/<service>/hello and returns the plain-text answer. */
  hello(service: string): Observable<string> {
    return this.http.get(this.api(service, '/hello'), { responseType: 'text' });
  }

  get swaggerUrl(): string {
    return `${environment.gatewayUrl}/swagger-ui.html`;
  }
}
