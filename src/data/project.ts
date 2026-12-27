/** The sample project shown in the product preview. */
export const project = 'Website relaunch'

export const people = {
  AM: { name: 'Alex Morgan', color: 'bg-panel text-white' },
  SK: { name: 'Sana Karim', color: 'bg-[color-mix(in_srgb,var(--accent-text)_30%,var(--raised))] text-ink' },
  JO: { name: 'Jonas Obi', color: 'bg-ink-soft text-canvas' },
}
export type Person = keyof typeof people

export const columns = ['To do', 'In progress', 'Done'] as const

export interface Task {
  id: string
  title: string
  tag: string
  person: Person
  due: string
  /** Index in `columns`. */
  column: number
}

export const tasks: Task[] = [
  { id: 'copy', title: 'Write the pricing page', tag: 'Content', person: 'SK', due: 'Mar 18', column: 0 },
  { id: 'redirects', title: 'List old links to redirect', tag: 'Build', person: 'JO', due: 'Mar 20', column: 0 },
  { id: 'phones', title: 'Test on phones', tag: 'Build', person: 'AM', due: 'Mar 24', column: 0 },
  { id: 'home', title: 'Build the home page', tag: 'Build', person: 'JO', due: 'Mar 13', column: 1 },
  { id: 'photos', title: 'Choose team photos', tag: 'Design', person: 'SK', due: 'Mar 14', column: 1 },
  { id: 'map', title: 'Agree on the page list', tag: 'Content', person: 'AM', due: 'Mar 4', column: 2 },
  { id: 'type', title: 'Pick type and color', tag: 'Design', person: 'SK', due: 'Mar 7', column: 2 },
]
