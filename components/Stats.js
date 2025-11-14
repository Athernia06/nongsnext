export default function Stats() {
  const stats = [
    {
      id: 1,
      title: "Limitless Creativity",
      description: "We don't just 'do work' atyaah! Come present us &amp; we'll present a &amp;we'll you",
      color: "dark",
      icon: "✨"
    },
    {
      id: 2,
      number: "100+",
      label: "Collaborations",
      description: "Each collaboration brings unique stories and experiences!",
      color: "primary",
      icon: "🤝"
    },
    {
      id: 3,
      number: "24/7",
      label: "Dedication",
      description: "Always available and commitment to your success.",
      color: "grey",
      icon: "⏰"
    },
    {
      id: 4,
      number: "3+",
      label: "Years of Service",
      description: "Trust us, your satisfaction and long-term BARTAMAAN are what's within our heart.",
      color: "light",
      icon: "🎯"
    }
  ];

  return (
    <section id="stats" className="py-20 bg-cream">
      <div className="container mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">
            We&apos;re an IT agency helping businesses grow through digital branding 
            - building trust and engagement in every click.
          </h2>
        </div>

        {/* Stats Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat) => (
            <div
              key={stat.id}
              className={`rounded-2xl p-8 transition-transform hover:scale-105 ${
                stat.color === 'dark' 
                  ? 'bg-dark text-white' 
                  : stat.color === 'primary' 
                  ? 'bg-primary text-white' 
                  : stat.color === 'grey'
                  ? 'bg-grey text-white'
                  : 'bg-white'
              }`}
            >
              <div className="text-4xl mb-4">{stat.icon}</div>
              
              {stat.number ? (
                <>
                  <div className="text-5xl font-bold mb-2">{stat.number}</div>
                  <div className="text-xl font-medium mb-3">{stat.label}</div>
                </>
              ) : (
                <div className="text-2xl font-bold mb-4">{stat.title}</div>
              )}
              
              <p className={`text-sm ${stat.color === 'light' ? 'text-grey' : 'opacity-90'}`}>
                {stat.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}