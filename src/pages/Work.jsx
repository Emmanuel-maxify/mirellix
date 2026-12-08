import { useState } from 'react'
import ProjectList from '../components/ProjectList'
import Closing from '../components/Closing'
import { PageHead } from '../components/ui'
import { projects } from '../content/projects'

const filters = ['All', 'Fashion', 'Property', 'Architecture', 'Wellbeing', 'Food']
export default function Work() {
  const [f, setF] = useState('All')
  const list = f === 'All' ? projects : projects.filter((p) => p.categories.includes(f))
  return (
    <>
      <PageHead trail={[['Work', '/work']]} title="Work that shows its thinking.">Five complete websites you can open and use. Projects built as self-initiated concepts are labelled that way.</PageHead>
      <div className="wrap pb-32">
        <div role="group" aria-label="Filter projects" className="mb-10 flex flex-wrap gap-2">
          {filters.map((x) => <button key={x} type="button" aria-pressed={f === x} onClick={() => setF(x)} className={`min-h-11 rounded-full border px-5 text-[.9375rem] transition ${f === x ? 'border-sky bg-sky text-ink' : 'border-line hover:border-bone'}`}>{x}</button>)}
        </div>
        <p className="sr-only" role="status">{list.length} projects shown</p>
        <h2 className="sr-only">Projects</h2>
        <ProjectList items={list} />
      </div>
      <Closing title="Want something like this for your business?" />
    </>
  )
}
