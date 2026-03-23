export interface Course {
  id: number;
  name: string;
  level: 'Beginner' | 'Intermediate';
  summary: string;
  lessons: number;
}

export const COURSES: Course[] = [
  {
    id: 1,
    name: 'Web foundations',
    level: 'Beginner',
    summary: 'HTML structure, semantic tags, and how pages are assembled in the browser.',
    lessons: 5
  },
  {
    id: 2,
    name: 'Styling with CSS',
    level: 'Beginner',
    summary: 'Layout, responsive design, and reusable patterns for polished interfaces.',
    lessons: 4
  },
  {
    id: 3,
    name: 'TypeScript essentials',
    level: 'Intermediate',
    summary: 'Types, interfaces, and tooling that power larger Angular applications.',
    lessons: 6
  }
];
