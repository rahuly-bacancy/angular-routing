import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  standalone: true,
  template: ` 
  <section class="card">
    <h2 class="section-title">Home</h2>
    <p class="section-text">
      Welcome to the home page.
    </p>
  </section>
  `
})
export class HomeComponent {}
