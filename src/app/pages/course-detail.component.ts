import { Component, computed, inject, input, signal } from '@angular/core';
import { COURSES } from '../data/course-data';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-course-detail',
  standalone: true,
  template: `
    <section class="card">
      <h2 class="section-title">Course detail</h2>
      <p class="section-text">
        This panel shows the course that was chosen in the list. Pass an id from a parent
        component now; later you can read the same id from a route parameter.
      </p>
    </section>

    @if (this.selecteCourse) {
      <section class="card detail-card">
        <div class="detail-header">
          <h3>{{ this.selecteCourse.name }}</h3>
          <span class="badge">{{ this.selecteCourse.level }}</span>
        </div>
        <p class="section-text">{{ this.selecteCourse.summary }}</p>
        <dl class="meta">
          <div>
            <dt>Course id</dt>
            <dd>{{ this.selecteCourse.id }}</dd>
          </div>
          <div>
            <dt>Lessons</dt>
            <dd>{{ this.selecteCourse.lessons }}</dd>
          </div>
        </dl>
        <p class="hint-text">
          <a class="inline-link" href="#courses">Back to courses list</a>
        </p>
      </section>
    } @else {
      <section class="card empty-state">
        <h3 class="empty-title">No course selected</h3>
        <p class="section-text">
          Pick a course above and use <strong>View details</strong> to populate this area.
        </p>
        <a class="secondary-button" href="#courses">Go to courses</a>
      </section>
    }
  `,
  styles: `
    .detail-card h3 {
      margin: 0;
      font-size: 1.35rem;
    }

    .detail-header {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 0.75rem;
      margin-bottom: 0.75rem;
    }

    .badge {
      display: inline-flex;
      padding: 0.35rem 0.75rem;
      border-radius: 999px;
      font-size: 0.8rem;
      font-weight: 700;
      background: var(--surface-soft);
      color: var(--brand-strong);
    }

    .meta {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
      gap: 1rem;
      margin: 1.25rem 0 0;
    }

    .meta dt {
      margin: 0;
      font-size: 0.75rem;
      text-transform: uppercase;
      letter-spacing: 0.06em;
      color: var(--muted-text);
    }

    .meta dd {
      margin: 0.25rem 0 0;
      font-weight: 700;
      color: var(--text-color);
    }

    .hint-text {
      margin-top: 1.25rem;
    }

    .inline-link {
      color: var(--brand-strong);
      font-weight: 700;
      text-decoration: underline;
      text-underline-offset: 3px;
    }

    .empty-state {
      text-align: center;
    }

    .empty-title {
      margin: 0 0 0.5rem;
    }
  `
})
export class CourseDetailComponent {
  private route = inject(ActivatedRoute);
  public selecteCourse:any
  // ✅ Get ID from URL
  public courseId = this.route.snapshot.paramMap.get('id');
  constructor() {
    this.selecteCourse = COURSES.find( cource => cource.id === Number(this.courseId));
  }
}
