import '../../styles/sections/jobs.css'
import type { SectionProps } from '../../lib/data'
import JobsClient from '../jobs/JobsClient'
import { jobsUi } from '../jobs/ui'

export default function Jobs({ block, ctx }: SectionProps) {
  const bots = ctx.bots.filter((b) => b.inJobs)
  const ui = jobsUi(block)
  return (
    <section className="sec s-jobs" id="jobs">
      {bots.length ? <JobsClient bots={bots} ui={ui} /> : <div className="wrap"><h2>{ui.heading}</h2></div>}
    </section>
  )
}
