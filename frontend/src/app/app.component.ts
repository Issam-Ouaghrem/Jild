import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { MICROSERVICES } from './core/models/microservice';
import { GatewayService } from './core/services/gateway.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  readonly services = MICROSERVICES;
  readonly swaggerUrl = inject(GatewayService).swaggerUrl;
}
