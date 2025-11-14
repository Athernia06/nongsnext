'use client'

import { useState } from 'react'

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Format pesan WhatsApp
    const message = `
*New Contact Form Submission*

Name: ${formData.name}
Email: ${formData.email}
Phone: ${formData.phone}
Service Interest: ${formData.service}

Message:
${formData.message}
    `.trim()

    const encodedMessage = encodeURIComponent(message)
    const whatsappUrl = `https://wa.me/6285881974020?text=${encodedMessage}`
    
    // Redirect ke WhatsApp
    window.open(whatsappUrl, '_blank')
    
    // Reset form
    setFormData({
      name: '',
      email: '',
      phone: '',
      service: '',
      message: ''
    })
    setIsSubmitting(false)
  }

  return (
    <section id="contact" className="py-20 bg-white">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">
              Let&apos;s Work Together
            </h2>
            <p className="text-grey text-lg">
              Fill out the form below and we&apos;ll get back to you as soon as possible
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="bg-cream rounded-2xl p-8 space-y-6">
            {/* Name */}
            <div>
              <label htmlFor="name" className="block text-dark font-medium mb-2">
                Full Name *
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 rounded-lg border border-grey/30 focus:outline-none focus:ring-2 focus:ring-primary bg-white"
                placeholder="John Doe"
              />
            </div>

            {/* Email & Phone */}
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="email" className="block text-dark font-medium mb-2">
                  Email *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg border border-grey/30 focus:outline-none focus:ring-2 focus:ring-primary bg-white"
                  placeholder="john@example.com"
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-dark font-medium mb-2">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg border border-grey/30 focus:outline-none focus:ring-2 focus:ring-primary bg-white"
                  placeholder="+62 812 3456 7890"
                />
              </div>
            </div>

            {/* Service Interest */}
            <div>
              <label htmlFor="service" className="block text-dark font-medium mb-2">
                Service Interest *
              </label>
              <select
                id="service"
                name="service"
                value={formData.service}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 rounded-lg border border-grey/30 focus:outline-none focus:ring-2 focus:ring-primary bg-white"
              >
                <option value="">Select a service</option>
                <option value="Web Development">Web Development</option>
                <option value="Digitalization Consultant">Digitalization Consultant</option>
                <option value="Data Entry & Management">Data Entry & Management</option>
                <option value="Other">Other</option>
              </select>
            </div>

            {/* Message */}
            <div>
              <label htmlFor="message" className="block text-dark font-medium mb-2">
                Project Details *
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={5}
                className="w-full px-4 py-3 rounded-lg border border-grey/30 focus:outline-none focus:ring-2 focus:ring-primary bg-white resize-none"
                placeholder="Tell us about your project..."
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-primary text-white px-8 py-4 rounded-lg hover:bg-opacity-90 transition-all font-bold text-lg disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? 'Sending...' : 'Send Message via WhatsApp'}
            </button>

            <p className="text-center text-grey text-sm">
              By submitting this form, you&apos;ll be redirected to WhatsApp to complete your message
            </p>
          </form>
        </div>
      </div>
    </section>
  )
}