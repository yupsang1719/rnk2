/**
 * The site's original copy. Used to seed the CMS the first time it runs, to
 * fill in any field added later, and as the fallback if content can't load.
 */
export const CONTENT_DEFAULTS = {
  header: {
    navLinks: [
      { label: 'Capabilities', href: '/#capabilities' },
      { label: 'Work', href: '/#work' },
      { label: 'Process', href: '/#process' },
      // Added after the first three so copy already saved in the CMS (which
      // is matched by position) keeps lining up with the right link.
      { label: 'Services', href: '/#services' }
    ],
    ctaLabel: 'Request a quote',
    // Not editable in the CMS: where the button goes.
    ctaHref: '/#quote'
  },

  hero: {
    image: null,
    eyebrow: 'Residential builder',
    establishedPrefix: 'EST.',
    titleBefore: 'We design it',
    titleHighlight: 'AND',
    titleAfter: 'build it.',
    lede:
      'One team carries your project from architectural drawings through planning and building regulations to a finished, guaranteed build — so nothing gets lost in translation between a designer and a site team.',
    primaryCta: 'Request a quote',
    secondaryCta: 'See our work',
    cardEyebrow: 'Get a quote',
    cardTitle: 'Free site visit. Fixed-price quote.',
    cardPoints: [
      { text: 'No-obligation site visit' },
      { text: 'Fixed-price written quote' },
      { text: 'Answer within one working day' }
    ],
    cardCta: 'Start your project',
    statYearsLabel: 'Years established',
    statProjectsLabel: 'Projects completed',
    statGuaranteeLabel: 'Structural guarantee',
    statGuaranteeUnit: 'YR',
    statOnTimeLabel: 'Delivered on time'
  },

  capabilities: {
    label: 'SEC.01 / WHAT WE BUILD',
    heading: 'Capabilities',
    lede: 'Six disciplines, one company. Every project draws on the same team of designers, engineers and site staff.',
    items: [
      { icon: 'extension', title: 'Extensions', desc: 'Single and double-storey extensions that add real living space without a move.' },
      { icon: 'loft', title: 'Loft & Garage Conversions', desc: 'Turn unused roof and garage space into bedrooms, offices or living rooms.' },
      { icon: 'newBuild', title: 'New Builds', desc: 'Ground-up homes, from a single plot infill to a full self-build.' },
      { icon: 'drawings', title: 'Design & Planning Drawings', desc: 'Architectural drawings and planning applications, done in-house from day one.' },
      { icon: 'structural', title: 'Building Regs & Structural', desc: 'Structural calculations and building regulations sign-off, handled for you.' },
      { icon: 'management', title: 'Full Project Management', desc: 'One point of contact and one programme from first sketch to final snag.' }
    ]
  },

  services: {
    label: 'SERVICES / WHAT WE DO',
    heading: 'Our services',
    lede: 'From a new kitchen to a full extension, one team handles it from start to finish. Click a service to see the work.',
    items: [
      {
        icon: 'kitchen',
        title: 'Kitchen, tiling & more',
        tagline: 'Imagine it. Design it. Build it.',
        summary:
          'Could this be the transformation your home deserves? Exceptional kitchens. Thoughtful designs. Quality craftsmanship. Build your dream kitchen with one simple conversation, and let the final product do the talking.',
        heading: 'A kitchen designed around you. Built around quality.',
        body: [
          'What if your kitchen could be more than just a place to cook? What if it became the heart of your home?',
          'At RNK2 Properties Ltd, we believe exceptional craftsmanship should be seen in every detail. This beautifully designed contemporary kitchen showcases our commitment to combining modern elegance, intelligent space planning and outstanding finishes.',
          'From the sleek handleless cabinetry and integrated appliances to the generous island workspace and carefully selected lighting, every element has been thoughtfully brought together to create a kitchen that is as practical as it is impressive.',
          'But why settle for an ordinary kitchen when your home deserves something extraordinary?',
          'Whether you’re dreaming of a complete kitchen transformation, a modern open-plan living space or a bespoke design tailored to your lifestyle, our experienced team is here to turn your vision into reality.',
          'Your home. Your vision. Our craftsmanship.',
          'With over 35 years of experience, RNK2 Properties Ltd takes pride in delivering quality workmanship, attention to detail and results our customers can be proud of.',
          'Ready to transform your kitchen? Why simply imagine your dream space when we can help you build it? Get in touch with RNK2 Properties Ltd today and let’s bring your vision to life.'
        ].join('\n\n'),
        images: []
      },
      {
        icon: 'structural',
        title: 'Structural work',
        tagline: 'Same space. Different use. More potential.',
        summary:
          'Looking to grow as a family? You dream it, we make it — we complete the project from start to finish, so everything you need is done by one company. Same house, more space, more memories. Let’s start talking!',
        heading: 'Unlock your home’s potential — more space, more possibilities',
        body: [
          'Have you ever wished your home had just that little bit more space? Perhaps an additional bedroom, a peaceful retreat or a completely new living area for your growing family?',
          'Why go through the expense and stress of moving when you could transform the home you already love?',
          'At RNK2 Properties Ltd, we specialise in turning unused spaces into beautiful, practical and valuable additions to your home. This project demonstrates our commitment to quality construction, thoughtful design and exceptional attention to detail, from the structural stages through to the finished appearance.',
          'A loft conversion is more than simply creating another room. It’s about unlocking your property’s potential, improving the way you live and creating space for the future.',
          'Imagine what your home could become with the right team behind you. At RNK2 Properties Ltd, we don’t just build spaces; we create places you’ll love to call home.'
        ].join('\n\n'),
        images: []
      },
      {
        icon: 'plumbing',
        title: 'Boiler & plumbing',
        tagline: 'Fix it. Fit it. Feel the difference.',
        summary:
          'Is your home as warm as it should be? Boilers, heaters, hot water — every plumbing job has a solution, done properly and built to last. One simple conversation is all it takes.',
        heading: 'Plumbing & heating you can rely on',
        body: [
          'Cold showers? Noisy boiler? Bills creeping up?',
          'At RNK2 Properties Ltd, we fix the problem properly, the first time. We handle all plumbing work, from changing boilers and heaters to anything else your pipes, taps or radiators throw at you. Whatever the job, big or small, we’ll get it done neatly, safely and without the fuss.',
          'Not sure what you need? That’s fine. Just start a conversation with us. We’ll listen, talk it through and point you in the right direction, with no pressure and no obligation.',
          'Ready for a warmer, worry-free home?',
          'RNK2 Properties Ltd: building comfort, one connection at a time.'
        ].join('\n\n'),
        images: []
      },
      {
        icon: 'brick',
        title: 'Brickwork & extensions',
        tagline: 'Plan it. Extend it. Love it.',
        summary:
          'Could an extension be the transformation your home deserves? Extensions. Loft conversions. Quality brickwork, built to last from the first brick to the final finish. Let the work do the talking.',
        heading: 'An extension designed around you. Built around quality.',
        body: [
          'What if your home could grow with your family? What if the space you’ve been dreaming of was only one conversation away?',
          'At RNK2 Properties Ltd, we believe exceptional craftsmanship should be seen in every detail. From the first foundation to the final brick, this extension showcases our commitment to quality workmanship, careful planning and a finish that blends beautifully with your existing home.',
          'From the neat, precise brickwork and perfectly matched finishes to the solid structural detail and well-planned window openings, every element has been thoughtfully built to look right and last for years to come.',
          'But why put up with a cramped home when you could have the space you truly need?',
          'Whether you’re dreaming of a larger kitchen, a bright open-plan living area, an extra bedroom or a full loft conversion, our experienced team is here to turn your vision into reality. We handle the build from start to finish, so you can enjoy the result without the stress.',
          'Your home. Your vision. Our craftsmanship.',
          'With over 35 years of experience, RNK2 Properties Ltd takes pride in delivering quality workmanship, attention to detail and results our customers can be proud of.',
          'Ready to add space and value to your home? Get in touch with RNK2 Properties Ltd today and let’s bring your vision to life.'
        ].join('\n\n'),
        images: []
      },
      {
        icon: 'driveway',
        title: 'Driveways & paving',
        tagline: 'Lay it. Lock it. Love it.',
        summary:
          'Could a new driveway be the first impression your home deserves? Block paving. Neat borders. Quality craftsmanship, built to last. Let’s turn your tired driveway into something you’ll be proud to come home to.',
        heading: 'A driveway designed around you. Built around quality.',
        body: [
          'What if the first thing you saw every time you came home was something you were proud of? What if your driveway could add beauty, value and kerb appeal to your property?',
          'At RNK2 Properties Ltd, we believe exceptional craftsmanship should be seen in every detail, even the ones beneath your feet. This block-paved driveway showcases our commitment to precise groundwork, careful design and a finish that stands the test of time.',
          'From the warm herringbone pattern in rich red and charcoal tones to the contrasting dark border that follows the curve of the drive, every block has been carefully laid to create a surface that is as durable as it is attractive. Properly prepared foundations and neat, tight edges mean no sinking, no weeds and no worries.',
          'But why put up with a cracked, stained or tired driveway when your home deserves a stunning first impression?',
          'Whether you’re dreaming of a brand new driveway, a modern patio, a garden path or a complete front-of-house makeover, our experienced team is here to turn your vision into reality. We handle everything from clearing the old surface to the final finishing touches, so you can enjoy the result without the stress.',
          'Your home. Your vision. Our craftsmanship.',
          'With over 35 years of experience, RNK2 Properties Ltd takes pride in delivering quality workmanship, attention to detail and results our customers can be proud of.',
          'Ready to upgrade your driveway? Get in touch with RNK2 Properties Ltd today and let’s start a conversation.'
        ].join('\n\n'),
        images: []
      }
    ],
    listHeading: 'Everything we do',
    list: [
      { text: 'EICR certificates' },
      { text: 'Gas safety certificates' },
      { text: 'Extensions — rear, front, side and roof' },
      { text: 'New builds' },
      { text: 'Demolition' },
      { text: 'Plumbing & electrics' },
      { text: 'Driveways' },
      { text: 'Construction work A–Z' }
    ],
    cta: 'Talk to us about this'
  },

  about: {
    navLabel: 'About us',
    navTeamLabel: 'Meet the team',
    eyebrow: 'Family-run since 2022',
    title: 'About us',
    body: [
      'RNK2 Properties Ltd was founded on 12 September 2022, but the community’s support has been with us for years before that. We are a family-run business that focuses on quality and perfection, so you can have peace of mind knowing you’re working with us.',
      'We are community-driven rather than money-driven. With over 35 years of experience in this field, there hasn’t been a project we haven’t completed — with zero complaints. If you are after quality, trustworthy craftsmanship, let’s talk.',
      'No job is too small or too big: from a simple tap replacement to laying the foundations of commercial properties, we do it all.',
      'Your dream is a conversation away. Find the answers to all your questions with the enquiry form below.'
    ].join('\n\n'),
    teamLabel: 'THE PEOPLE BEHIND RNK2',
    teamHeading: 'Meet the team',
    team: [
      {
        name: 'Ram Dhakal',
        role: 'CEO / Director',
        photo: null,
        messageHeading: 'A message from the Director',
        message: [
          'With over 25 years of experience in the construction industry, my journey began with hands-on work in handyman services and painting, gradually developing into a comprehensive understanding of the UK construction market. Throughout my career, I have witnessed the frustrations homeowners face when working with contractors who fall short of expectations, whether through poor workmanship, unreliable deadlines or a lack of customer care. I founded RNK2 Properties with one vision: to be the change the construction industry needs.',
          'At RNK2, I believe that customer service, trust and quality should never be compromised. Every project begins with listening, understanding your vision and working closely with you to turn your ideas into reality. Whether it is a small repair, a complete renovation, a new build, plumbing, electrical work or a home extension, no job is too small or too big for us. What matters is being there when our customers need us.',
          'I understand that your home is more than just a building; it is where your life happens. That is why we give every project our full commitment, respect your expectations and take pride in delivering work to the highest standards. Deadlines matter to us. In an industry where a promised couple of weeks can sometimes turn into months, we believe in realistic schedules, accountability and keeping our word. We also believe in fair and transparent payment arrangements, without placing unnecessary financial burdens on our customers through excessive staged payments.',
          'At RNK2, our clients are the face of our business. Their feedback, satisfaction and trust are what define our success. My mission is simple: excellence, quality and customer satisfaction. My principle has always been to put the customer first, understand their needs and deliver a service they can confidently recommend.',
          'Thank you for considering RNK2 Properties. We look forward to turning your vision into reality.'
        ].join('\n\n'),
        signoff: 'Ram Dhakal, Director | RNK2 Properties Ltd'
      },
      {
        name: 'Krish Dhakal',
        role: 'General Manager',
        photo: null,
        messageHeading: 'A message from the General Manager',
        message: [
          'My name is Krish Dhakal, and as General Manager of RNK2 Properties, I lead a team that takes pride in turning plans into places people are happy to call home. My business journey began at the age of 12, and I have since earned an Extended Diploma in Business. I remain eager to learn something new from every project.',
          'I am a sociable person who enjoys speaking with people from all walks of life. I am reliable, helpful and approachable, and I make every effort to ensure each customer is fully satisfied with our work.',
          'RNK2 Properties is proud to be a local company. We contribute to the communities we serve, and we work closely with people of all cultures and backgrounds. Our customers always come first, ahead of profit, and our only hidden extras are the ones that arrive free of charge.',
          'You dream, we fulfil.'
        ].join('\n\n'),
        signoff: 'Krish Dhakal, General Manager | RNK2 Properties Ltd'
      }
    ]
  },

  work: {
    label: 'SEC.02 / SELECTED WORK',
    heading: 'Recent projects',
    lede: 'A selection of finished jobs — each one designed, approved and built by the same team.',
    filterAll: 'All',
    sortLabel: 'Sort',
    sortDefault: 'Default order',
    sortAsc: 'Budget: low to high',
    sortDesc: 'Budget: high to low',
    viewProject: 'View project',
    empty: 'No projects match this filter.'
  },

  coverage: {
    label: 'SEC.03 / WHERE WE BUILD',
    headingPrefix: 'Recent work across',
    headingFallback: 'Where we’ve built',
    caption: 'Zoom or pan to explore, or use the list below.'
  },

  divider: {
    left: 'SCALE N.T.S.',
    right: 'DWG. RNK2-001'
  },

  trackRecord: {
    label: 'SEC.04 / TRACK RECORD',
    heading: 'Built on delivery',
    yearsUnit: 'YRS',
    yearsLabel: 'Years building',
    projectsLabel: 'Projects completed',
    guaranteeUnit: 'YR GUARANTEE',
    guaranteeLabel: 'Structural guarantee',
    insuredValue: 'FULLY INSURED',
    insuredLabel: 'Public liability cover'
  },

  process: {
    label: 'SEC.05 / HOW IT WORKS',
    heading: 'The process',
    lede: 'Four stages. One team, start to finish.',
    steps: [
      { title: 'Design & Drawings', desc: 'We survey the site and produce architectural drawings and design options in-house.' },
      { title: 'Planning & Building Regs', desc: 'We handle the planning application and building regulations submission, and answer to it.' },
      { title: 'Build', desc: 'Our own site teams and trusted trades build to the drawings, on a fixed programme.' },
      { title: 'Handover', desc: 'Snagging, sign-off, and a structural guarantee — you get a finished, certified home.' }
    ]
  },

  testimonials: {
    label: 'SEC.06 / IN THEIR WORDS',
    items: []
  },

  quote: {
    label: 'SEC.07 / GET A QUOTE',
    heading: 'Start with a conversation',
    lede:
      'Tell us about your project and we’ll get back to you within one working day to arrange a site visit. No obligation, no generic sales pitch — just a straight answer on what’s possible.',
    callPrompt: 'Prefer to call?',
    nameLabel: 'Full name',
    emailLabel: 'Email',
    phoneLabel: 'Phone',
    projectTypeLabel: 'Project type',
    projectTypePlaceholder: 'Select one…',
    projectTypes: [
      { text: 'Extension' },
      { text: 'Conversion' },
      { text: 'New Build' },
      { text: 'Design only' },
      // Added later — kept at the end so saved CMS copy still lines up.
      { text: 'Kitchen & tiling' },
      { text: 'Plumbing & heating' },
      { text: 'Brickwork' },
      { text: 'Driveway & paving' },
      { text: 'Certificates (EICR / gas safety)' },
      { text: 'Something else' }
    ],
    postcodeLabel: 'Postcode',
    messageLabel: 'Tell us about the project (optional)',
    consentText: 'I have read and agree to the',
    consentLinkText: 'Privacy Policy',
    submitLabel: 'Request a quote',
    sendingLabel: 'Sending…',
    successMessage: 'Thanks — we’ll be in touch within one working day.',
    errorMessage: 'A few details need a second look — check the form and try again.',
    networkError: 'We couldn’t reach the server. Check your connection and try again.',
    errName: 'Enter your full name.',
    errEmail: 'Enter a valid email address.',
    errPhone: 'Enter a valid phone number.',
    errProjectType: 'Choose a project type.',
    errPostcode: 'Enter a valid UK postcode.',
    errConsent: 'You must agree to the Privacy Policy to continue.'
  },

  footer: {
    areasHeading: 'Areas covered',
    assuranceHeading: 'Assurance',
    insuredLine: 'Fully insured — public liability & employer’s liability',
    guaranteeText: 'year structural guarantee on new build work',
    registrationPrefix: 'Company registration no.',
    copyrightText: 'RNK2 Properties Ltd. All rights reserved.',
    privacyLinkText: 'Privacy Policy'
  },

  project: {
    back: 'Back to work',
    factsHeading: 'Project facts',
    factType: 'Project type',
    factLocation: 'Location',
    factDuration: 'Duration',
    factCost: 'Cost band',
    cta: 'Start a similar project',
    briefHeading: 'THE BRIEF',
    approachHeading: 'THE APPROACH',
    resultHeading: 'THE RESULT',
    timelineHeading: 'THE TIMELINE',
    beforeAfterLabel: 'THE TRANSFORMATION',
    beforeAfterHeading: 'Before & after',
    beforeTag: 'Before',
    afterTag: 'After',
    moreLabel: 'SEC.08 / MORE PROJECTS',
    moreHeading: 'Other work'
  },

  privacy: {
    eyebrow: 'Legal',
    title: 'Privacy Policy',
    intro:
      'This explains what personal data RNK2 Properties Ltd collects when you contact us, why, and what rights you have.',
    lastUpdated: 'Last updated 2 November 2026.',
    whoHeading: '01 / WHO WE ARE',
    companyName: 'RNK2 Properties Ltd',
    whoText: 'is the data controller for the personal data described in this policy.',
    contactPrefix: 'You can reach us at',
    sections: [
      {
        heading: '02 / WHAT WE COLLECT',
        body: [
          'When you submit a quote request, we collect:',
          '',
          '- Your name, email address and phone number',
          '- Your postcode and the project type/details you submit in the quote form',
          '- Any message you choose to add',
          '- Standard technical/security logs kept by our hosting provider (e.g. IP address) — this site does not use cookies or analytics'
        ].join('\n')
      },
      {
        heading: '03 / WHY WE PROCESS IT & OUR LAWFUL BASIS',
        body:
          'We use your details to respond to your quote request, arrange a site visit, and provide a written quote — this is necessary to take steps at your request before entering into a contract with you. Where you’ve given consent (see below), we rely on that consent as our lawful basis.'
      },
      {
        heading: '04 / HOW LONG WE KEEP IT',
        body: '24 months from your last contact with us, or until you ask us to delete it — whichever is sooner'
      },
      {
        heading: '05 / WHO WE SHARE IT WITH',
        body: [
          'We don’t sell your data. We share it only with the following processors, who act on our instructions:',
          '',
          '- Our website hosting provider — Storing the site and any enquiry data you submit, and keeping standard security/access logs',
          '- Our email service provider — Sending you a reply to your enquiry'
        ].join('\n')
      },
      {
        heading: '06 / YOUR RIGHTS',
        body:
          'You have the right to access, correct, erase, or restrict the data we hold about you, to object to our processing, to request a copy in a portable format, and to withdraw your consent at any time. You also have the right to complain to the Information Commissioner’s Office (ICO) if you’re unhappy with how we’ve handled your data.'
      },
      {
        heading: '07 / COOKIES',
        body:
          'This site does not use analytics or advertising cookies. The only cookie it sets is a strictly necessary sign-in cookie for our own staff when they use the website’s admin area; visitors are never given one. If that changes, this policy will be updated first.'
      }
    ],
    contactHeading: '08 / CONTACT US & COMPLAINTS',
    dataRequestPrefix: 'For data requests, contact',
    icoPrefix: 'Our ICO registration number is',
    complaintText: 'You can also complain to the Information Commissioner’s Office at ico.org.uk.'
  },

  notFound: {
    label: 'ERR.404',
    heading: 'Page not found',
    text: 'That page doesn’t exist, or the project may have been taken down.',
    button: 'Back to the homepage'
  },

  seo: {
    title: 'RNK2 Properties Ltd — Design & Build Residential Builder',
    description:
      'RNK2 Properties Ltd — residential extensions, conversions and new builds. One team, from architectural drawings to a finished, guaranteed build.',
    shareTitle: 'RNK2 Properties Ltd — We design it and build it',
    shareDescription:
      'Residential extensions, conversions and new builds. One team, from architectural drawings to a finished, guaranteed build.',
    shareImage: null,
    projectTitleSuffix: '— RNK2 Properties Ltd'
  }
}
