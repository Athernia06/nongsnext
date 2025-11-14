export default function About() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-6 lg:px-12">
        {/* About Nongslab Section */}
        <div className="mb-20">
          <h3 className="text-primary text-lg font-medium mb-6">About Nongslab</h3>
          
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl lg:text-5xl font-bold leading-tight mb-6">
                <span className="text-primary">Why don&apos;t you</span> let us build 
                your business success.{' '}
                <span className="text-primary">Nongslab</span> is here to help you 
                grow, innovate, and stay ahead of the competition.
              </h2>
            </div>
            
            <div className="bg-cream/50 rounded-3xl p-8 aspect-square flex items-center justify-center border-2 border-dashed border-grey/20">
              <div className="text-center space-y-4">
                <div className="w-32 h-32 bg-primary/10 rounded-full mx-auto flex items-center justify-center">
                  <svg className="w-16 h-16 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                  </svg>
                </div>
                <p className="text-grey text-sm">Growth Illustration Placeholder</p>
              </div>
            </div>
          </div>
        </div>

        {/* Services Description */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="bg-cream/50 rounded-3xl p-8 aspect-square flex items-center justify-center border-2 border-dashed border-grey/20">
            <div className="text-center space-y-4">
              <div className="w-32 h-32 bg-primary/10 rounded-full mx-auto flex items-center justify-center">
                <svg className="w-16 h-16 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <p className="text-grey text-sm">Services Illustration Placeholder</p>
            </div>
          </div>

          <div>
            <h2 className="text-4xl font-bold leading-tight mb-6">
              From design to development, we provide end-to-end digital services 
              that help your business grow smarter, faster, and stronger.
            </h2>
            
            <div className="bg-cream rounded-xl p-6 space-y-4">
              <h3 className="text-xl font-bold">All Ranges to Industries & Niches</h3>
              <p className="text-grey">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do 
                eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut 
                enim ad minim veniam, quis nostrud exercitation ullamco laboris.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}