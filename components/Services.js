export default function Services() {
  const services = [
    {
      id: 1,
      title: "Digitalization Consultant",
      description: "We help your business go digital! From ERP to CRM — we'll teach you a whole bunch of WABWIWWW so you can do more without burnout, with us your partner",
      icon: "💼",
      features: ["Web-based Application", "Operation"]
    },
    {
      id: 2,
      title: "Data Entry & Management",
      description: "Don't worry, data entry is not the fuss you have to be worried about anymore! We're here to be the expert who turns your data mess into clarity.",
      icon: "📊",
      features: ["Data Organization & Clean Up", "Data Entry Support", "Data Management & Design"]
    }
  ];

  return (
    <section id="services" className="py-20 bg-cream">
      <div className="container mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="bg-primary text-white inline-block px-8 py-4 rounded-t-3xl mb-8">
            <h2 className="text-3xl font-bold">
              Looking for more than just web solutions?
            </h2>
          </div>
          <p className="text-xl max-w-3xl mx-auto">
            Our additional services are designed to support every step of your 
            digital transformation.
          </p>
        </div>

        {/* Services Grid */}
        <div className="space-y-16">
          {services.map((service, index) => (
            <div
              key={service.id}
              className={`grid lg:grid-cols-2 gap-12 items-center ${
                index % 2 === 1 ? 'lg:flex-row-reverse' : ''
              }`}
            >
              {/* Image Placeholder */}
              <div className={`${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                <div className="bg-white rounded-3xl p-8 aspect-video flex items-center justify-center border-2 border-dashed border-grey/20">
                  <div className="text-center space-y-4">
                    <div className="text-6xl">{service.icon}</div>
                    <p className="text-grey text-sm">
                      {service.title} Illustration Placeholder
                    </p>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className={`${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                <div className="bg-primary/5 rounded-2xl p-8 space-y-6">
                  <h3 className="text-3xl font-bold text-primary">
                    {service.title}
                  </h3>
                  <p className="text-grey text-lg leading-relaxed">
                    {service.description}
                  </p>
                  
                  <div className="space-y-3">
                    {service.features.map((feature, idx) => (
                      <div
                        key={idx}
                        className="flex items-center gap-3 bg-white rounded-lg px-4 py-3"
                      >
                        <span className="text-primary text-xl">✓</span>
                        <span className="font-medium">{feature}</span>
                      </div>
                    ))}
                  </div>

                  <button className="bg-primary text-white px-6 py-3 rounded-lg hover:bg-opacity-90 transition-all font-medium">
                    <a 
                      href="https://wa.me/6285881974020" 
                      target="_blank" 
                      rel="noopener noreferrer"
                    >
                      Get in Touch →
                    </a>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}