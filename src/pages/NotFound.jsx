import { Button } from '../components/ui'
export default function NotFound() {
  return (
    <section className="wrap flex min-h-[80svh] flex-col justify-center pt-28 pb-20">
      <h1 className="h-hero focus-in">Out of focus.</h1>
      <p className="lede mt-8 text-mist">This page doesn’t exist or has moved.</p>
      <div className="mt-8 flex flex-wrap gap-3"><Button to="/">Go to the homepage</Button><Button to="/work" line>See the work</Button></div>
    </section>
  )
}
