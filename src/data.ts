export type Level = 'beginner' | 'intermediate' | 'advanced'
export interface Instructor { id: string; name: string; role: string; rating: number; students: number; bio: string }
export interface Course { id: string; title: string; category: string; level: Level; price: number; rating: number; students: number; duration: string; instructorId: string; lessons: string[]; description: string }
export const instructors: Instructor[] = [
  { id: 'i1', name: 'Sara Nasser', role: 'Frontend engineer', rating: 4.8, students: 12480, bio: 'Eight years building interfaces for banks and stores. Teaches by building real screens, not slides.' },
  { id: 'i2', name: 'Karim Adel', role: 'Product designer', rating: 4.9, students: 9310, bio: 'Design lead who has shipped checkout flows for three retail brands. Focuses on testing with real users.' },
  { id: 'i3', name: 'Layla Haddad', role: 'Data analyst', rating: 4.7, students: 15230, bio: 'Turns messy spreadsheets into clear reports. Former finance analyst, now teaches full time.' },
  { id: 'i4', name: 'Omar Farouk', role: 'Arabic language teacher', rating: 4.9, students: 21470, bio: 'Teaches Arabic writing for work and publishing, with weekly feedback on every assignment.' },
]
export const courses: Course[] = [
  { id: 'c1', title: 'React from the first component', category: 'Development', level: 'beginner', price: 49, rating: 4.8, students: 4821, duration: '6.5h', instructorId: 'i1', lessons: ['Setting up a project', 'Components and props', 'State and events', 'Fetching data', 'A small booking app'], description: 'Build three small apps while learning components, state and data fetching.' },
  { id: 'c2', title: 'Design a checkout people finish', category: 'Design', level: 'intermediate', price: 69, rating: 4.9, students: 3124, duration: '4.2h', instructorId: 'i2', lessons: ['Where checkouts fail', 'Form patterns that work', 'Payment states', 'Testing with five users'], description: 'A practical course on checkout UX, with a Figma file you can reuse.' },
  { id: 'c3', title: 'Spreadsheets for everyday decisions', category: 'Data', level: 'beginner', price: 39, rating: 4.7, students: 6912, duration: '3.8h', instructorId: 'i3', lessons: ['Clean data first', 'Formulas that matter', 'Pivot tables', 'Charts that explain'], description: 'Stop guessing. Use sheets to track money, stock and small team results.' },
  { id: 'c4', title: 'Write Arabic that readers trust', category: 'Writing', level: 'intermediate', price: 45, rating: 4.9, students: 5480, duration: '5.1h', instructorId: 'i4', lessons: ['Clear sentences', 'Structure for guides', 'Editing your own draft', 'Tone for work'], description: 'Write guides, emails and articles in clear, correct Arabic.' },
  { id: 'c5', title: 'TypeScript for working developers', category: 'Development', level: 'advanced', price: 79, rating: 4.8, students: 2873, duration: '7.4h', instructorId: 'i1', lessons: ['Types that help', 'Generics in practice', 'Typing an API', 'Refactoring safely'], description: 'Move from any types to a codebase that catches mistakes early.' },
  { id: 'c6', title: 'Data stories with charts', category: 'Data', level: 'intermediate', price: 59, rating: 4.6, students: 1940, duration: '4.7h', instructorId: 'i3', lessons: ['Pick the right chart', 'Colour with care', 'Dashboards that answer questions'], description: 'Turn a dataset into a short report a manager can act on.' },
]
export const categories = ['Development', 'Design', 'Data', 'Writing']
