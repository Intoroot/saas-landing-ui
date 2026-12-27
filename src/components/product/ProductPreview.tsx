import { useState } from 'react'
import { people, project, tasks as initialTasks, type Person } from '../../data/project'
import { Logo } from '../ui/Logo'
import { PersonDot } from '../ui/PersonDot'
import { Board } from './Board'

/** A small working board. The arrow on a task moves it to the next column. */
export function ProductPreview() {
  const [tasks, setTasks] = useState(initialTasks)
  const move = (id: string, column: number) => setTasks((list) => list.map((task) => (task.id === id ? { ...task, column } : task)))

  return (
    <div className="overflow-hidden rounded-2xl border border-line-strong bg-sunken">
      <div className="flex h-14 items-center justify-between border-b border-line px-4 sm:px-6">
        <p className="flex items-center gap-2.5 font-medium"><Logo size={18} /> {project}</p>
        <div className="flex gap-1">
          {(Object.keys(people) as Person[]).map((id) => <PersonDot key={id} id={id} className="size-7 text-[11px]" />)}
        </div>
      </div>
      <div className="min-h-88"><Board tasks={tasks} onMove={move} /></div>
    </div>
  )
}
