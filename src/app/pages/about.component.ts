import { Component } from '@angular/core';

@Component({
  selector: 'app-about',
  standalone: true,
  template: `
    <section class="card">
      <h2 class="section-title">About us</h2>
      <p class="section-text">
        We build small, focused training experiences so beginners can see ideas clearly
        before layering on frameworks and tooling.
      </p>
    </section>

    <section class="grid-layout two-columns">
      <article class="card">
        <h2 class="section-title">Mission</h2>
        <p class="section-text">
          Help learners move from reading docs to building real UI with confidence, one
          component at a time.
        </p>
      </article>

      <article class="card">
        <h2 class="section-title">How we teach</h2>
        <p class="section-text">
          Short pages, consistent styling, and predictable data so you can focus on
          structure and behavior instead of hunting for context.
        </p>
      </article>
    </section>

    <section class="card">
      <h2 class="section-title">Team snapshot</h2>
      <div class="team-grid">
        <div class="team-card">
          <h3 class="team-name">Program lead</h3>
          <p class="section-text">Owns curriculum flow and example quality.</p>
        </div>
        <div class="team-card">
          <h3 class="team-name">UI mentor</h3>
          <p class="section-text">Keeps layouts accessible and visually consistent.</p>
        </div>
        <div class="team-card">
          <h3 class="team-name">Community</h3>
          <p class="section-text">Collects feedback and turns it into clearer demos.</p>
        </div>
      </div>
    </section>
  `,
  styles: `
    .team-grid {
      display: grid;
      gap: 1rem;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      margin-top: 0.5rem;
    }

    .team-card {
      padding: 1rem;
      border-radius: 14px;
      border: 1px solid var(--border-color);
      background: var(--surface-soft);
    }

    .team-name {
      margin: 0 0 0.5rem;
      font-size: 1rem;
      color: var(--brand-strong);
    }
  `
})
export class AboutComponent {}
