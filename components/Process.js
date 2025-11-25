export default function Process() {
  const steps = [
    {
      id: 1,
      title: "Discover",
      description: "We dig deep to understand your goals and challenges. Every great project starts with knowing where you are now and where you want to go.",
      icon: "🔍",
      color: "bg-primary/10"
    },
    {
      id: 2,
      title: "Strategize",
      description: "We bring best ideas together. We build a clear step-by-step plan that aligns with your vision and sets you up for success.",
      icon: "🎯",
      color: "bg-primary/20"
    },
    {
      id: 3,
      title: "Execute",
      description: "This is where ideas take shape. We code, design, and build with precision — keeping you in the loop at every stage.",
      icon: "⚡",
      color: "bg-primary/30"
    },
    {
      id: 4,
      title: "Optimize",
      description: "We don't just launch and leave. We track, test, and tweak to make sure everything runs smoothly and keeps getting better.",
      icon: "📈",
      color: "bg-primary/40"
    }
  ];

  return (
    <>
      {/* Process Section */}
      <section id="process" className="py-20 bg-white">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">
              We start by learning your goals then guide every step through a 
              flexible process that keeps things clear, collaborative, and impactful.
            </h2>
          </div>

          {/* Process Steps */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step) => (
              <div
                key={step.id}
                className="group text-center space-y-4 p-6 rounded-2xl hover:bg-cream transition-all"
              >
                <div className={`w-24 h-24 ${step.color} rounded-full mx-auto flex items-center justify-center text-4xl group-hover:scale-110 transition-transform`}>
                  {step.icon}
                </div>
                <h3 className="text-2xl font-bold">{step.title}</h3>
                <p className="text-grey leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-white space-y-6">
              <h2 className="text-4xl lg:text-5xl font-bold leading-tight">
                Ready to level up your business?
              </h2>
              <p className="text-xl opacity-90">
                Get expert consulting strategy that truly understands today&apos;s market 
                and helps you take smarter, bolder steps toward growth.
              </p>
              <button className="bg-white text-primary px-8 py-4 rounded-lg hover:bg-opacity-90 transition-all font-bold text-lg">
                <a 
                  href="https://wa.me/6285881974020" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-2"
                >
                  Let&apos;s Connect →
                </a>
              </button>
            </div>

            <div className="bg-white/10 rounded-3xl p-8 aspect-square flex items-center justify-center border-2 border-dashed border-white/30">
              <div className="text-center space-y-4">
                <div className="w-32 h-32 bg-white/20 rounded-full mx-auto flex items-center justify-center">
                  <svg className="w-16 h-16 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                </div>
                <p className="text-white text-sm">CTA Illustration Placeholder</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-dark text-white py-12">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-2xl font-bold mb-4 text-primary">Nongslab</h3>
              <p className="text-grey">
                Turning digital challenges into lasting business growth.
              </p>
            </div>
            
            <div>
              <h4 className="font-bold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-grey">
                <li><a href="#" className="hover:text-primary transition-colors">Home</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Services</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Our Process</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-4">Contact</h4>
              <ul className="space-y-2 text-grey">
                <li>
                  <a 
                    href="https://wa.me/6285881974020" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="hover:text-primary transition-colors"
                  >
                    WhatsApp: +62 858-8197-4020
                  </a>
                </li>
                <li>Email: nlabs.asia@gmail.com</li>
              </ul>
            </div>
          </div>

          <div className="border-t border-grey/30 mt-8 pt-8 text-center text-grey">
            <p>&copy; 2024 Nongslab. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </>
  )
}