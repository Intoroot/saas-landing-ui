import { ArrowRight, Undo2 } from 'lucide-react'
import { columns, type Task } from '../../data/project'
import { PersonDot } from '../ui/PersonDot'

interface Props {
  tasks: Task[]
  onMove: (id: string, column: number) => void
}

export function Board({ tasks, onMove }: Props) {
  return (
    <div tabIndex={0} role="group" aria-label="Project board" className="flex h-full snap-x snap-mandatory gap-3 overflow-x-auto p-4 md:grid md:grid-cols-3 md:p-5">
      {columns.map((name, index) => {
        const list = tasks.filter((task) => task.column === index)
        const last = index === columns.length - 1
        const target = last ? 0 : index + 1
        return (
          <section key={name} aria-label={name} className="w-[78%] shrink-0 snap-start scroll-ml-4 md:w-auto">
            <p className="mb-3 flex items-center gap-2 px-1 text-[13px] font-medium">
              {name} <span className="text-ink-mute tabular-nums">{list.length}</span>
            </p>
            <ul className="space-y-2.5">
              {list.map((task) => (
                <li key={task.id} className="animate-rise rounded-xl border border-line bg-raised p-3.5">
                  <p className={`text-sm leading-snug font-medium ${last ? 'text-ink-mute line-through decoration-line-strong' : ''}`}>{task.title}</p>
                  <div className="mt-2.5 flex items-center gap-2 text-xs text-ink-mute">
                    <PersonDot id={task.person} />
                    <span>{task.due}</span>
                    <span aria-hidden="true">·</span>
                    <span>{task.tag}</span>
                    <button
                      type="button"
                      onClick={() => onMove(task.id, target)}
                      aria-label={`Move “${task.title}” to ${columns[target]}`}
                      title={`Move to ${columns[target]}`}
                      className="relative ml-auto grid size-7 place-items-center rounded-lg text-ink-mute transition-colors before:absolute before:-inset-2 hover:bg-hover hover:text-ink"
                    >
                      {last ? <Undo2 size={14} aria-hidden="true" /> : <ArrowRight size={14} aria-hidden="true" />}
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        )
      })}
    </div>
  )
}
