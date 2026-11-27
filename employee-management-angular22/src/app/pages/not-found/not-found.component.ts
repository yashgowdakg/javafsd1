import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-not-found',
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="not-found panel">
      <div class="not-found-code">404</div>
      <h1>Page not found</h1>
      <p>The page you are looking for doesn't exist or may have moved.</p>
      <a class="btn btn-primary" routerLink="/employees">Back to employees</a>
    </section>
  `
})
export class NotFoundComponent {}