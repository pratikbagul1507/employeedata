import React from 'react'

const Home = () => {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
      
      <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16 text-center">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-medium bg-blue-50 text-blue-700 rounded-full border border-blue-200">
          Introducing Platform 2.0
        </span>
        <h1 className="mt-6 text-5xl md:text-6xl font-extrabold tracking-tight text-slate-950 max-w-3xl mx-auto leading-tight">
          We build digital products that scale your <span className="text-blue-600">business</span>
        </h1>
        <p className="mt-6 text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
          Streamline your workspace, automate recurring operational pipelines, and gain granular visibility into daily infrastructure analytics effortlessly.
        </p>
        <div className="mt-10 flex items-center justify-center gap-4">
          <button className="px-6 py-3 text-sm font-semibold text-white bg-slate-950 hover:bg-slate-800 rounded-xl transition-all shadow-md shadow-slate-950/10">
            Get started free
          </button>
          <button className="px-6 py-3 text-sm font-semibold text-slate-700 bg-white hover:bg-slate-50 border border-slate-200 rounded-xl transition-all">
            Book a demo
          </button>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="relative overflow-hidden rounded-2xl border border-slate-200/80 bg-slate-100 shadow-xl shadow-slate-200/50 aspect-[16/9]">
          <img 
            src="https://www.idc.com/wp-content/uploads/2023/03/large-Five-Levers-Blog-Header-Image-copy.png" 
            alt="Business analytics workspace dashboard application overview interface preview image layout screen"
            className="w-full h-full object-cover object-top"
          />
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 border-t border-slate-200/60">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-slate-950">Engineered for modern high-growth teams</h2>
          <p className="mt-4 text-base text-slate-600">Everything required to effectively build, monitor, deploy, and scale enterprise operational software layers across multi-tenant frameworks layout profiles.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="p-8 bg-white border border-slate-200/60 rounded-2xl shadow-sm transition-all hover:shadow-md">
            <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600 mb-5">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
            </div>
            <h3 className="text-lg font-semibold text-slate-950">Lightning performance</h3>
            <p className="mt-3 text-sm text-slate-600 leading-relaxed">Optimize background compute infrastructure instantly to maximize application layer delivery frame execution speeds globally.</p>
          </div>

          <div className="p-8 bg-white border border-slate-200/60 rounded-2xl shadow-sm transition-all hover:shadow-md">
            <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600 mb-5">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
            </div>
            <h3 className="text-lg font-semibold text-slate-950">Advanced bank-grade security</h3>
            <p className="mt-3 text-sm text-slate-600 leading-relaxed">Isolate core enterprise sensitive databases dynamically via military-grade end-to-end multi-layer symmetric token validation schemas.</p>
          </div>

          <div className="p-8 bg-white border border-slate-200/60 rounded-2xl shadow-sm transition-all hover:shadow-md">
            <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600 mb-5">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>
            </div>
            <h3 className="text-lg font-semibold text-slate-950">Granular live analytics</h3>
            <p className="mt-3 text-sm text-slate-600 leading-relaxed">Examine sub-second infrastructure runtime operational metrics synchronously from fully customized graphic interface canvas modules panels.</p>
          </div>
        </div>
      </section>

      <section className="bg-slate-950 text-white py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold tracking-tight">Ready to transform your business infrastructure workflow?</h2>
          <p className="mt-4 text-slate-400 max-w-xl mx-auto text-sm">Join over 10,000 global production engineering, operations, and development infrastructure architecture teams running on our modern compute stack frameworks today.</p>
          <div className="mt-8">
            <button className="px-6 py-3 text-sm font-semibold text-slate-950 bg-white hover:bg-slate-100 rounded-xl transition-all shadow-sm">
              Create your account now
            </button>
          </div>
        </div>
      </section>
      
    </div>
  )
}

export default Home
