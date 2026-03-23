import { Component, computed, inject, output, signal } from '@angular/core';
import { COURSES, Course } from '../data/course-data';
import { RouterLink } from '@angular/router';
import { Router } from '@angular/router';
@Component({
  selector: 'app-courses',
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="card">
      <h2 class="section-title">Courses</h2>
      <p class="section-text">
        Browse the catalog below. Choosing <strong>View details</strong> updates the course
        detail section — connect this to a route when you are ready.
      </p>
    </section>

    <section class="card">
      <div class="stats-row">
        <span class="stat-pill">Total courses: {{ totalCourses() }}</span>
      </div>

      <div class="course-list">
        @for (course of courses(); track course.id) {
          <article class="course-card">
            <div>
              <h3>{{ course.name }}</h3>
              <p>{{ course.summary }}</p>
              <small>Level: {{ course.level }} | Lessons: {{ course.lessons }}</small>
            </div>

            <div class="button-row">
              <a class="menu-link" [routerLink]="[course.id]">View details</a>
            </div>
          </article>
        }
      </div>
    </section>
  `,
  styles: `
    .stats-row {
      display: flex;
      flex-wrap: wrap;
      gap: 0.75rem;
      margin-bottom: 1.25rem;
    }

    .stat-pill {
      display: inline-flex;
      align-items: center;
      padding: 0.55rem 0.85rem;
      border-radius: 999px;
      background: var(--surface-soft);
      color: var(--brand-strong);
      font-weight: 700;
    }

    .course-list {
      display: grid;
      gap: 1rem;
    }

    .course-card {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 1rem;
      padding: 1.25rem;
      border: 1px solid var(--border-color);
      border-radius: 18px;
      background: linear-gradient(180deg, rgba(255, 255, 255, 0.96), rgba(238, 244, 255, 0.9));
      transition: border-color 0.2s ease, box-shadow 0.2s ease;
    }

    .course-card--active {
      border-color: rgba(15, 118, 110, 0.45);
      box-shadow: 0 12px 28px rgba(15, 118, 110, 0.12);
    }

    .course-card h3 {
      margin: 0 0 0.5rem;
    }

    .course-card p,
    .course-card small {
      color: var(--muted-text);
    }

    @media (max-width: 720px) {
      .course-card {
        flex-direction: column;
        align-items: flex-start;
      }
    }
  `
})
export class CoursesComponent {
  private readonly router = inject(Router);
  protected readonly courses = signal<Course[]>(COURSES);

  protected readonly totalCourses = computed(() => this.courses().length);

}
