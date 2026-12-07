import { Button, Reveal } from './ui'

// No client reviews exist yet, so this section says so plainly and points at the work itself.
// Replace with the testimonials carousel when genuine reviews are supplied, with permission.
export default function Testimonials() {
  return (
    <section className="section" aria-label="Proof">
      <div className="wrap">
        <Reveal as="h2" className="h-sec">Proof you can check</Reveal>
        <p className="lede mt-8 max-w-3xl text-mist">Our first client reviews will appear here once real projects are delivered. Until then, don’t take our word for it: open the five projects, read the thinking behind each one, and judge the work yourself.</p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Button to="/work">Open the work</Button>
          <Button to="/approach" line>Read how we work</Button>
        </div>
      </div>
    </section>
  )
}
