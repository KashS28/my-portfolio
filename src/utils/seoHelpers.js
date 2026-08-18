/**
 * SEO Helper utilities for better search engine optimization
 */

export const generateMetaTags = (page) => {
  const baseUrl = 'https://kashish-shah.vercel.app';
  const ogImage = 'https://kashish-shah.vercel.app/og-image.png';

  const pages = {
    home: {
      title: 'Kashish Shah - ML Engineer & Full-Stack Developer | AI/ML Portfolio',
      description: 'Machine Learning Engineer & Full-Stack Developer specializing in NLP, Computer Vision, and AI solutions. View projects, skills, and experience.',
      keywords: ['machine learning', 'AI engineer', 'Python', 'React', 'TensorFlow', 'NLP', 'portfolio'],
      url: baseUrl,
    },
    projects: {
      title: 'ML/AI Projects - Kashish Shah | Real-World Applications',
      description: 'Explore real-world ML projects including NLP sentiment analysis, breast cancer detection with CNN, customer segmentation, and predictive maintenance systems.',
      keywords: ['machine learning projects', 'AI projects', 'NLP projects', 'computer vision', 'deep learning'],
      url: `${baseUrl}/projects`,
    },
    portfolio: {
      title: 'Portfolio & Case Studies - Kashish Shah | Technical Work',
      description: 'Detailed case studies and graphics portfolio showcasing web design, UI/UX work, and technical implementations.',
      keywords: ['portfolio', 'case studies', 'web design', 'UI/UX', 'technical work'],
      url: `${baseUrl}/portfolio`,
    },
  };

  return pages[page] || pages.home;
};

export const generateStructuredData = (type = 'person') => {
  if (type === 'person') {
    return {
      '@context': 'https://schema.org/',
      '@type': 'Person',
      'name': 'Kashish Shah',
      'url': 'https://kashish-shah.vercel.app',
      'image': 'https://kashish-shah.vercel.app/og-image.png',
      'jobTitle': 'Machine Learning Engineer',
      'sameAs': [
        'https://github.com/KashS28',
        'https://linkedin.com/in/kashish-shah-2804',
        'https://medium.com/@ctrlaltthrive'
      ],
      'description': 'Machine Learning Engineer & Full-Stack Developer specializing in AI solutions, NLP, computer vision, and impactful technology.',
      'knowsAbout': [
        'Machine Learning',
        'Artificial Intelligence',
        'Python',
        'TensorFlow',
        'PyTorch',
        'NLP',
        'Computer Vision',
        'React',
        'Full-Stack Development'
      ],
      'email': 'kashayn.2001@gmail.com',
      'birthPlace': {
        '@type': 'Place',
        'name': 'Mumbai, India'
      },
      'workLocation': [
        {
          '@type': 'Place',
          'name': 'Remote'
        },
        {
          '@type': 'Place',
          'name': 'Boston, MA'
        }
      ]
    };
  }

  if (type === 'organization') {
    return {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      'name': 'Kashish Shah - Portfolio',
      'url': 'https://kashish-shah.vercel.app',
      'logo': 'https://kashish-shah.vercel.app/og-image.png',
      'sameAs': [
        'https://github.com/KashS28',
        'https://linkedin.com/in/kashish-shah-2804'
      ]
    };
  }

  return {};
};

/**
 * Generate breadcrumb structured data for better SEO
 */
export const generateBreadcrumbs = (currentPath) => {
  const breadcrumbs = {
    '/': [{ name: 'Home', url: 'https://kashish-shah.vercel.app' }],
    '/projects': [
      { name: 'Home', url: 'https://kashish-shah.vercel.app' },
      { name: 'Projects', url: 'https://kashish-shah.vercel.app/projects' }
    ],
    '/portfolio': [
      { name: 'Home', url: 'https://kashish-shah.vercel.app' },
      { name: 'Portfolio', url: 'https://kashish-shah.vercel.app/portfolio' }
    ]
  };

  const items = breadcrumbs[currentPath] || breadcrumbs['/'];

  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    'itemListElement': items.map((item, index) => ({
      '@type': 'ListItem',
      'position': index + 1,
      'name': item.name,
      'item': item.url
    }))
  };
};

/**
 * Generate FAQ structured data (for better search appearance)
 */
export const generateFAQ = () => {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    'mainEntity': [
      {
        '@type': 'Question',
        'name': 'What services does Kashish Shah offer?',
        'acceptedAnswer': {
          '@type': 'Answer',
          'text': 'Kashish Shah offers expertise in machine learning, artificial intelligence, NLP, computer vision, full-stack development, and web design.'
        }
      },
      {
        '@type': 'Question',
        'name': 'Is Kashish Shah available for hire?',
        'acceptedAnswer': {
          '@type': 'Answer',
          'text': 'Yes! Kashish is actively open to opportunities in ML/AI roles, full-time positions, contracts, and remote work.'
        }
      },
      {
        '@type': 'Question',
        'name': 'How can I contact Kashish Shah?',
        'acceptedAnswer': {
          '@type': 'Answer',
          'text': 'You can schedule a call on Calendly, send a message via LinkedIn, or check out the portfolio website for contact information.'
        }
      }
    ]
  };
};

/**
 * Helper to inject structured data into page head
 */
export const injectStructuredData = (data) => {
  const script = document.createElement('script');
  script.type = 'application/ld+json';
  script.innerHTML = JSON.stringify(data);
  document.head.appendChild(script);
  return script;
};

export default {
  generateMetaTags,
  generateStructuredData,
  generateBreadcrumbs,
  generateFAQ,
  injectStructuredData,
};
