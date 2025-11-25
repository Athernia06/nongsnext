export default function StructuredData() {
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Nongslab',
    url: 'https://nongslab.site',
    logo: 'https://nongslab.site/icon.png',
    description: 'Professional web development and IT solutions agency specializing in Next.js, digitalization consulting, and data management.',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Jakarta',
      addressCountry: 'ID'
    },
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+62-858-8197-4020',
      contactType: 'Customer Service',
      availableLanguage: ['en', 'id']
    },
    sameAs: [
      // 'https://facebook.com/nongslab',  // Tambahkan social media links
      // 'https://instagram.com/nongslab',
      // 'https://linkedin.com/company/nongslab'
    ]
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  )
}