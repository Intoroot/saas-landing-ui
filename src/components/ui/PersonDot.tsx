import { people, type Person } from '../../data/project'

export function PersonDot({ id, className = 'size-6 text-[10px]' }: { id: Person; className?: string }) {
  return (
    <span title={people[id].name} className={`grid shrink-0 place-items-center rounded-full font-semibold ${people[id].color} ${className}`}>
      {id}
    </span>
  )
}
