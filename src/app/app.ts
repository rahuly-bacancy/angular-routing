import { Component, signal } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterLink,
    RouterOutlet
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class AppComponent {
  protected readonly appTitle = 'Course Learning Lab';
  protected readonly selectedCourseId = signal<number | null>(null);

  onCourseSelected(id: number): void {
    this.selectedCourseId.set(id);
  }
}
