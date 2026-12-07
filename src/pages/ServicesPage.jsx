import Services from '../components/Services'
import Closing from '../components/Closing'
import { PageHead } from '../components/ui'

export default function ServicesPage() {
  return (
    <>
      <PageHead trail={[['Services', '/services']]} title="Three services. One standard.">Most businesses need a few of these together, not one in isolation. A new website needs a brand that holds up on it. A product needs research before design. Pick what you need and we plan the pieces to fit.</PageHead>
      <h2 className="sr-only">All services</h2>
      <div className="border-t border-line"><Services heading={false} /></div>
      <Closing title="Not sure where to start?" body="Send us your situation in a few lines and we will tell you which piece comes first, even if the honest answer is that you need less than you think." label="Start a project" />
    </>
  )
}
