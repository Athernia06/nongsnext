export default function Hero() {
  return (
    <section id="hero" className="min-h-screen bg-cream flex items-center pt-32">
      <div className="container mx-auto px-6 lg:px-12 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-6">
            <h1 className="text-5xl lg:text-6xl font-bold leading-tight">
              We Turn Your Digital Challenges into Lasting{' '}
              <span className="text-primary">Business Growth</span>
            </h1>
            <p className="text-grey text-lg max-w-xl">
              With cutting-edge technology and a team that truly cares, we deliver
              solutions built to amplify your workflow, boost engagement, and turn
              every click into a Business Win — easy, fast, and fun.
            </p>
            <button className="bg-[--color-primary] text-white px-8 py-3 rounded-lg hover:bg-opacity-90 transition-all font-medium">
              <a 
                href="https://wa.me/6285881974020" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-2"
              >
                What can we do? 
                <span>→</span>
              </a>
            </button>
          </div>

          {/* Right Illustration Placeholder */}
          <div className="relative">
            <div className="bg-white/50 rounded-3xl p-8 aspect-square flex items-center justify-center border-2 border-dashed border-grey/30">
              <div className="text-center space-y-4">
                <div className="w-32 h-32 bg-[--color-primary]/10 rounded-full mx-auto flex items-center justify-center">
                  <svg className="w-16 h-16 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                <p className="text-grey text-sm">Hero Illustration Placeholder</p>
              </div>
            </div>
            
            {/* Floating Elements */}
            <div className="absolute -top-6 -left-6 w-24 h-24 bg-[--color-primary]/20 rounded-full blur-2xl animate-pulse"></div>
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-[--color-primary]/10 rounded-full blur-3xl animate-pulse delay-75"></div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="text-center mt-16 animate-bounce">
          <svg className="w-6 h-6 mx-auto text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </div>
    </section>
  )
}