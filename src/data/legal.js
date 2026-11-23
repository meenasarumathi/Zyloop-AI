// Set the effective date (e.g. 'January 1, 2026'). Leave empty to hide the line.
export const PRIVACY_EFFECTIVE_DATE = ''
export const REFUND_EFFECTIVE_DATE = ''

export const privacyPolicy = {
  path: '/privacy-policy',
  title: 'Privacy Policy',
  effectiveDate: PRIVACY_EFFECTIVE_DATE,
  intro:
    'Zyloop AI values your privacy and is committed to protecting the personal and business information of individuals and organizations using our CRM, AI-powered products, business automation solutions, and learning services.',
  sections: [
    {
      heading: 'Information We Collect',
      list: [
        'Name, email address, phone number, and contact details.',
        'Business name, company information, and professional details.',
        'Account registration details and login information.',
        'Customer, lead, and contact information entered into the CRM by users.',
        'Payment details (payments are securely processed through Razorpay or other authorized payment providers).',
        'Platform usage data, activity logs, preferences, and interaction data.',
        'Information voluntarily submitted through forms, support requests, or communication channels.',
      ],
    },
    {
      heading: 'How We Use Information',
      list: [
        'Provide access to our CRM software, AI-powered tools, and business automation services.',
        'Manage leads, contacts, customer relationships, and business workflows.',
        'Provide AI learning programs, workshops, and educational resources.',
        'Personalize and improve platform functionality and user experience.',
        'Communicate product updates, service notifications, and important announcements.',
        'Process payments, subscriptions, and registrations.',
        'Provide customer support and resolve technical issues.',
        'Maintain platform security and prevent unauthorized access.',
      ],
    },
    {
      heading: 'Data Protection',
      text: [
        'Zyloop AI implements reasonable security measures to protect personal and business information against unauthorized access, misuse, alteration, or disclosure. Payment transactions are processed through authorized payment providers such as Razorpay, and sensitive payment information is handled according to their respective security practices.',
      ],
    },
    {
      heading: 'Sharing of Information',
      text: [
        "Zyloop AI does not sell or rent users' personal information to third parties. Information may be shared with trusted service providers, payment partners, technology providers, or legal authorities when necessary to deliver services, process transactions, comply with applicable laws, or protect users' rights.",
      ],
    },
    {
      heading: 'Cookies and Tracking Technologies',
      text: [
        'Our website and platform may use cookies and similar technologies to improve functionality, understand user preferences, analyze website traffic, maintain sessions, and enhance the overall user experience.',
      ],
    },
    {
      heading: 'Data Privacy and User Responsibilities',
      list: [
        'Users are responsible for ensuring that information uploaded or entered into the CRM is accurate and lawfully obtained.',
        'Users must have the necessary authorization to upload or manage customer and business information.',
        'Users should not upload sensitive personal information unless the platform and applicable laws permit such processing.',
        'Users may request access, correction, or deletion of their personal information, subject to applicable legal requirements.',
        'We take reasonable steps to protect information processed through our platform.',
      ],
    },
    {
      heading: 'User Rights',
      list: [
        'Access to their personal information.',
        'Correction of inaccurate information.',
        'Deletion of personal information, subject to applicable legal requirements.',
        'Withdrawal of consent wherever applicable.',
      ],
      after: ['Requests can be submitted through our official contact channels.'],
    },
    {
      heading: 'Third-Party Links and Integrations',
      text: [
        'Our platform may integrate with or contain links to third-party websites, applications, APIs, and services, including payment and communication providers. Zyloop AI is not responsible for the independent privacy practices or security policies of external platforms. Users are encouraged to review the respective privacy policies of third-party services.',
      ],
    },
    {
      heading: 'Updates to This Privacy Policy',
      text: [
        'Zyloop AI reserves the right to update or modify this Privacy Policy periodically. Any changes will be published on our website with the revised effective date. Continued use of our platform after updates will be subject to the revised policy, as permitted by applicable law.',
      ],
    },
    {
      heading: 'Contact Information',
      text: [
        'For questions, concerns, or requests regarding this Privacy Policy or personal data protection, please contact Zyloop AI through the official contact details provided on our website.',
      ],
      contactLink: true,
    },
  ],
}

export const refundPolicy = {
  path: '/refund-policy',
  title: 'Cancellation and Refund Policy',
  effectiveDate: REFUND_EFFECTIVE_DATE,
  intro:
    'Zyloop AI aims to provide a transparent and convenient payment, subscription, and service experience. This policy applies to purchases of CRM software, AI-powered products, subscriptions, workshops, learning programs, and other services offered by Zyloop AI.',
  sections: [
    {
      heading: 'Cancellation Policy',
      list: [
        'Users may request cancellation within 24 hours of payment, provided the purchased service, subscription, or course has not been activated or accessed.',
        'Once a subscription or service has been activated and used, cancellation requests will generally not be accepted, subject to applicable consumer protection laws and specific service agreements.',
        'Subscription cancellations may stop future renewals but do not automatically entitle users to a refund for the current billing period.',
        'All cancellation requests must be submitted through our official contact channels.',
      ],
    },
    {
      heading: 'Refund Policy',
      list: [
        'Refund requests must be submitted within 24 hours of the payment transaction.',
        'Eligible refund requests will be reviewed and processed within 5–7 business days after approval.',
        'Approved refunds will be credited through the original payment method.',
        'Refund processing time may vary depending on the payment provider or bank.',
      ],
    },
    {
      heading: 'Non-Refundable Cases',
      text: ['Refunds will generally not be provided in the following cases, subject to applicable laws:'],
      list: [
        'CRM software or subscription services have already been activated and accessed.',
        'AI tools, premium features, or paid services have already been used.',
        'Downloadable course materials, digital resources, or learning content have been accessed.',
        'Workshops, training sessions, or programs have already been attended or completed.',
        'Enrollment or purchase was made under discounted or promotional offers.',
        'Refund requests are submitted after the permitted refund period.',
      ],
    },
    {
      heading: 'Technical Issues and Failed Transactions',
      text: [
        'If an amount is deducted from your account but the purchased product, subscription, or service is not activated:',
      ],
      list: [
        'Contact Zyloop AI immediately with the payment transaction details.',
        'Our team will verify the transaction with the payment service provider.',
        'Once verified, the activation issue will be resolved or an eligible refund will be initiated.',
        'Approved refunds will be processed through the original payment method.',
      ],
    },
    {
      heading: 'Refund Processing',
      text: [
        'All eligible refunds will be initiated after verification and approval. Refund timelines may vary depending on banks, payment gateways, or other financial institutions. Zyloop AI will make reasonable efforts to ensure eligible refunds are processed promptly.',
      ],
    },
    {
      heading: 'Contact Information',
      text: [
        'For cancellation requests, subscription queries, refund requests, or payment-related issues, please contact Zyloop AI through the official contact details provided on our website.',
      ],
      contactLink: true,
    },
  ],
}
