import Services from '../components/Services'
import Closing from '../components/Closing'
import { PageHead } from '../components/ui'

export default function ServicesPage() {
  return (
    <>
      <PageHead trail={[['Services', '/services']]} title="Three services. One standard.">Websites, brand identity and UI/UX design. Take one, or combine them. Every project is quoted in writing once we understand the scope.</PageHead>
      <h2 className="sr-only">All services</h2>
      <div className="border-t border-line"><Services heading={false} /></div>
      <Closing title="Not sure which one you need?" label="Ask us" />
    </>
  )
}
