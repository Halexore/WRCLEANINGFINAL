export default function App() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <section className="max-w-5xl mx-auto px-6 py-20">
        <div className="inline-block rounded-full bg-sky-100 px-4 py-2 text-sky-800 font-medium">
          Serving Batesville and nearby Arkansas areas
        </div>

        <h1 className="text-5xl font-bold mt-6">White River Cleaning</h1>

        <p className="mt-6 text-lg text-slate-700 max-w-2xl">
          Reliable, friendly home cleaning for busy families and renters.
        </p>

        <div className="mt-10 grid gap-4 md:grid-cols-2">
          <a href="#estimate" className="rounded-2xl bg-slate-950 text-white px-6 py-4 text-center font-semibold">
            Request a Free Estimate
          </a>

          <a href="tel:870-613-0544" className="rounded-2xl border border-slate-300 bg-white px-6 py-4 text-center font-semibold">
            Call 870-613-0544
          </a>
        </div>
      </section>

      <section id="estimate" className="py-16">
        <div className="max-w-5xl mx-auto px-6">
          <div className="rounded-3xl bg-white border p-8 shadow-sm">
            <h2 className="text-3xl font-bold">Request a Free Estimate</h2>

            <div className="grid gap-4 mt-8">
              <a href="mailto:moorehaydenalex@gmail.com?subject=Free Cleaning Estimate Request" className="rounded-2xl bg-slate-950 text-white px-6 py-4 text-center font-semibold">
                Email My Free Estimate Request
              </a>

              <a href="sms:870-613-0544" className="rounded-2xl border border-slate-300 bg-white px-6 py-4 text-center font-semibold">
                Text Request on Mobile
              </a>

              <a href="tel:870-613-0544" className="rounded-2xl border border-slate-300 bg-white px-6 py-4 text-center font-semibold">
                Call for Estimate
              </a>

              <button className="rounded-2xl border border-slate-300 bg-slate-50 px-6 py-4 text-center font-semibold">
                Copy Request Details
              </button>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
