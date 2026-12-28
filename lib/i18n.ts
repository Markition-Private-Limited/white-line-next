// ─── Language registry ────────────────────────────────────────────────────────
export type LangCode = 'en' | 'ar'

export interface LangMeta {
  label: string
  nativeLabel: string
  dir: 'ltr' | 'rtl'
  flag: string     // emoji flag (fallback)
  flagCode: string // ISO 3166-1 alpha-2 country code for flag-icons
}

export const LANG_META: Record<LangCode, LangMeta> = {
  en: { label: 'English',  nativeLabel: 'English',  dir: 'ltr', flag: '🇺🇸', flagCode: 'us' },
  ar: { label: 'Arabic',   nativeLabel: 'العربية',  dir: 'rtl', flag: '🇸🇦', flagCode: 'sa' },
}

// ─── Canonical English shape ──────────────────────────────────────────────────
const en = {
  nav: {
    links: [
      { label: 'Home',       to: '/' },
      { label: 'About Us',           to: '/about' },
      { label: 'Our Services',       to: '/services' },
      { label: 'Our Fleet',          to: '/fleet' },
      { label: 'White Line Partners', to: 'https://b2b.whitelineglobal.com/login?redirect=%2F' },
      { label: 'Contact Us', to: '/contact' },
    ],
    download: 'Download Now',
    signIn: 'Sign In',
    signOut: 'Sign Out',
    appDialog: {
      badge: 'Now on Google Play',
      h1: 'White Line',
      h2: 'is now on your phone.',
      sub: 'Download the White Line Passenger app from Google Play and book premium chauffeur rides at your fingertips. iOS is coming soon.',
      apple:  { sub: 'Get it on', main: 'App Store' },
      google: { sub: 'Get it on', main: 'Google Play' },
    },
  },

  hero: {
    line1: 'Luxury Travel With',
    line2: 'Purpose & Precision.',
    sub: 'White Line brings together premium chauffeur services and modern technology to create a transportation experience built around comfort, reliability, privacy, and exceptional service.',
    slides: [
      {
        line1: 'Luxury Travel With',
        line2: 'Purpose & Precision.',
        sub: 'White Line brings together premium chauffeur services and modern technology to create a transportation experience built around comfort, reliability, privacy, and exceptional service.',
      },
      {
        line1: 'A Fleet Built For',
        line2: 'Distinction & Comfort.',
        sub: 'From executive sedans to spacious SUVs, every vehicle in our fleet is meticulously maintained to deliver comfort, privacy, and refinement on every journey across the Kingdom.',
      },
      {
        line1: 'Chauffeurs You Can',
        line2: 'Trust, Anytime.',
        sub: 'Professionally trained chauffeurs, real-time coordination, and round-the-clock support ensure every ride with White Line is safe, punctual, and effortlessly smooth.',
      },
    ],
    services: [
      { title: 'Airport Transfer',  desc: 'Airport pickups and drop-offs.' },
      { title: 'City Trip',           desc: 'Point-to-point travel across Saudi Arabia.' },
      { title: 'Day Service',       desc: 'Full-day vehicle block.' },
      { title: 'Hourly Chauffeur',  desc: 'Keep your chauffeur by the hour.' },
      { title: 'City to City',      desc: 'Intercity travel between major cities.' },
    ],
    bookNow: 'Book Now',
    unavailableTitle: 'Service Unavailable',
    unavailableMessage: (name: string) => `${name} is not currently available in your area. Please check back soon.`,
    unavailableClose: 'Got it',
    unavailableLabel: 'Not Available',
  },

  experience: {
    label: 'The White Line Experience',
    h1: 'More Than A Ride. A',
    h2: 'Better Way To Move.',
    sub: 'White Line delivers premium chauffeur transportation for people who value comfort, reliability, and exceptional service. From airport transfers to corporate journeys, every ride is designed to make growing more effortless.',
    stats: [
      { suffix: 'K+',  label: 'Successfully\nCompleted Rides' },
      { suffix: '+',   label: 'Elite\nChauffeurs' },
      { suffix: '%',   label: 'On-Time\nRating' },
      { suffix: '24/7',label: 'Dedicated\nSupport' },
    ],
  },

  services: {
    label: 'Our Services',
    h1: 'One Destination Or Many.',
    h2: "We've Got The Ride.",
    sub: 'White Line delivers premium chauffeur transportation for people who value comfort, reliability, and exceptional service. From airport transfers to corporate journeys, every ride is designed to make growing more effortless.',
    explore: 'Explore Service',
    cards: [
      { title: 'Airport Transfer',   desc: 'Premier airport transfers with real-time flight tracking, proactive delay adjustments, and professional luggage assistance.' },
      { title: 'City to City',        desc: 'Premium intercity travel between Riyadh and major Saudi cities — Makkah, Madinah, and beyond — in absolute comfort and privacy.' },
      { title: 'City Trip',           desc: 'Private point-to-point travel across Saudi Arabia — relax or conduct business uninterrupted on a direct journey.' },
      { title: 'Day Service',        desc: 'Full-day dedicated transport for back-to-back meetings, VIP hosting, and multi-location itineraries with continuous vehicle availability.' },
      { title: 'Hourly Chauffeur',   desc: 'A dedicated private chauffeur at your disposal for dynamic itineraries, multiple stops, and complete scheduling flexibility.' },
    ],
  },

  whyChoose: {
    h1: 'Why Choose',
    brand: 'White Line',
    sub: 'Elevate your travel experience with White Line, where distinction between standard transit & premium service is found in every meticulously detail. We replace uncertainty of traditional transport with uncompromising reliability.',
    readMore: 'Read More',
  },

  journey: {
    label: 'More Than Transportation',
    h1: 'Designed Around',
    h2: 'Your Journey.',
    sub: 'Every booking is managed to perfection, ensuring that you arrive refreshed, relaxed, and strictly on time.',
    stats: [
      { num: 50,  suffix: 'K+', label: 'Completed Rides' },
      { num: 500, suffix: '+',  label: 'Elite Chauffeurs' },
      { num: 99,  suffix: '%',  label: 'On-Time Rating' },
    ],
  },

  fleet: {
    label: 'The White Line Fleet',
    h1: 'Travel In Exceptional',
    h2: 'Comfort.',
    sub: 'A meticulously maintained collection of luxury sedans and executive vehicles, engineered for utmost comfort, privacy, and seamless travel across the Kingdom.',
    cars: [
      { title: 'First Class', desc: 'Mercedes-Benz S-Class and BMW 7 Series vehicles, selected for flagship comfort and privacy.' },
      { title: 'Business Premium', desc: 'Mercedes-Benz E-Class and BMW 5 Series vehicles, ideal for refined business travel.' },
      { title: 'SUV', desc: 'Chevrolet Suburban, Chevrolet Tahoe, GMC Yukon XL, and GMC Yukon options for spacious travel.' },
      { title: 'Business Sedan', desc: 'Lexus ES350 sedans for smooth executive city and airport journeys.' },
      { title: 'Economy Sedan', desc: 'Ford Taurus sedans for comfortable, efficient travel.' },
      { title: 'Van', desc: 'Hyundai Staria vans suited to larger parties and flexible transfers.' },
    ],
  },

  testimonials: {
    label: 'The White Line Experience',
    h1: 'What Our',
    h2: 'Customers',
    h3: 'Say',
    sub: 'Trusted by leaders, dignitaries, and frequent travelers across Saudi Arabia. Read how our unwavering commitment to discretion and punctuality shapes every journey.',
    reviews: [
      { name: 'Raza Hussain',    role: 'Consultant',        text: 'Park next busy ever. Elinor her his secure far twenty eat object. Any far saw size want man. Which way you wrong.' },
      { name: 'Sultan Ali',      role: 'Business Traveller', text: 'Ten the hastened steepest feelings pleasant few surprise property. An brother he do colonel against.' },
      { name: 'Farah Khan',      role: 'Operations Manager', text: 'Can how elinor warmly mrs basket marked. Led raising expense yet demesne weather musical. Me mr what.' },
      { name: 'Raza Hussain',    role: 'Executive Director', text: 'Park next busy ever. Elinor her his secure far twenty eat object. Any far saw size want man. Which way you wrong.' },
      { name: 'Khalid Al-Rashid',role: 'CEO',                text: 'Absolute excellence in service. Every journey has been seamless — the professionalism is unmatched.' },
      { name: 'Noor Al-Sayed',   role: 'VIP Guest',          text: 'The discretion and punctuality set White Line apart. I would not use any other chauffeur service.' },
      { name: 'Abdullah Hassan', role: 'Senior Manager',     text: 'Reliable, comfortable, and always on time. A truly premium experience from booking to arrival.' },
      { name: 'Mohammed Tariq',  role: 'Corporate Client',   text: 'Outstanding fleet and exceptional drivers. My clients are always impressed. Highly recommended.' },
    ],
  },

  app: {
    h1a: 'Professional',
    h1b: 'chauffeurs',
    h2: 'at your fingertips',
    hMob1: 'Professional',
    hMob2: 'Chauffeurs',
    hMob3: 'At Your Fingertips',
    sub: 'Download the White Line Passenger app to book professional chauffeurs in select cities.',
    apple:  { sub: 'Get it on', main: 'Coming Soon' },
    google: { sub: 'Get it on', main: 'Google Play' },
  },

  about: {
    hero: {
      h1: 'Redefining Executive',
      h2: 'Travel In The Kingdom',
      sub: 'Beyond a ride — we engineer seamless journeys. From single airport transfers to full-scale corporate delegations, our curated fleet and professional chauffeurs ensure you travel in absolute comfort, privacy, and punctuality across Saudi Arabia.',
      btn1: 'Explore Our Services',
      btn2: 'Book Your Ride',
    },
    whiteline: {
      h1: 'Engineered For',
      h2: 'Discerning Standards',
      sub: 'At White Line, luxury is not merely an aesthetic — it is a discipline. We believe that true executive travel requires an uncompromising dedication to precision, where every minute detail is anticipated before you even step inside the vehicle. Our operational framework is built from the ground up to serve leaders, dignitaries, and high-profile individuals who demand absolute perfection from their environment.',
      stats: [
        { suffix: 'K+',   label: 'Successfully\nCompleted Rides' },
        { suffix: '+',    label: 'Elite\nChauffeurs' },
        { suffix: '%',    label: 'On-Time\nRating' },
        { suffix: '24/7', label: 'Dedicated\nSupport' },
      ],
    },
    mastery: {
      label: 'Mastery Behind the Wheel',
      h1: 'Precision In',
      h2: 'Every Detail',
      sub: 'At White Line, luxury is not merely an aesthetic — it is a discipline. We believe that true executive travel requires an uncompromising dedication to precision, where every minute detail is anticipated.',
      cards: [
        { title: 'Mastery Behind the Wheel', desc: 'Every chauffeur in our network is handpicked and rigorously trained beyond ordinary driving standards — ensuring each journey is handled with expertise and grace.' },
        { title: 'Punctuality as a Standard', desc: 'We treat time as the most valuable currency. Zero-compromise scheduling, real-time tracking, and proactive adjustments keep every arrival precisely on time.' },
        { title: 'Sanctuaries of Quiet Luxury', desc: 'Our fleet represents the pinnacle of automotive comfort. Each vehicle undergoes multi-point inspections and pristine detailing before every assignment.' },
      ],
    },
    advantage: {
      label: 'Tailored Corporate Solutions',
      h1: 'The White Line',
      h2: 'Advantage',
      sub: 'In a world where transportation is commonplace, we treat every journey as a standard of distinction. By combining an elite fleet, rigorously trained chauffeurs, and a relentless commitment to your privacy and punctuality.',
      cells: [
        { title: 'Designed around your journey.', desc: 'From real-time tracking to any custom destination, every detail is custom-tailored.' },
        { title: 'Professional service.', desc: 'Experienced chauffeurs, trained strictly to prioritise comfort and discretion.' },
        { title: 'Technology that works for you.', desc: 'Simple booking, automatic notifications, transparent payments, and responsive support.' },
      ],
    },
    goldStandard: {
      label: 'The Gold Standard',
      h1: 'Why Leaders Choose',
      h2: 'White Line',
      sub: 'Built on an uncompromising foundation of luxury, safety, and discretion, our service is tailored to meet the exacting standards of the Kingdom\'s elite.',
      cards: [
        { title: 'Elite Professionals', desc: 'Rigorously vetted chauffeurs trained in executive etiquette and absolute confidentiality.' },
        { title: 'Pristine Vehicles', desc: 'Meticulously maintained luxury sedans engineered for supreme comfort and safety.' },
        { title: 'Total Privacy', desc: 'Secure operational workflows ensuring complete discretion for dignitaries and leaders.' },
      ],
    },
  },

  footer: {
    tagline: 'Premium chauffeur services built on comfort, reliability, and discretion.',
    columns: {
      company:   { title: 'Company',   links: ['About Us', 'Terms & Conditions', 'Privacy Policy'] },
      services:  { title: 'Services',  links: ['City to City', 'Hourly Chauffeur', 'City Trip', 'Day Service', 'Airport Transfer'] },
      resources: { title: 'Our Fleet', links: ['First Class', 'Business Premium', 'SUV', 'Business Sedan', 'Economy Sedan', 'Van'] },
      support:   { title: 'Support',   links: ['Contact Us', 'Socials'] },
    },
  },

  servicesPage: {
    hero: {
      h1a: 'Every Journey',
      h1b: 'Deserves A Better Way.',
      sub: 'From the moment you land to the moment you arrive, White Line delivers premium chauffeur transportation with privacy, precision and a service experience designed around you.',
      btn1: 'Explore Our Services',
      btn2: 'Book Your Ride',
    },
    list: {
      label: 'Our Services',
      h1: 'One Destination Or Many.',
      h2: "We've Got The Ride.",
      sub: 'White Line delivers premium chauffeur transportation for people who value comfort, reliability, and exceptional service. From airport transfers to corporate journeys, every ride is designed to make growing more effortless.',
      explore: 'Explore Service',
      items: [
        { label: 'Airport Transfer',   h1a: 'Seamless ', h1b: 'Airport Transfers', h1c: '',     h2a: '& Flight Tracking',     h2b: '',                      body: 'Start or conclude your international journey with absolute peace of mind through our premier airport transfer service. Featuring real-time flight tracking, proactive schedule adjustments for delayed flights, and professional luggage assistance, our chauffeurs ensure a smooth, effortless transition between the terminal and your final destination.' },
        { label: 'City to City',       h1a: 'Seamless ', h1b: 'Intercity Travel', h1c: '',        h2a: 'Between Major Cities',   h2b: '',                      body: 'Bridge the distance between Riyadh and Saudi Arabia\'s major cities in absolute comfort. Our city-to-city service provides a private, uninterrupted journey in a luxury vehicle — perfect for Riyadh to Makkah, Riyadh to Madinah, and beyond. Relax, prepare for your next engagement, or conduct business confidentially across every mile.' },
        { label: 'City Trip',           h1a: '',          h1b: 'Point-To-Point', h1c: ' Travel', h2a: 'Across Saudi Arabia',      h2b: '',                      body: 'Move seamlessly in absolute comfort and tranquility. Our City Trip service provides a smooth, private, single-destination journey within an elite luxury vehicle, allowing you to relax, prepare for an upcoming meeting, or conduct confidential business on a direct route.' },
        { label: 'Day Service',        h1a: 'Dedicated Full-Day', h1b: '',      h1c: '',         h2a: '',                       h2b: 'Professional Transport',  body: "Secure a dedicated professional transportation partner for your entire day's schedule. Perfect for back-to-back corporate meetings, VIP hosting, and complex multi-location event itineraries, this comprehensive service guarantees continuous vehicle availability, flawless coordination, and uncompromised discretion from your first morning departure until late into the evening." },
        { label: 'Hourly Chauffeur',   h1a: 'On-Demand Hourly', h1b: '',        h1c: '',         h2a: '',                       h2b: 'Chauffeur Service',       body: 'Enjoy the ultimate convenience of dedicated mobility with a private chauffeur entirely at your disposal throughout the day. Designed for dynamic, ever-changing itineraries and multiple consecutive stops, this bespoke service offers unmatched flexibility, allowing you to move through your schedule at your own pace while your vehicle and driver remain ready and waiting nearby.' },
      ],
    },
  },

  customerSupportPage: {
    hero: {
      h1a: "We're Here When",
      h1b: 'You Need Us.',
      sub: 'Professional assistance for all your client support needs. Available 24/7 to handle every ticket, journey detail, dispatcher issue and unexpected delay.',
      btn: 'Get Support',
    },
    services: {
      label: 'Customer Stories',
      h1: 'More Than A Ride.',
      h2a: 'A ',
      h2b: 'Better Experience.',
      sub: 'Every journey is different. What remains consistent is the experience our passengers receive — professional chauffeurs, dependable service, premium vehicles and the comfort of knowing everything is taken care of.',
      cards: [
        { title: '24/7 Phone Support',   desc: 'Native speakers prepared to manage high-call volumes, emergency calls and trip tracking around the clock.' },
        { title: 'Booking Assistance',   desc: 'Welcome changes to active reservations, getting users matched to options directly and effortlessly.' },
        { title: 'Cancelation Support',  desc: 'Smooth handling of incoming cancelation requests with prompt communication to keep drivers updated.' },
        { title: 'Ride Issues',          desc: 'Solving urgent road situations and matching backup options quickly to maintain dispatcher performance.' },
      ],
    },
    activeTrip: {
      label: 'Active Trip Support',
      h1a: 'On The Road?',
      h1b: "We've Got You.",
      sub: 'Whether matching a fleeting slot, looking up route variants, or speaking with active drivers, our system remains synchronized.',
      btn: 'Contact Dispatch',
      cardTitle: 'Create Journey',
      cardMap: 'Active Map',
      fieldFrom: 'FROM',
      fieldTo: 'TO',
      fieldPassengers: 'PASSENGERS',
      checkRates: 'Check Rates',
      bookSupport: 'Book Support',
    },
  },

  testimonialsPage: {
    hero: {
      h1a: 'Our Customers',
      h1b: 'Say It Best.',
      sub: 'From airport arrivals to executive journeys, White Line is trusted by passengers and businesses who expect more from every mile.',
      btn: 'Read Customer Reviews',
    },
    stories: {
      label: 'Customer Stories',
      h1: 'More Than A Ride.',
      h2a: 'A ',
      h2b: 'Better Experience.',
      sub: 'Every journey is different. What remains consistent is the experience our passengers receive — professional chauffeurs, dependable service, premium vehicles and the comfort of knowing everything is taken care of.',
      quote: '"White Line made every part of my journey feel effortless. The chauffeur was punctual, discreet and incredibly professional."',
      reviewerName: 'Riad Husseini',
      reviewerRole: 'Entrepreneur',
    },
    voices: {
      label: 'Voices of Distinction',
      h1: 'Trusted By Those Who Demand',
      h2: 'Absolute Excellence',
      sub: 'Hear firsthand from the corporate leaders, dignitaries, and discerning travelers who rely on White Line to elevate their journeys, protect their privacy, and deliver uncompromised luxury across every mile.',
    },
  },

  contactPage: {
    hero: {
      h1a: "We're Here To Make Your",
      h1b: 'Journey Effortless.',
      sub: 'Whether you need help with a booking, want to arrange corporate transportation, or simply have questions, our team is ready to assist.',
    },
    info: {
      h1: "Let's Talk About Your",
      h2: 'Next Journey.',
      body: 'Our team is available to help with reservations, chauffeur services, corporate accounts, fleet questions, and customer support.',
      cards: [
        { title: 'Call Us',            value: '+966 55 643 1546',     sub: 'For bookings and immediate assistance' },
        { title: 'Email Us',           value: 'booking@whitelineglobal.com', sub: 'We aim to respond as quickly as possible' },
        { title: 'Support Available',  value: 'Sat–Thu, 9:30 AM – 5:30 PM', sub: 'For active rides and urgent inquiries' },
      ],
    },
    form: {
      title: 'Send us a message',
      sub: 'Fill out what you need and a member of our team will get back to you.',
      firstName: 'First Name', firstNamePh: 'First name',
      lastName: 'Last Name',   lastNamePh: 'Last name',
      email: 'Email address',  emailPh: 'your@email.com',
      phone: 'Phone Number',   phonePh: '+1 (555) 000-0000',
      helpLabel: 'How can we help?', helpPh: 'Select an option',
      helpOptions: ['Book a Ride', 'Corporate Account Inquiry', 'Fleet Information', 'Customer Support', 'Other'],
      dateLabel: 'Preferred Date',
      passengersLabel: 'Passengers',
      passenger: 'Passenger', passengers: 'Passengers',
      messageLabel: 'Message', messagePh: 'Tell us about your request...',
      sendBtn: 'Send Message',
      sentTitle: 'Message Sent!',
      sentBody: 'Thank you for reaching out. A member of our team will get back to you through email shortly.',
      errFirstName: 'First name is required',
      errFirstNameShort: 'First name must be at least 2 characters',
      errFirstNameInvalid: 'First name can only contain letters',
      errFirstNameLong: 'First name must be under 50 characters',
      errLastName: 'Last name is required',
      errLastNameShort: 'Last name must be at least 2 characters',
      errLastNameInvalid: 'Last name can only contain letters',
      errLastNameLong: 'Last name must be under 50 characters',
      errEmail: 'Email address is required',
      errEmailInvalid: 'Enter a valid email address',
      errEmailLong: 'Email must be under 254 characters',
      errPhoneInvalid: 'Enter a valid phone number',
      errHelpTopic: 'Please select an option',
      errMessage: 'Message is required',
      errMessageShort: 'Message must be at least 10 characters',
      errMessageLong: 'Message must be under 2000 characters',
      errDateRequired: 'Preferred date is required',
      errDatePast: 'Date cannot be in the past',
    },
  },

  b2bLogin: {
    portal: 'Partner Portal',
    tagline: 'Precision in Motion',
    sub: 'The command center for the world\'s most elite chauffeur logistics operations.',
    copyright: '© 2026 White Line',
    privacy: 'Privacy Policy',
    terms: 'Terms & Conditions',
    loginTab: 'Login',
    signupTab: 'Sign UP',
    email: 'Email Address',
    emailPlaceholder: 'Enter your email address',
    password: 'Password',
    passwordPlaceholder: 'Enter your password',
    forgotPassword: 'Forgot Password?',
    rememberMe: 'Remember me',
    loginBtn: 'Login to Dashboard',
  },

  fleetPage: {
    hero: {
      h1a: 'A ',
      h1b: 'Vehicle',
      h1c: ' For',
      h2: 'Every Occasion',
      sub: 'From executive sedans to spacious SUVs and luxury vans, every vehicle in our fleet is meticulously maintained and selected to deliver uncompromising comfort, privacy, and refinement — whatever the occasion demands.',
      btn: 'Explore Our Fleet',
    },
    cars: {
      label: 'White Line Fleet',
      h1: 'An Elite Fleet Engineered For',
      h2a: 'Supreme ',
      h2b: 'Comfort And Distinction',
      sub: 'Our meticulously maintained collection of high-end vehicles represents the absolute pinnacle of automotive luxury. Each model in our fleet undergoes rigorous multi-point inspections and pristine detailing.',
      title: 'Our Fleet',
      headerDesc: 'Choose from our premium fleet for a comfortable and reliable travel experience.',
      luggages: 'Luggages',
      persons: 'Persons',
      fetchError: 'Unable to load fleet information. Please try again later.',
      fetchEmpty: 'No vehicles available at this time.',
      filters: ['All', 'First Class', 'Business Premium', 'SUV', 'Business Sedan', 'Economy Sedan', 'Van'],
      descs: [
        'The pinnacle of automotive luxury — commanding presence, refined silence, and unmatched first-class comfort.',
        'Bold executive engineering with a serene, chauffeur-focused cabin built for ultimate refinement.',
        'Premium business performance blending sharp dynamics with a composed and luxurious interior.',
        'Full-size luxury SUV with three rows of generous seating and commanding road presence.',
        'Iconic full-size SUV delivering powerful performance and spacious premium comfort for every journey.',
        'Extended luxury SUV offering the ultimate in passenger space, power, and smooth highway capability.',
        'Full-size luxury SUV with a powerful presence and a comfortable, well-appointed interior.',
        'Smooth and sophisticated executive sedan with a serene ride and a refined, upscale cabin.',
        'Dependable and comfortable full-size sedan — ideal for efficient, professional everyday travel.',
        'Spacious and versatile luxury van designed for larger groups with maximum comfort and practicality.',
        'Premium large-capacity van built for group travel with a refined cabin, generous luggage capacity, and a smooth, composed ride.',
      ],
      categoryMeta: [
        { title: 'First Class', desc: 'Our most luxurious vehicles for an exceptional travel experience.' },
        { title: 'Business Premium', desc: 'Premium comfort for business and executive travel.' },
        { title: 'SUV', desc: 'Spacious and powerful for both business and family travel.' },
        { title: 'Business Sedan', desc: 'Ideal for professional and corporate travel.' },
        { title: 'Economy Sedan', desc: 'Comfortable and reliable for everyday travel.' },
        { title: 'Van', desc: 'Perfect for group travel with maximum comfort.' },
      ],
    },
  },

  airportTransferPage: {
    hero: {
      h1a: 'Seamless',
      h1b: 'Airport Transfers',
      sub: 'From the moment your flight lands to your final destination — White Line ensures a flawless, punctual, and completely stress-free airport experience with professional chauffeurs and real-time flight tracking.',
      btn1: 'Book a Transfer',
      btn2: 'Explore Service',
    },
    overview: {
      label: 'Service Overview',
      h1a: 'Elevating',
      h1b: 'Airport Transfers',
      h2: 'Through Precision Logistics',
      body: 'Starting or concluding an international journey should never be a source of friction. Our airport service is meticulously engineered to eliminate the uncertainties of modern air travel, providing a seamless transition between the terminal and your final destination. By integrating real-time flight monitoring, proactive schedule adjustments for delayed arrivals, and personalised meet-and-greet protocols inside the terminal, we ensure that your arrival or departure is met with absolute punctuality and effortless elegance.',
    },
    steps: {
      label: 'Precision Logistics',
      h1a: 'A Effortless',
      h1b: 'Four-Step Journey',
      h2: 'Designed For Peace Of Mind',
      sub: 'Every journey is different. What remains consistent is the experience our passengers receive — professional chauffeurs, dependable service, premium vehicles and the comfort of knowing everything is taken care of.',
      items: [
        { num: '01', title: 'Effortless Booking', desc: 'Secure your vehicle seamlessly through our intuitive platform or digital app by simply entering your flight number, schedule, and destination details to initiate your reservation instantly.' },
        { num: '02', title: 'Proactive Monitoring', desc: "Our dispatch system continuously monitors your flight's live status, automatically adjusting your chauffeur's arrival time to accommodate early landings or unexpected delays without any hassle." },
        { num: '03', title: 'Terminal Welcome', desc: 'Step off the plane and into expert care as your vetted, professional chauffeur greets you inside the terminal arrival hall, holding a clear identifier and assisting you with your luggage.' },
        { num: '04', title: 'Tranquil Transit', desc: 'Relax or catch up on work within a private, climate-controlled luxury sanctuary as your chauffeur navigates the optimal route directly to your hotel, office, or residence.' },
      ],
    },
    features: {
      label: 'Key Features',
      h1a: 'Your ',
      h1b: 'Chauffeur',
      h1c: ', At',
      h2: 'Your Fingertips.',
      sub: 'The White Line app acts as your personal terminal concierge. Real-time driver status, terminal coordination notes, and instant billing are always active.',
      items: [
        { title: 'Stress-Free Arrival Windows', desc: 'Enjoy inclusive complimentary waiting time after landing so you never feel rushed through customs and luggage retrieval.' },
        { title: 'Live Flight Monitoring', desc: 'Continuous tracking allows our team to automatically adjust your pickup time for early arrivals or flight delays.' },
        { title: 'Professional Meet & Greet', desc: 'Your vetted, professional chauffeur greets you inside the arrival hall with a clear sign and full luggage assistance.' },
        { title: 'Tailored Luxury Vehicles', desc: 'Select from elite sedans and spacious SUVs perfectly suited for solo travelers or large corporate delegations.' },
      ],
    },
    faq: {
      label: 'Answers To Frequent Concerns',
      h1: 'Questions Before',
      h2: 'You Book?',
      sub: 'We operate with absolute transparency. If your question is not listed here, please connect with our round-the-clock support.',
      items: [
        {
          q: 'How do I track my incoming driver?',
          a: 'Through the White Line app, you receive live GPS tracking of your chauffeur from the moment they are dispatched. You will also receive proactive SMS notifications with real-time arrival estimates.',
        },
        {
          q: 'Can I alter my drop-off location mid-trip?',
          a: 'Yes. Simply inform your chauffeur or contact our support team during the journey. Changes are accommodated without friction — any fare adjustment is communicated transparently before it is applied.',
        },
        {
          q: 'What if my incoming flight is significantly delayed?',
          a: 'Our dispatch system monitors your flight in real time. Your chauffeur\'s arrival is automatically adjusted to align with your updated landing time at no additional charge — no calls or messages required from your side.',
        },
        {
          q: 'How are toll prices and parking fees calculated?',
          a: 'All applicable tolls and airport parking fees are included in your quoted fare upfront. There are no surprise charges at the end of your journey — what you see at booking is what you pay.',
        },
      ],
    },
  },

  hourlyBookingPage: {
    hero: {
      h1a: 'Flexible Hourly Chauffeur',
      h1b: 'Service Tailored',
      sub: 'Move through your demanding schedule with total freedom and poise. Our premium hourly chauffeur service keeps a private luxury vehicle and professional driver entirely at your disposal, ensuring seamless mobility, zero wait times, and complete privacy across every mile of your journey.',
      btn1: 'Book Hourly Booking',
      btn2: 'Explore Service',
    },
    overview: {
      label: 'Service Overview',
      h1a: 'Elevating On-Demand Mobility',
      h1b: '',
      h2: 'Through Unmatched Flexibility',
      body: 'Moving through a demanding schedule should never be constrained by rigid transportation plans. Our hourly chauffeur service is meticulously engineered to provide absolute flexibility, keeping a private luxury vehicle and professional driver entirely at your disposal. Whether you are managing back-to-back corporate meetings, private site visits, or a dynamic city itinerary, we ensure a seamless, uninterrupted environment where your time is fiercely protected and every route is masterfully navigated.',
    },
    steps: {
      label: 'Precision Logistics',
      h1a: 'A Effortless',
      h1b: 'Four-Step Journey',
      h2: 'Designed For Peace Of Mind',
      sub: 'Every journey is different. What remains consistent is the experience our passengers receive — professional chauffeurs, dependable service, premium vehicles and the comfort of knowing everything is taken care of.',
      items: [
        { num: '01', title: 'Effortless Booking', desc: 'Secure your vehicle seamlessly through our intuitive platform or digital app by simply entering your flight number, schedule, and destination details to initiate your reservation instantly.' },
        { num: '02', title: 'Proactive Monitoring', desc: "Our dispatch system continuously monitors your flight's live status, automatically adjusting your chauffeur's arrival time to accommodate early landings or unexpected delays without any hassle." },
        { num: '03', title: 'Terminal Welcome', desc: 'Step off the plane and into expert care as your vetted, professional chauffeur greets you inside the terminal arrival hall, holding a clear identifier and assisting you with your luggage.' },
        { num: '04', title: 'Tranquil Transit', desc: 'Relax or catch up on work within a private, climate-controlled luxury sanctuary as your chauffeur navigates the optimal route directly to your hotel, office, or residence.' },
      ],
    },
    features: {
      label: 'Key Features',
      h1a: 'Your ',
      h1b: 'Chauffeur',
      h1c: ', At',
      h2: 'Your Fingertips.',
      sub: 'The White Line app acts as your personal terminal concierge. Real-time driver status, terminal coordination notes, and instant billing are always active.',
      items: [
        { title: 'Stress-Free Arrival Windows', desc: 'Enjoy inclusive complimentary waiting time after landing so you never feel rushed through customs and luggage retrieval.' },
        { title: 'On-Demand Adaptability', desc: 'Enjoy complete freedom to update your itinerary, add impromptu stops, or modify your destination.' },
        { title: 'Dedicated Presence', desc: 'Step out of your meetings or appointments to find your professional chauffeur and pristine vehicle ready.' },
        { title: 'Seamless Completion', desc: 'Conclude your productive day with a relaxed ride back to your residence or hotel, supported by flawless service.' },
      ],
    },
    faq: {
      label: 'Answers To Frequent Concerns',
      h1: 'Questions Before',
      h2: 'You Book?',
      sub: 'We operate with absolute transparency. If your question is not listed here, please connect with our round-the-clock support.',
      items: [
        {
          q: 'How do I track my incoming driver?',
          a: 'Through the White Line app, you receive live GPS tracking of your chauffeur from the moment they are dispatched. You will also receive proactive SMS notifications with real-time arrival estimates.',
        },
        {
          q: 'Can I alter my drop-off location mid-trip?',
          a: 'Yes. Simply inform your chauffeur or contact our support team during the journey. Changes are accommodated without friction — any fare adjustment is communicated transparently before it is applied.',
        },
        {
          q: 'What if my incoming flight is significantly delayed?',
          a: 'Our dispatch system monitors your flight in real time. Your chauffeur\'s arrival is automatically adjusted to align with your updated landing time at no additional charge — no calls or messages required from your side.',
        },
        {
          q: 'How are toll prices and parking fees calculated?',
          a: 'All applicable tolls and airport parking fees are included in your quoted fare upfront. There are no surprise charges at the end of your journey — what you see at booking is what you pay.',
        },
      ],
    },
  },

  cityToCityPage: {
    hero: {
      h1a: 'Seamless Long-Distance',
      h1b: 'Intercity Travel',
      sub: 'Bridge the distance between major metropolitan hubs without the friction of traditional travel. Our premium City Trip service provides an elite, private environment within a luxury vehicle, allowing you to relax, prepare for upcoming engagements, or conduct confidential business uninterrupted across every mile.',
      btn1: 'Book City to City',
      btn2: 'Explore Service',
    },
    overview: {
      label: 'Service Overview',
      h1a: 'Elevating',
      h1b: 'Intercity Travel',
      h2: 'Through Smooth Transit',
      body: 'Traveling between cities should be an extension of your productive workspace or a tranquil sanctuary rather than a commute to endure. Our intercity transport service is meticulously engineered to eliminate the fatigue of long-distance driving, airport security lines, and crowded transit hubs. By providing an elite vehicle, an experienced long-distance chauffeur, and a completely private, quiet cabin, we ensure that your regional journeys are transformed into an effortless, relaxing experience from your departure point to your final destination.',
    },
    steps: {
      label: 'Precision Logistics',
      h1a: 'A Effortless',
      h1b: 'Four-Step Journey',
      h2: 'Designed For Peace Of Mind',
      sub: 'Every journey is different. What remains consistent is the experience our passengers receive — professional chauffeurs, dependable service, premium vehicles and the comfort of knowing everything is taken care of.',
      items: [
        { num: '01', title: 'Effortless Booking', desc: 'Secure your vehicle seamlessly through our intuitive platform or digital app by simply entering your flight number, schedule, and destination details to initiate your reservation instantly.' },
        { num: '02', title: 'Proactive Monitoring', desc: "Our dispatch system continuously monitors your flight's live status, automatically adjusting your chauffeur's arrival time to accommodate early landings or unexpected delays without any hassle." },
        { num: '03', title: 'Terminal Welcome', desc: 'Step off the plane and into expert care as your vetted, professional chauffeur greets you inside the terminal arrival hall, holding a clear identifier and assisting you with your luggage.' },
        { num: '04', title: 'Tranquil Transit', desc: 'Relax or catch up on work within a private, climate-controlled luxury sanctuary as your chauffeur navigates the optimal route directly to your hotel, office, or residence.' },
      ],
    },
    features: {
      label: 'Key Features',
      h1a: 'Your ',
      h1b: 'Long-Distance Journey',
      h1c: ',',
      h2: 'Optimized For Comfort & Focus.',
      sub: 'Experience regional travel built around premium amenities, safety, and total privacy.',
      items: [
        { title: 'Direct Intercity Travel', desc: 'Skip the airport terminals and train stations with direct, door-to-door transportation from your exact origin to your destination.' },
        { title: 'Long-Distance Experts', desc: 'Travel securely with rigorously vetted, professional chauffeurs experienced in navigating regional highways.' },
        { title: 'Quiet, Connected Cabin', desc: 'Utilize the uninterrupted, climate-controlled environment to conduct calls, review documents, or rest peacefully.' },
        { title: 'Luxury Vehicles for Long Hauls', desc: 'Choose from our high-end fleet of spacious sedans and luxury SUVs engineered specifically to deliver supreme ride comfort.' },
      ],
    },
    faq: {
      label: 'Answers To Frequent Concerns',
      h1: 'Questions Before',
      h2: 'You Book?',
      sub: 'We operate with absolute transparency. If your question is not listed here, please connect with our round-the-clock support.',
      items: [
        {
          q: 'How do I track my incoming driver?',
          a: 'Through the White Line app, you receive live GPS tracking of your chauffeur from the moment they are dispatched. You will also receive proactive SMS notifications with real-time arrival estimates.',
        },
        {
          q: 'Can I alter my drop-off location mid-trip?',
          a: 'Yes. Simply inform your chauffeur or contact our support team during the journey. Changes are accommodated without friction — any fare adjustment is communicated transparently before it is applied.',
        },
        {
          q: 'What if my incoming flight is significantly delayed?',
          a: 'Our dispatch system monitors your flight in real time. Your chauffeur\'s arrival is automatically adjusted to align with your updated landing time at no additional charge — no calls or messages required from your side.',
        },
        {
          q: 'How are toll prices and parking fees calculated?',
          a: 'All applicable tolls and airport parking fees are included in your quoted fare upfront. There are no surprise charges at the end of your journey — what you see at booking is what you pay.',
        },
      ],
    },
  },

  dayServicePage: {
    hero: {
      h1a: 'Dedicated Full-Day',
      h1b: 'Professional Transportation',
      sub: "Secure a dedicated professional transportation partner for your entire day's schedule. Perfect for back-to-back corporate meetings, VIP hosting, and complex multi-location event itineraries, our comprehensive day service guarantees continuous vehicle availability and flawless coordination.",
      btn1: 'Book Day Service',
      btn2: 'Explore Service',
    },
    overview: {
      label: 'Service Overview',
      h1a: 'Comprehensive',
      h1b: 'Full-Day',
      h2: 'Partnerships',
      body: 'Managing high-stakes corporate events, intensive business tours, or VIP guest hosting requires a transportation partner who offers total reliability and adaptability. Our day service is meticulously designed to provide a dedicated luxury vehicle and chauffeur for an extended full-day duration. By eliminating the need for recurring bookings and ensuring continuous availability, we create a stable, private environment that adapts effortlessly to your evolving schedule, allowing you to focus entirely on your objectives while every logistical detail is handled with precision.',
    },
    steps: {
      label: 'Precision Logistics',
      h1a: 'A Effortless',
      h1b: 'Four-Step Journey',
      h2: 'Designed For Peace Of Mind',
      sub: 'Every journey is different. What remains consistent is the experience our passengers receive — professional chauffeurs, dependable service, premium vehicles and the comfort of knowing everything is taken care of.',
      items: [
        { num: '01', title: 'Effortless Booking', desc: 'Secure your vehicle seamlessly through our intuitive platform or digital app by simply entering your flight number, schedule, and destination details to initiate your reservation instantly.' },
        { num: '02', title: 'Proactive Monitoring', desc: "Our dispatch system continuously monitors your flight's live status, automatically adjusting your chauffeur's arrival time to accommodate early landings or unexpected delays without any hassle." },
        { num: '03', title: 'Terminal Welcome', desc: 'Step off the plane and into expert care as your vetted, professional chauffeur greets you inside the terminal arrival hall, holding a clear identifier and assisting you with your luggage.' },
        { num: '04', title: 'Tranquil Transit', desc: 'Relax or catch up on work within a private, climate-controlled luxury sanctuary as your chauffeur navigates the optimal route directly to your hotel, office, or residence.' },
      ],
    },
    features: {
      label: 'Key Features',
      h1a: 'Premium ',
      h1b: 'Full-Day Benefits',
      h1c: '',
      h2: 'Designed For Reliability',
      sub: 'Experience continuous, uninterrupted luxury transportation backed by elite service standards built for demanding schedules.',
      items: [
        { title: 'Continuous Vehicle Dedication', desc: 'Enjoy a dedicated luxury vehicle and chauffeur entirely at your disposal from morning until night.' },
        { title: 'Multi-Stop Coordination', desc: 'Effortlessly handle back-to-back corporate meetings, venue changes, and VIP hosting schedules with seamless routing.' },
        { title: 'Elite Privacy Standards', desc: 'Operate securely within a confidential, private environment supported by background-vetted, professional chauffeurs.' },
        { title: 'Executive Vehicles for Delegations', desc: 'Select from our high-end sedans and spacious luxury vehicles perfectly configured to accommodate executives.' },
      ],
    },
    faq: {
      label: 'Answers To Frequent Concerns',
      h1: 'Questions Before',
      h2: 'You Book?',
      sub: 'We operate with absolute transparency. If your question is not listed here, please connect with our round-the-clock support.',
      items: [
        {
          q: 'How do I track my incoming driver?',
          a: 'Through the White Line app, you receive live GPS tracking of your chauffeur from the moment they are dispatched. You will also receive proactive SMS notifications with real-time arrival estimates.',
        },
        {
          q: 'Can I alter my drop-off location mid-trip?',
          a: 'Yes. Simply inform your chauffeur or contact our support team during the journey. Changes are accommodated without friction — any fare adjustment is communicated transparently before it is applied.',
        },
        {
          q: 'What if my incoming flight is significantly delayed?',
          a: 'Our dispatch system monitors your flight in real time. Your chauffeur\'s arrival is automatically adjusted to align with your updated landing time at no additional charge — no calls or messages required from your side.',
        },
        {
          q: 'How are toll prices and parking fees calculated?',
          a: 'All applicable tolls and airport parking fees are included in your quoted fare upfront. There are no surprise charges at the end of your journey — what you see at booking is what you pay.',
        },
      ],
    },
  },

  oneWayRidePage: {
    hero: {
      h1a: 'Direct Point-To-Point',
      h1b: 'Travel Across Saudi Arabia',
      sub: 'Experience seamless, point-to-point transportation across Saudi Arabia, meticulously designed for efficiency and elegance. Whether you are heading to a high-stakes corporate briefing, a private appointment, or an evening engagement, your journey remains direct, private, and perfectly timed — wherever your destination.',
      btn1: 'Book City Trip',
      btn2: 'Explore Service',
    },
    overview: {
      label: 'Service Overview',
      h1a: 'Elevating Point-To-Point Travel Through',
      h1b: 'Uncompromised Punctuality',
      h2: '',
      body: 'Getting to a single destination should never be complicated by traffic stress or navigation hurdles. Our City Trip service is engineered to provide direct, point-to-point executive transit that gets you where you need to be with absolute efficiency. By removing the friction of driving and parking, we offer a tranquil, climate-controlled cabin where you can relax, review your notes, or prepare mentally for your upcoming engagement, arriving completely composed and on time.',
    },
    steps: {
      label: 'Precision Logistics',
      h1a: 'A Effortless',
      h1b: 'Four-Step Journey',
      h2: 'Designed For Peace Of Mind',
      sub: 'Every journey is different. What remains consistent is the experience our passengers receive — professional chauffeurs, dependable service, premium vehicles and the comfort of knowing everything is taken care of.',
      items: [
        { num: '01', title: 'Effortless Booking', desc: 'Secure your vehicle seamlessly through our intuitive platform or digital app by simply entering your pickup point, schedule, and destination details to confirm your reservation instantly.' },
        { num: '02', title: 'Proactive Dispatch', desc: 'Our dispatch system continuously tracks your chauffeur in real time, ensuring a punctual arrival at your exact pickup point, with live status updates sent straight to your phone.' },
        { num: '03', title: 'Doorstep Welcome', desc: 'Step outside and into expert care as your vetted, professional chauffeur greets you at your exact pickup point, ready to assist with any bags or belongings.' },
        { num: '04', title: 'Tranquil Transit', desc: 'Relax or catch up on work within a private, climate-controlled luxury sanctuary as your chauffeur navigates the optimal route directly to your destination.' },
      ],
    },
    features: {
      label: 'Key Features',
      h1a: 'An Effortless ',
      h1b: 'Four-Step Journey',
      h1c: '',
      h2: 'From Pickup To Destination',
      sub: 'From booking your direct ride to your final drop-off, our streamlined workflow ensures absolute transparency, smooth dispatch, and complete peace of mind.',
      items: [
        { title: 'Non-Stop Point-To-Point Transit', desc: 'Travel directly from your exact origin to your destination without any unnecessary detours or intermediate stops.' },
        { title: 'Timely Schedule Execution', desc: 'Arrive at your corporate meetings or private appointments strictly on time, supported by advanced route planning for every journey.' },
        { title: 'Undisturbed Environment', desc: 'Utilize your transit time to make confidential phone calls, handle emails, or simply relax in complete privacy.' },
        { title: 'Premium Fleet Selection', desc: 'Choose from our immaculate range of luxury sedans and executive vehicles designed for refined urban travel.' },
      ],
    },
    faq: {
      label: 'Answers To Frequent Concerns',
      h1: 'Questions Before',
      h2: 'You Book?',
      sub: 'We operate with absolute transparency. If your question is not listed here, please connect with our round-the-clock support.',
      items: [
        {
          q: 'How do I track my incoming driver?',
          a: 'Through the White Line app, you receive live GPS tracking of your chauffeur from the moment they are dispatched. You will also receive proactive SMS notifications with real-time arrival estimates.',
        },
        {
          q: 'Can I alter my drop-off location mid-trip?',
          a: 'Yes. Simply inform your chauffeur or contact our support team during the journey. Changes are accommodated without friction — any fare adjustment is communicated transparently before it is applied.',
        },
        {
          q: 'Can I book a City Trip on short notice?',
          a: 'Yes, subject to chauffeur availability. Most City Trip bookings can be confirmed within minutes through the app or website — no advance notice required.',
        },
        {
          q: 'How is my City Trip fare calculated?',
          a: 'Your fare is calculated based on the distance and estimated time between your pickup and drop-off points, plus any applicable tolls. The full fare is shown upfront before you confirm your booking — no surprise charges.',
        },
      ],
    },
  },

  whyChooseUsPage: {
    hero: {
      h1a: 'The ',
      h1b: 'Difference',
      h1c: ' Is',
      h2: 'In Every Mile.',
      sub: 'White Line brings together premium chauffeur services and modern technology to create a transportation experience built around comfort, reliability, privacy, and exceptional service.',
      btn1: 'Explore Our Services',
      btn2: 'About Our Cars',
    },
    detail: {
      row1: {
        h1: 'Why Leaders Choose White Line For',
        h2: 'Executive Travel',
        body: 'In a fast-paced world where ordinary transportation often overlooks the finer nuances of comfort and security, White Line stands apart by treating every single journey as a true standard of distinction. We understand that for corporate leaders, dignitaries, and high-profile individuals, travel is not merely about reaching a physical destination — it is a critical extension of your professional standing, personal standards, and peace of mind.',
      },
      row2: {
        h1: 'Designed For ',
        h2: 'Every Scale',
        h3: 'Of Corporate Travel',
        body: "True luxury is defined by effortless execution, and our operational philosophy is built to adapt seamlessly to your exact requirements, no matter the scale. Whether you require a single, highly confidential airport transfer for a key executive arrival or an entire luxury fleet reserved for a multi-day international corporate summit, our advanced logistics framework handles the complexity behind the scenes so you don't have to.",
      },
    },
    quote: {
      plain: 'True Security Is Invisible Yet Ever-Present. At White Line, We Believe That Absolute Peace Of Mind Cannot Be Achieved',
      bold: 'Through Ordinary Measures—It Requires A Seamless Integration Of Advanced Vehicle Tracking, Rigorous Vetting.',
    },
    betterExp: {
      label: 'A Better Experience',
      h1: 'Luxury Is How You ',
      h2: 'Feel.',
      body: "We don't define luxury by expensive extras. For us, luxury is removing friction, keeping you secure, knowing your chauffeur is prepared, and having the information you need in a seamless way.",
      points: [
        { num: '01', title: 'Prepared for Your Journey', desc: 'The vehicle is sanitized, equipped with charging options, and climate-set before you board.' },
        { num: '02', title: 'Connected From Booking to Arrival', desc: 'Instant confirmations, driver contact info, vehicle status, and invoice copies are always accessible.' },
        { num: '03', title: 'Designed Around You', desc: 'Save favorite routes, choose preferred interior setups, and tailor support requests easily.' },
      ],
    },
    faq: {
      label: 'Frequently Asked Questions',
      h1: 'Before You ',
      h2: 'Reach Out.',
      h3: 'Everything You Need To Know',
      items: [
        { q: 'How can I book a White Line ride?', a: 'Booking is simple — use our mobile app, website, or call our 24/7 concierge line. You can schedule rides in advance or request one on demand. Instant confirmation is sent the moment your booking is secured.' },
        { q: 'Can I contact support about an existing booking?', a: "Absolutely. Our support team is reachable around the clock via in-app chat, email, or phone. You can modify, cancel, or get updates on any booking within seconds. Your driver's contact details are also shared once a chauffeur is assigned." },
        { q: 'Do you offer corporate transportation?', a: 'Yes. We provide dedicated corporate accounts with monthly invoicing, priority fleet access, multi-passenger coordination, and a dedicated account manager. Our corporate packages are tailored to fit the pace of your business.' },
        { q: 'Can I request a specific vehicle?', a: 'You can choose from our curated fleet — from executive sedans to full-size SUVs — at the time of booking. If you have a recurring preference, we save it to your profile so every ride is set up the way you like it.' },
        { q: 'Is customer support available 24/7?', a: 'Yes. White Line operates around the clock with live agents ready to assist. Whether you need last-minute changes, have questions mid-journey, or want to plan a future trip, someone is always available to help.' },
        { q: 'Are White Line chauffeurs professionally trained?', a: 'Every chauffeur undergoes rigorous background screening, defensive driving certification, and customer-service training before joining our fleet. We regularly audit performance through passenger feedback and internal quality reviews.' },
      ],
    },
  },

  privacyPage: {
    hero: {
      h1a: 'Privacy',
      h1b: 'Policy',
      sub: 'This Privacy Policy explains how White Line collects, uses, shares and protects your personal data when you use our website, the White Line Passenger App, the B2B Client Portal and our chauffeur services, under the Saudi Personal Data Protection Law (PDPL).',
    },
    effectiveDate: 'Last updated: December 2026',
    copyright: 'White Line Set Establishment. All rights reserved.',
    intro: 'This Privacy Policy explains how White Line collects, uses, shares and protects personal data when you use our website (whitelineglobal.com), the White Line Passenger App, the B2B Client Portal and our chauffeur services. It is issued under the Saudi Personal Data Protection Law (PDPL) and its Implementing Regulations.',
    sections: [
      {
        title: '1. Who We Are',
        body: 'The data controller is White Line Set Establishment, Commercial Registration No. 7021315119, RHGA7630, King Abdulaziz Road, Al Muruj, Riyadh 12282, Kingdom of Saudi Arabia ("White Line", "we", "us"). Privacy contact: booking@whitelineglobal.com · +966 55 643 1546.',
        subsections: [],
      },
      {
        title: '2. Personal Data We Collect',
        body: '',
        subsections: [
          { title: 'Account details', body: 'Name, mobile number, email, sign-in method (phone OTP or Google). Provided by you.', items: [] },
          { title: 'Booking details', body: 'Pickup and drop-off addresses, date and time, service, vehicle, number of passengers, flight number, notes. Provided by you.', items: [] },
          { title: 'Guest details', body: 'Guest name and mobile number, when you book for someone else. Provided by the person booking.', items: [] },
          { title: 'Location', body: 'Pickup and drop-off points; your device location only if you allow it.', items: [] },
          { title: 'Payment details', body: 'Amount, payment status, transaction reference, card type and last digits. Collected by our payment provider.', items: [], footer: 'We do not collect your full card number. Card details are entered on our payment provider\'s secure page.' },
          { title: 'Communications', body: 'Complaints, ratings, messages to support.', items: [] },
          { title: 'Corporate client details', body: 'Company name, CR and VAT numbers, address, contact person, portal users, contracts, invoices, bank transfer receipts. Provided by the company.', items: [] },
          { title: 'Technical data', body: 'Device type, app version, IP address, notification token, cookies on the website. Collected from your device or browser.', items: [] },
        ],
      },
      {
        title: '3. Why We Use It and Our Legal Basis',
        body: 'Under the PDPL, we rely on the following legal bases for each purpose:',
        subsections: [
          {
            title: '',
            body: '',
            items: [
              'Create and manage your account — performance of our agreement with you.',
              'Take, confirm, assign and carry out bookings, including sharing pickup details with your chauffeur — performance of our agreement with you.',
              'Take payments, issue refunds and tax invoices — performance of our agreement; legal obligation (tax laws).',
              'Send booking updates by SMS, email and app notifications — performance of our agreement with you.',
              'Handle complaints, ratings and support requests — performance of our agreement; our legitimate interest in service quality.',
              'Keep the Services secure and prevent fraud — our legitimate interest; legal obligation.',
              'Meet legal, tax and regulatory requirements, and respond to authorities — legal obligation.',
              'Send offers and promotions — your consent only; you can withdraw it at any time.',
            ],
          },
        ],
      },
      {
        title: '4. Who We Share It With',
        body: 'We do not sell personal data. We share it only as needed:',
        subsections: [
          {
            title: '',
            body: '',
            items: [
              'Your chauffeur: your name, mobile number, pickup and drop-off details for the assigned trip.',
              'Service providers acting for us: cloud hosting (Google Cloud, data centre in Dammam, Saudi Arabia); app sign-in and notifications (Google Firebase); payments (Paymob); SMS and verification codes (Taqnyat); email (Google Workspace); maps and addresses (Google Maps). They may use the data only to provide their service to us.',
              'Corporate account administrators: for trips booked under a corporate account.',
              'Authorities: when the law or a competent authority requires it.',
            ],
          },
        ],
      },
      {
        title: '5. Where Your Data Is Stored',
        body: 'Our main systems and databases are hosted in Saudi Arabia. Some service providers above (for example sign-in, notifications and maps) may process limited data outside the Kingdom. Any such transfer is made only as permitted by the PDPL and the Regulation on Personal Data Transfer outside the Kingdom, and is limited to the minimum data needed.',
        subsections: [],
      },
      {
        title: '6. How Long We Keep It',
        body: '',
        subsections: [
          {
            title: '',
            body: '',
            items: [
              'Account details: while your account is active, and deleted or anonymised after you delete your account, except records we must keep by law.',
              'Bookings, payments and invoices: for the period required by Saudi tax and commercial record-keeping laws.',
              'Complaints and support messages: for as long as needed to resolve them, and as required by law.',
              'Location data from trips: only as long as needed for the trip and any related complaint.',
            ],
            footer: 'When data is no longer needed, we delete or anonymise it securely.',
          },
        ],
      },
      {
        title: '7. Your Rights',
        body: 'Under the PDPL you have the right to:',
        subsections: [
          {
            title: '',
            body: '',
            items: [
              'be informed about how your data is processed',
              'access your data and obtain a copy of it',
              'ask us to correct incomplete or inaccurate data',
              'ask us to delete data we no longer need, subject to legal requirements',
              'withdraw your consent where we rely on it',
            ],
            footer: 'To use these rights, email booking@whitelineglobal.com. We may verify your identity first, and will reply within the period set by the law. You can delete your account at any time from the app. If you are not satisfied with our reply, you can complain to the Saudi Data & AI Authority (SDAIA).',
          },
        ],
      },
      {
        title: '8. Cookies on Our Website',
        body: 'The website uses cookies in three groups, which you can choose in the cookie settings:',
        subsections: [
          {
            title: '',
            body: '',
            items: [
              'Essential: needed for the website to work; always on.',
              'Analytics: help us understand how the website is used; only with your consent.',
              'Functional: remember your choices, such as language; only with your consent.',
            ],
            footer: 'You can change your choice at any time from the cookie settings or your browser.',
          },
        ],
      },
      {
        title: '9. Security',
        body: 'We protect personal data with access controls, encryption in transit and limits on who can see it. If a breach affects your data and puts you at risk, we will inform you and the authorities as required by law.',
        subsections: [],
      },
      {
        title: '10. Children',
        body: 'The Services are not intended for anyone under 18, and we do not knowingly create accounts for them. A minor may travel only on a booking made by a responsible adult.',
        subsections: [],
      },
      {
        title: '11. Changes to This Policy',
        body: 'We may update this Privacy Policy. We will publish the new version on our website and app with a new effective date, and notify you of important changes.',
        subsections: [],
      },
      {
        title: '12. Contact Us',
        body: '',
        subsections: [
          {
            title: '',
            body: '',
            items: ['White Line — RHGA7630, King Abdulaziz Road, Al Muruj, Riyadh 12282, Saudi Arabia', 'Email: booking@whitelineglobal.com', 'Phone: +966 55 643 1546'],
          },
        ],
      },
    ],
  },

  termsPage: {
    hero: {
      h1a: 'Terms',
      h1b: '& Conditions',
      sub: 'These Terms & Conditions govern your use of the White Line website, the White Line Passenger App, the White Line B2B Client Portal and the chauffeur services booked through them. By creating an account or making a booking, you agree to these Terms.',
    },
    effectiveDate: 'Last updated: December 2026',
    copyright: 'White Line Set Establishment. All rights reserved.',
    intro: 'These Terms & Conditions ("Terms") govern your use of the White Line website (whitelineglobal.com), the White Line Passenger App, the White Line B2B Client Portal and the chauffeur services booked through them (together, the "Services"). The Services are provided by White Line Set Establishment, Commercial Registration No. 7021315119, VAT No. 310835213800003, RHGA7630, King Abdulaziz Road, Al Muruj, Riyadh 12282, Kingdom of Saudi Arabia ("White Line", "we", "us"). By creating an account or making a booking, you agree to these Terms.',
    sections: [
      {
        title: '1. Eligibility and Accounts',
        body: '',
        subsections: [
          {
            title: '',
            body: '',
            items: [
              'You must be at least 18 years old to create an account or make a booking. A minor may travel only on a booking made by a parent, guardian or responsible adult.',
              'You must give accurate details (name, mobile number, email) and keep them up to date. You are responsible for all activity on your account and for keeping your login secure.',
              'You can delete your account at any time from the app. Records we must keep by law (such as invoices) are kept as described in the Privacy Policy.',
              'We may suspend or close an account that breaks these Terms, misuses the Services or provides false information.',
            ],
          },
        ],
      },
      {
        title: '2. Our Services',
        body: 'White Line provides pre-booked chauffeur services in Saudi Arabia:',
        subsections: [
          {
            title: '',
            body: '',
            items: [
              'Airport Transfer — pickup from or drop-off at an airport. A valid flight number is required for arrivals.',
              'City Trip — point-to-point travel within a city.',
              'City to City — travel between cities, starting from Riyadh.',
              'Hourly Chauffeur — a chauffeur and vehicle by the hour, minimum 2 hours.',
              'Day Service — a dedicated chauffeur and vehicle for Half Day (4 hours) or Full Day (8 hours).',
            ],
            footer: 'Available cities, airports and service types are shown in the app and on the website at the time of booking, and may change.',
          },
        ],
      },
      {
        title: '3. Bookings',
        body: '',
        subsections: [
          {
            title: '',
            body: '',
            items: [
              'All bookings are made in advance for a set date and time. The pickup time must be at least 2 hours after the time of booking.',
              'You choose a vehicle class and vehicle. Vehicle images are examples; we may provide a vehicle of the same class and similar quality.',
              'Passenger and luggage limits are shown for each vehicle and must be followed for safety. A chauffeur may refuse to start a trip if they are exceeded.',
              'A booking is confirmed once payment is successful and it appears as confirmed in the app, followed by a confirmation by email or notification. You can follow its status in Booking History.',
            ],
          },
          {
            title: 'Booking for someone else',
            body: 'You may book for a guest. You must give the guest\'s correct name and mobile number, have their agreement to share them with us, and make sure the guest follows these Terms. You remain responsible for the booking and payment.',
            items: [],
          },
          {
            title: '',
            body: '',
            items: ['Changes to a confirmed booking must be requested through customer support and depend on availability. Any price change will be shown to you before it is applied.'],
          },
        ],
      },
      {
        title: '4. Prices and Payment',
        body: '',
        subsections: [
          {
            title: '',
            body: '',
            items: [
              'The price shown before you pay is the total price for the trip, including 15% VAT. It covers the route, the included waiting time and tolls and parking, as listed under "What\'s Included" for your booking.',
              'Extra waiting time, extra stops or changes to the route requested during the trip may be charged at our published rates. We will tell you before applying them.',
              'B2C bookings are paid in full at the time of booking by card (Visa, Mastercard, mada or Apple Pay) through our licensed payment provider. White Line does not store your full card details.',
              'A tax invoice for each paid booking is available in the app.',
            ],
          },
        ],
      },
      {
        title: '5. Cancellation and Refunds',
        body: 'You can cancel a booking in the app before the cancellation cutoff shown in the app. Cancellations after that point must be requested through customer support.',
        subsections: [
          {
            title: '',
            body: 'Refunds depend on how long before the pickup time you cancel:',
            items: (_cutoff: number) => [
              'More than 4 hours before pickup — 100% of the fare.',
              '2 to 4 hours before pickup — 50% of the fare.',
              'Less than 2 hours before pickup — no refund.',
              'No-show, or after the trip has started — no refund; the full fare is charged.',
            ],
          },
          {
            title: '',
            body: '',
            items: [
              'If White Line cancels a confirmed booking (for example for operational, safety or force majeure reasons), we will tell you as soon as possible and offer a full refund or a new booking at no extra cost.',
              'Refunds are made to the original payment method within 7 business days of approval. Your bank may take longer to show the amount.',
            ],
          },
        ],
      },
      {
        title: '6. Corporate (B2B) Clients',
        body: '',
        subsections: [
          {
            title: '',
            body: '',
            items: [
              'Companies can apply for a corporate account through the B2B Client Portal. White Line may approve or reject an application.',
              'Corporate services are provided under a signed contract. Where that contract differs from these Terms, the contract applies.',
              'Corporate clients submit service requests in the portal. A request is binding only once White Line approves it.',
              'Invoices are issued in the portal and are payable by card in the portal or by bank transfer to the account shown there, by the due date on the invoice.',
              'The company is responsible for its portal users and for the accuracy of passenger details it provides.',
            ],
          },
        ],
      },
      {
        title: '7. Your Responsibilities',
        body: 'You and everyone travelling on your booking must:',
        subsections: [
          {
            title: '',
            body: '',
            items: [
              'be ready at the pickup point at the booked time',
              'treat chauffeurs and staff with respect',
              'wear seat belts and follow the chauffeur\'s safety instructions',
              'not smoke, vape, or bring alcohol or illegal substances into the vehicle',
              'not carry prohibited or dangerous items',
              'follow the laws of Saudi Arabia during the trip',
            ],
            footer: 'You are responsible for damage to the vehicle caused by you or your passengers, beyond normal use, including cleaning costs. A chauffeur may end a trip, without refund, if a passenger\'s behaviour puts safety at risk.',
          },
        ],
      },
      {
        title: '8. Lost Items',
        body: 'Please check the vehicle before leaving. Report lost items to customer support as soon as possible; we will try to find and return them but are not responsible for items left in the vehicle.',
        subsections: [],
      },
      {
        title: '9. Ratings and Complaints',
        body: 'After a trip you can rate your chauffeur in the app. You can raise a complaint about a booking in the app, the B2B Portal or through customer support. We review every complaint and aim to reply as soon as possible.',
        subsections: [],
      },
      {
        title: '10. Liability',
        body: '',
        subsections: [
          {
            title: '',
            body: '',
            items: [
              'We will provide the Services with reasonable care and skill.',
              'We are not responsible for delays or cancellations caused by events outside our reasonable control, such as traffic, road closures, weather, flight delays or government restrictions.',
              'We are not liable for indirect losses, such as missed flights, meetings or business opportunities, unless the law requires otherwise.',
              'Our total liability for any claim about a booking is limited to the amount paid for that booking, except where the law does not allow such a limit.',
            ],
          },
        ],
      },
      {
        title: '11. Website, App and Content',
        body: 'The White Line name, logo, website, apps and their content belong to White Line. You may use them only to book and manage our Services. You must not copy, misuse or try to interfere with them.',
        subsections: [],
      },
      {
        title: '12. Privacy',
        body: 'We process your personal data as described in our Privacy Policy, which forms part of these Terms.',
        subsections: [],
      },
      {
        title: '13. Changes to These Terms',
        body: 'We may update these Terms. We will publish the new version on our website and app with a new effective date, and notify you of important changes. Bookings already confirmed follow the Terms in force when they were made.',
        subsections: [],
      },
      {
        title: '14. Governing Law',
        body: 'These Terms are governed by the laws of the Kingdom of Saudi Arabia. Any dispute will first be discussed with us in good faith; if not resolved, it will be referred to the competent courts in Riyadh.',
        subsections: [],
      },
      {
        title: '15. Contact Us',
        body: '',
        subsections: [
          {
            title: '',
            body: '',
            items: [
              'White Line — RHGA7630, King Abdulaziz Road, Al Muruj, Riyadh 12282, Saudi Arabia',
              'Email: booking@whitelineglobal.com',
              'Phone: +966 55 643 1546',
              'Customer support: Saturday to Thursday, 9:30 AM – 5:30 PM',
            ],
          },
        ],
      },
    ],
  },

  cancellationPolicy: {
    title: 'Cancellation Policy',
    intro: 'Cancellation is allowed at any time. Refund and charges will be applied according to our cancellation policy.',
    tiers: (_cutoff: number) => [
      { heading: 'More than 4 hours before pickup', sub: 'Eligible for a 100% full refund.' },
      { heading: '2 to 4 hours before pickup', sub: 'Eligible for a 50% partial refund.' },
      { heading: 'Less than 2 hours before pickup', sub: 'Non-refundable notice period.' },
      { heading: 'No-show or cancellation after start', sub: 'Full fare will be charged to your account.' },
    ],
    gotIt: 'Got it',
  },

  cookieConsent: {
    banner: {
      title: 'Cookie Notice',
      text: 'This site uses third-party website tracking technologies to provide and continually improve our services, and to display advertisements according to your interests. I agree and may revoke or change my consent at any time with effect for the future.',
      moreInfo: 'More Information',
      acceptAll: 'Accept All',
    },
    modal: {
      title: 'Privacy Settings',
      desc: 'This tool helps you manage consent to third party technologies collecting and processing personal data.',
      privacyPolicy: 'Privacy Policy',
      legalNotice: 'Legal Notice',
      tabs: { categories: 'Categories', services: 'Services' },
      categories: [
        { name: 'Essential', desc: 'These technologies are required to activate the core functionality of our service.', required: true },
        { name: 'Analytics', desc: 'These technologies are used to analyze user behaviour (e.g., which pages you visit most often) to help us improve functionality and user experience. All data is aggregated and anonymous.', required: false },
        { name: 'Functional', desc: 'These technologies enable us to analyse usage behaviour in order to measure and improve performance.', required: false },
        { name: 'Marketing', desc: 'These technologies are used by advertising partners to serve ads relevant to your interests across various websites and apps.', required: false },
      ],
      services: [
        {
          name: 'White Line Analytics',
          category: 'Essential',
          desc: 'Core platform analytics powering the White Line service experience and quality monitoring.',
          company: 'White Line Transportation, Riyadh, Kingdom of Saudi Arabia',
          purposes: ['Providing Service', 'Fraud protection', 'Fraud detection', 'Ensure security, prevent fraud, and debug', 'Maintenance'],
        },
        {
          name: 'Google Tag Manager',
          category: 'Essential',
          desc: 'A tag management system that allows managing marketing and analytics tags without editing code.',
          company: 'Google LLC, 1600 Amphitheatre Parkway, Mountain View, CA 94043, United States of America',
          purposes: ['Providing Service', 'Analytics', 'Tag Management'],
        },
        {
          name: 'Google Analytics',
          category: 'Analytics',
          desc: 'A web analytics service that tracks and reports website traffic to improve user experience.',
          company: 'Google LLC, 1600 Amphitheatre Parkway, Mountain View, CA 94043, United States of America',
          purposes: ['Analytics', 'Performance Measurement', 'User Behaviour Analysis'],
        },
        {
          name: 'Meta Pixel',
          category: 'Marketing',
          desc: 'An advertising and measurement tool that helps measure the effectiveness of advertising campaigns.',
          company: 'Meta Platforms, Inc., 1 Meta Way, Menlo Park, CA 94025, United States of America',
          purposes: ['Marketing', 'Ad Targeting', 'Fraud detection', 'Campaign Measurement'],
        },
      ],
      serviceLabels: {
        descLabel: 'Description of Service',
        companyLabel: 'Processing Company',
        purposesLabel: 'Data Purposes',
        purposesNote: 'This list represents the purposes of the data collection and processing.',
      },
      saveSettings: 'Save Settings',
      acceptAll: 'Accept All',
      poweredBy: 'Powered by White Line Consent Management',
    },
  },

  bookingConfirmed: {
    eyebrow: 'BOOKING CONFIRMED',
    title: 'Your Booking Is',
    titleAccent: 'Confirmed!',
    subtitle: 'Your payment has been received and your ride request has been successfully submitted.',
    bookingReference: 'Booking Reference',
    statusPayment: 'Payment Received',
    statusBooking: 'Booking Request Received',
    statusChauffeur: 'Chauffeur Assignment',
    statusFinal: 'Final Confirmation',
    statusPending: 'Pending',
    noteBody: 'Our team will review your booking and send your final chauffeur confirmation to your email shortly.',
    emailMissing: 'Didn\'t receive the email?',
    emailSpamNote: 'Please check your spam or junk folder. If you still haven\'t received it, reach out to us on WhatsApp.',
    whatsapp: '+966 55 643 1546',
    backHome: 'Back to Home',
    appTitle: 'Get the App',
    appBody: 'The White Line app is now on Google Play. iOS is coming soon.',
    apple: { sub: 'Get it on', main: 'Coming Soon' },
    google: { sub: 'Get it on', main: 'Google Play' },
  },

  bookingFailed: {
    eyebrow: 'White Line',
    title: 'Payment Failed.',
    titleAccent: 'No charge was made.',
    subtitle: 'We were unable to process your payment. Your booking has not been confirmed.',
    body: 'Please try again or contact our support team if the issue persists.',
    tryAgain: 'Try Again',
    contactSupport: 'Contact Support',
  },
  loader: {
    label: 'LOADING YOUR EXPERIENCE',
  },

  socialsPage: {
    hero: {
      label: 'Contact & Socials',
      h1a: 'Stay Connected',
      h1b: 'With White Line.',
      sub: 'Whether you have a question, a special request, or simply want to stay updated — we\'re always here to assist you.',
    },
    channels: {
      label: 'Follow Our Journey',
      h1: 'Our Social Channels',
      sub: 'Stay connected for updates, offers and a closer look at our luxury experiences.',
      items: [
        { name: 'Twitter',   desc: 'Updates and news in real time',       url: 'https://x.com/whiteline_int' },
        { name: 'Facebook',  desc: 'News, offers and announcements',    url: 'https://www.facebook.com/profile.php?id=61593680866369' },
        { name: 'Instagram', desc: 'Behind the scenes, latest updates', url: 'https://www.instagram.com/whiteline_global' },
        { name: 'LinkedIn',  desc: 'Company news and partnerships',     url: 'https://www.linkedin.com/company/whitelineglobal' },
        { name: 'WhatsApp',  desc: 'Connect with us directly',          url: 'https://wa.me/966556431546' },
      ],
      gridLabel: 'More Than A Ride',
      gridH1: 'A Connected',
      gridH2: 'Experience.',
      gridSub1: 'Follow.',
      gridSub2: 'Explore.',
      gridSub3: 'Be Part Of',
      gridSub4: 'Our Journey.',
      gridInfo1: 'Updates',
      gridInfo2: 'Offers',
      gridInfo3: 'New Routes',
      gridInfo4: 'And More.',
    },
    map: {
      label: 'Our Location',
      h1: 'Visit Our Office',
      h1b: "Let's Plan Your Next Journey.",
      sub: "We're based in Riyadh, Saudi Arabia and welcome you to visit our office or get in touch online.",
      address1: 'White Line',
      address2: 'Secondary No 4240, Al Murooj District',
      address3: 'Riyadh 12282',
      address4: 'Saudi Arabia',
    },
    help: {
      label: 'Questions or Special Requests?',
      h1: "We're Here To Help.",
      sub: 'Have a special itinerary, corporate request or need assistance? Our team is just a message away.',
      btn: 'Send Us a Message',
    },
  },
}

// ─── Arabic translations (Riyadh / Saudi dialect in formal written form) ──────
const ar: typeof en = {
  nav: {
    links: [
      { label: 'الرئيسية',   to: '/' },
      { label: 'من نحن',         to: '/about' },
      { label: 'خدماتنا',       to: '/services' },
      { label: 'أسطولنا',       to: '/fleet' },
      { label: 'شركاء وايت لاين', to: 'https://b2b.whitelineglobal.com/login?redirect=%2F' },
      { label: 'تواصل معنا', to: '/contact' },
    ],
    download: 'تحميل الآن',
    signIn: 'تسجيل الدخول',
    signOut: 'تسجيل الخروج',
    appDialog: {
      badge: 'الآن على جوجل بلاي',
      h1: 'وايت لاين',
      h2: 'الآن على هاتفك.',
      sub: 'حمّل تطبيق وايت لاين للركاب من جوجل بلاي واحجز رحلات السائق الفاخرة بسهولة. نسخة iOS قريباً.',
      apple:  { sub: 'احصل عليه من', main: 'آب ستور' },
      google: { sub: 'احصل عليه من', main: 'جوجل بلاي' },
    },
  },

  hero: {
    line1: 'سفر راقٍ بهدف',
    line2: 'ودقة لا تُضاهى.',
    sub: 'وايت لاين تجمع بين خدمات السائق الفاخرة والتقنية الحديثة، لتقديم تجربة نقل استثنائية مبنية على الراحة والموثوقية والخصوصية والخدمة المتميزة.',
    slides: [
      {
        line1: 'سفر راقٍ بهدف',
        line2: 'ودقة لا تُضاهى.',
        sub: 'وايت لاين تجمع بين خدمات السائق الفاخرة والتقنية الحديثة، لتقديم تجربة نقل استثنائية مبنية على الراحة والموثوقية والخصوصية والخدمة المتميزة.',
      },
      {
        line1: 'أسطول مصمم',
        line2: 'للتميز والفخامة.',
        sub: 'من السيارات التنفيذية الأنيقة إلى سيارات الدفع الرباعي الفسيحة، تخضع كل مركبة في أسطولنا لصيانة دقيقة لتقديم الراحة والخصوصية والرقي في كل رحلة عبر أرجاء المملكة.',
      },
      {
        line1: 'سائقون تثق بهم',
        line2: 'في أي وقت.',
        sub: 'سائقون مدربون باحترافية، وتنسيق لحظي، ودعم متاح على مدار الساعة يضمنون أن تكون كل رحلة مع وايت لاين آمنة ودقيقة المواعيد وسلسة تماماً.',
      },
    ],
    services: [
      { title: 'نقل المطار',    desc: 'استقبال وتوصيل من وإلى المطار.' },
      { title: 'رحلة المدن',       desc: 'تنقل من نقطة لأخرى في مختلف أنحاء المملكة.' },
      { title: 'خدمة اليوم',      desc: 'حجز السيارة ليوم كامل.' },
      { title: 'سائق بالساعة',   desc: 'احتفظ بسائقك الخاص بالساعة.' },
      { title: 'من مدينة إلى مدينة', desc: 'سفر بين كبرى المدن السعودية.' },
    ],
    bookNow: 'احجز الآن',
    unavailableTitle: 'الخدمة غير متاحة',
    unavailableMessage: (name: string) => `خدمة ${name} غير متاحة حالياً في منطقتك. يرجى المراجعة لاحقاً.`,
    unavailableClose: 'حسناً',
    unavailableLabel: 'غير متاح',
  },

  experience: {
    label: 'تجربة وايت لاين',
    h1: 'أكثر من مجرد رحلة.',
    h2: 'طريقة أفضل للتنقل.',
    sub: 'تقدم وايت لاين خدمات نقل فاخرة للذين يقدّرون الراحة والموثوقية والخدمة المتميزة. من نقل المطار إلى رحلات الأعمال، كل رحلة مصممة لتجعل حياتك أكثر سلاسة.',
    stats: [
      { suffix: ' ألف+', label: 'رحلة مكتملة\nبنجاح' },
      { suffix: '+',      label: 'سائق\nمتميز' },
      { suffix: '%',      label: 'تقييم\nالالتزام بالمواعيد' },
      { suffix: '٢٤/٧',  label: 'دعم\nمتواصل' },
    ],
  },

  services: {
    label: 'خدماتنا',
    h1: 'وجهة واحدة أو أكثر.',
    h2: 'لدينا الرحلة المثالية.',
    sub: 'تقدم وايت لاين خدمات نقل فاخرة للذين يقدّرون الراحة والموثوقية والخدمة المتميزة. من نقل المطار إلى رحلات الأعمال، كل رحلة مصممة لتجعل حياتك أكثر سلاسة.',
    explore: 'استعرض الخدمة',
    cards: [
      { title: 'نقل المطار',    desc: 'نقل مطار احترافي مع تتبع الرحلات فورياً وتعديل المواعيد تلقائياً ومساعدة متخصصة في الأمتعة.' },
      { title: 'من مدينة إلى مدينة', desc: 'سفر فاخر بين الرياض وكبرى مدن المملكة — مكة والمدينة وغيرها — بكل راحة وخصوصية.' },
      { title: 'رحلة المدن',    desc: 'رحلة خاصة من نقطة إلى نقطة في مختلف أنحاء المملكة — استرخِ أو أنجز أعمالك دون انقطاع في رحلة مباشرة.' },
      { title: 'خدمة اليوم',   desc: 'نقل مخصص ليوم كامل للاجتماعات المتلاحقة واستضافة كبار الشخصيات والفعاليات متعددة المواقع.' },
      { title: 'سائق بالساعة', desc: 'سائق خاص مخصص بالكامل لك طوال اليوم، مع مرونة تامة للتنقل بين مواعيد متعددة وتغييرات فورية في الجدول.' },
    ],
  },

  whyChoose: {
    h1: 'لماذا تختار',
    brand: 'وايت لاين',
    sub: 'ارتقِ بتجربة سفرك مع وايت لاين، حيث يتجلى الفرق بين النقل العادي والخدمة الراقية في كل تفصيلة. نستبدل غموض وسائل النقل التقليدية بموثوقية لا تتنازل عنها.',
    readMore: 'اقرأ المزيد',
  },

  journey: {
    label: 'أكثر من مجرد نقل',
    h1: 'مصمم حول',
    h2: 'رحلتك.',
    sub: 'كل حجز يُدار بكل دقة واحترافية، لتصل منتعشاً ومرتاحاً وفي الوقت المحدد تماماً.',
    stats: [
      { num: 50,  suffix: ' ألف+', label: 'رحلة مكتملة' },
      { num: 500, suffix: '+',      label: 'سائق متميز' },
      { num: 99,  suffix: '%',      label: 'التزام بالمواعيد' },
    ],
  },

  fleet: {
    label: 'أسطول وايت لاين',
    h1: 'سافر بأقصى درجات',
    h2: 'الراحة والفخامة.',
    sub: 'مجموعة مختارة بعناية من السيارات الفاخرة والمركبات التنفيذية، مصممة لأقصى درجات الراحة والخصوصية والتنقل السلس في أرجاء المملكة.',
    cars: [
      { title: 'الدرجة الأولى', desc: 'مركبات Mercedes-Benz S-Class وBMW 7 Series، مختارة لأعلى درجات الراحة والخصوصية.' },
      { title: 'درجة الأعمال الممتازة', desc: 'مركبات Mercedes-Benz E-Class وBMW 5 Series، مثالية لتنقل الأعمال الراقي.' },
      { title: 'SUV', desc: 'خيارات Chevrolet Suburban وChevrolet Tahoe وGMC Yukon XL وGMC Yukon للتنقل الرحب.' },
      { title: 'سيدان الأعمال', desc: 'سيارات Lexus ES350 السيدان لرحلات المدينة والمطار التنفيذية السلسة.' },
      { title: 'سيدان اقتصادية', desc: 'سيارات Ford Taurus السيدان لتنقل مريح وفعال.' },
      { title: 'فان', desc: 'فانات Hyundai Staria المناسبة للمجموعات الأكبر والتنقلات المرنة.' },
    ],
  },

  testimonials: {
    label: 'تجربة وايت لاين',
    h1: 'ماذا يقول',
    h2: 'عملاؤنا',
    h3: '',
    sub: 'موثوق من قِبل القادة والشخصيات الرفيعة والمسافرين المتكررين في أرجاء المملكة العربية السعودية. اقرأ كيف يُشكّل التزامنا بالخصوصية والدقة كل رحلة.',
    reviews: [
      { name: 'رزا حسين',      role: 'مستشار',          text: 'خدمة استثنائية في كل تفصيلة. وصلت في الوقت المحدد وبكل راحة. أنصح بها بشدة لكل من يبحث عن السفر الراقي.' },
      { name: 'سلطان علي',     role: 'رجل أعمال',       text: 'تجربة فاخرة لا مثيل لها. السائق كان محترفاً للغاية والسيارة كانت في قمة النظافة والأناقة.' },
      { name: 'فرح خان',       role: 'مديرة عمليات',    text: 'وايت لاين غيّرت مفهومي للنقل الراقي. الدقة في المواعيد والاهتمام بالتفاصيل أمر يُشكر.' },
      { name: 'رزا حسين',      role: 'مدير تنفيذي',     text: 'خدمة احترافية من الدرجة الأولى. كل رحلة كانت تجربة مميزة تستحق التكرار.' },
      { name: 'خالد الراشد',   role: 'الرئيس التنفيذي', text: 'تميز لا يُضاهى في الخدمة. كل رحلة كانت سلسة تماماً — الاحترافية لا مثيل لها.' },
      { name: 'نور السيد',     role: 'ضيف VIP',          text: 'الخصوصية والالتزام بالمواعيد ما يميز وايت لاين. لن أستخدم خدمة نقل أخرى بعد الآن.' },
      { name: 'عبدالله حسن',   role: 'مدير أول',        text: 'موثوق ومريح ودائم في الوقت المحدد. تجربة راقية حقاً من الحجز حتى الوصول.' },
      { name: 'محمد طارق',     role: 'عميل مؤسسي',      text: 'أسطول رائع وسائقون متميزون. عملائي دائماً يُبدون إعجابهم. أنصح بها بشدة.' },
    ],
  },

  app: {
    h1a: 'سائقون',
    h1b: 'محترفون',
    h2: 'في متناول يدك',
    hMob1: 'سائقون',
    hMob2: 'محترفون',
    hMob3: 'في متناول يدك',
    sub: 'حمّل تطبيق وايت لاين للركاب لحجز سائقين محترفين في المدن المتاحة.',
    apple:  { sub: 'احصل عليه من', main: 'قريباً' },
    google: { sub: 'احصل عليه من', main: 'جوجل بلاي' },
  },

  about: {
    hero: {
      h1: 'إعادة تعريف السفر التنفيذي',
      h2: 'في المملكة',
      sub: 'أكثر من مجرد رحلة — نُهندس تجارب سفر سلسة. من نقل المطار الفردي إلى الوفود المؤسسية الكاملة، يضمن أسطولنا المنتقى وسائقونا المحترفون وصولك بكل راحة وخصوصية ودقة في أرجاء المملكة.',
      btn1: 'استكشف خدماتنا',
      btn2: 'احجز رحلتك',
    },
    whiteline: {
      h1: 'مُهندَس لمعايير',
      h2: 'الرقي والتميز',
      sub: 'في وايت لاين، الفخامة ليست مجرد مظهر — بل هي منهج عمل. نؤمن بأن السفر التنفيذي الحقيقي يستلزم التزاماً راسخاً بالدقة، حيث يُستبق كل تفصيلة قبل أن تخطو داخل المركبة. إطارنا التشغيلي مُبني من الصفر لخدمة القادة والشخصيات الرفيعة والأفراد البارزين.',
      stats: [
        { suffix: ' ألف+', label: 'رحلة مكتملة\nبنجاح' },
        { suffix: '+',      label: 'سائق\nمتميز' },
        { suffix: '%',      label: 'تقييم\nالالتزام بالمواعيد' },
        { suffix: '٢٤/٧',  label: 'دعم\nمتواصل' },
      ],
    },
    mastery: {
      label: 'الإتقان خلف المقود',
      h1: 'الدقة في',
      h2: 'كل تفصيلة',
      sub: 'في وايت لاين، الفخامة ليست مجرد مظهر — بل هي منهج عمل. نؤمن بأن السفر التنفيذي الحقيقي يستلزم التزاماً راسخاً بالدقة، حيث يُستبق كل تفصيلة.',
      cards: [
        { title: 'الإتقان خلف المقود', desc: 'يُختار كل سائق في شبكتنا بعناية ويتلقى تدريباً صارماً يتجاوز المعايير المعتادة — لضمان قيادة كل رحلة بخبرة ورقي.' },
        { title: 'الالتزام بالمواعيد معيارٌ ثابت', desc: 'نتعامل مع الوقت باعتباره أثمن الأصول. جدولة لا تقبل المساومة وتتبع لحظي وتعديلات استباقية تضمن دقة الوصول في كل مرة.' },
        { title: 'ملاذات من الفخامة الهادئة', desc: 'يمثل أسطولنا قمة الراحة في عالم السيارات. تخضع كل مركبة لفحوصات متعددة النقاط وتنظيف احترافي قبل كل مهمة.' },
      ],
    },
    advantage: {
      label: 'حلول مؤسسية مخصصة',
      h1: 'ميزة',
      h2: 'وايت لاين',
      sub: 'في عالم تتشابه فيه خدمات النقل، نعامل كل رحلة باعتبارها معياراً للتميز. بدمج أسطول نخبوي وسائقين مدربين تدريباً صارماً والتزام لا يتراجع بخصوصيتك ودقة مواعيدك.',
      cells: [
        { title: 'مصمم حول رحلتك.', desc: 'من التتبع اللحظي إلى أي وجهة مخصصة، كل تفصيلة مُهيَّأة وفق احتياجاتك.' },
        { title: 'خدمة احترافية.', desc: 'سائقون ذوو خبرة، مدربون على إيلاء الراحة والخصوصية الأولوية القصوى.' },
        { title: 'تقنية تعمل لصالحك.', desc: 'حجز مبسّط وإشعارات تلقائية ومدفوعات شفافة ودعم متجاوب.' },
      ],
    },
    goldStandard: {
      label: 'المعيار الذهبي',
      h1: 'لماذا يختار القادة',
      h2: 'وايت لاين',
      sub: 'خدمة مبنية على أساس راسخ من الفخامة والسلامة والخصوصية، مصممة لتلبية المعايير الصارمة لنخبة المملكة.',
      cards: [
        { title: 'محترفون من النخبة', desc: 'سائقون مدققون بصرامة ومدربون على آداب التعامل التنفيذي والسرية التامة.' },
        { title: 'مركبات في قمة الأناقة', desc: 'سيارات فاخرة مصانة بدقة، مُهندَسة لتوفير أقصى درجات الراحة والأمان.' },
        { title: 'خصوصية تامة', desc: 'أنظمة تشغيل آمنة تضمن السرية المطلقة للشخصيات الرفيعة والقادة.' },
      ],
    },
  },

  servicesPage: {
    hero: {
      h1a: 'كل رحلة',
      h1b: 'تستحق طريقة أفضل.',
      sub: 'من لحظة وصولك حتى لحظة وصولك إلى وجهتك، تُقدم وايت لاين خدمات نقل فاخرة بخصوصية ودقة وتجربة خدمة مصممة حول احتياجاتك.',
      btn1: 'استكشف خدماتنا',
      btn2: 'احجز رحلتك',
    },
    list: {
      label: 'خدماتنا',
      h1: 'وجهة واحدة أو أكثر.',
      h2: 'لدينا الرحلة المناسبة.',
      sub: 'تُقدم وايت لاين خدمات نقل فاخرة للذين يقدّرون الراحة والموثوقية والخدمة المتميزة. من نقل المطار إلى رحلات الأعمال، كل رحلة مصممة لتجعل حياتك أكثر سلاسة.',
      explore: 'استكشف الخدمة',
      items: [
        { label: 'نقل المطار',     h1a: 'نقل ',           h1b: 'سلس من المطار',   h1c: '',          h2a: 'وتتبع الرحلات',         h2b: '',                     body: 'ابدأ رحلتك الدولية أو اختتمها بتمام الطمأنينة عبر خدمة نقل المطار المتميزة لدينا. مع تتبع الرحلات لحظياً وتعديلات استباقية عند التأخير ومساعدة احترافية بالأمتعة، يضمن سائقونا انتقالاً سلساً بين الصالة ووجهتك النهائية.' },
        { label: 'من مدينة إلى مدينة', h1a: 'سفر ',       h1b: 'سلس بين المدن',   h1c: '',          h2a: 'بين كبرى المدن السعودية', h2b: '',                  body: 'قطع المسافة بين الرياض وكبرى مدن المملكة في راحة تامة. توفر لك خدمتنا بين المدن رحلة خاصة ومريحة على متن مركبة فاخرة — مثالية للتنقل بين الرياض ومكة أو المدينة وغيرها. استرخِ وأنجز أعمالك أو استعد لمواعيدك دون أي انقطاع.' },
        { label: 'رحلة المدن',     h1a: '',               h1b: 'رحلة مباشرة',    h1c: ' في مختلف أنحاء المملكة', h2a: 'من نقطة إلى نقطة',    h2b: '',                     body: 'تنقّل بسلاسة في راحة وهدوء تامَّين. توفر خدمة رحلة المدن لدينا بيئة خاصة سلسة إلى وجهة واحدة داخل مركبة فاخرة، تتيح لك الاسترخاء والتحضير لاجتماعك القادم أو إجراء أعمالك السرية في رحلة مباشرة.' },
        { label: 'خدمة يوم كامل', h1a: 'نقل احترافي',    h1b: '',                 h1c: '',          h2a: '',                      h2b: 'طوال اليوم',           body: 'احجز شريكاً متخصصاً في النقل لجدولك اليومي الكامل. مثالي للاجتماعات المؤسسية المتلاحقة واستضافة كبار الشخصيات والفعاليات متعددة المواقع، يضمن توافر المركبة باستمرار والتنسيق السلس والخصوصية التامة من أول تحرك صباحاً حتى آخر الليل.' },
        { label: 'سائق بالساعة',   h1a: 'سائق خاص',       h1b: '',                 h1c: '',          h2a: '',                      h2b: 'عند الطلب بالساعة',    body: 'استمتع بأقصى درجات المرونة مع سائق خاص تحت تصرفك طوال اليوم. مثالية للمواعيد المتغيرة وعدة محطات متتالية، توفر لك هذه الخدمة حرية التنقل بالوتيرة التي تناسبك بينما تظل مركبتك وسائقك في انتظارك.' },
      ],
    },
  },

  footer: {
    tagline: 'خدمات سائق راقية مبنية على الراحة والموثوقية والخصوصية.',
    columns: {
      company:   { title: 'الشركة',   links: ['من نحن', 'الشروط والأحكام', 'سياسة الخصوصية'] },
      services:  { title: 'الخدمات', links: ['من مدينة إلى مدينة', 'سائق بالساعة', 'رحلة المدن', 'خدمة اليوم', 'نقل المطار'] },
      resources: { title: 'أسطولنا', links: ['الدرجة الأولى', 'درجة الأعمال الممتازة', 'SUV', 'سيدان الأعمال', 'سيدان اقتصادية', 'فان'] },
      support:   { title: 'الدعم',   links: ['تواصل معنا', 'التواصل الاجتماعي'] },
    },
  },

  customerSupportPage: {
    hero: {
      h1a: 'نحن هنا',
      h1b: 'عندما تحتاجنا.',
      sub: 'مساعدة احترافية لجميع احتياجات دعم عملائك. متاح على مدار الساعة للتعامل مع كل تذكرة وتفاصيل الرحلة وأي تأخير غير متوقع.',
      btn: 'احصل على الدعم',
    },
    services: {
      label: 'قصص العملاء',
      h1: 'أكثر من مجرد رحلة.',
      h2a: 'تجربة ',
      h2b: 'أفضل.',
      sub: 'كل رحلة مختلفة. ما يبقى ثابتاً هو التجربة التي يحصل عليها ركابنا — سائقون محترفون وخدمة موثوقة ومركبات فاخرة وراحة البال بأن كل شيء في أيدٍ أمينة.',
      cards: [
        { title: 'دعم هاتفي ٢٤/٧',    desc: 'ناطقون أصليون مستعدون لإدارة حجم المكالمات العالي والمكالمات الطارئة وتتبع الرحلات على مدار الساعة.' },
        { title: 'المساعدة في الحجز', desc: 'استيعاب التغييرات على الحجوزات الجارية ومطابقة المستخدمين مع الخيارات بشكل مباشر وسلس.' },
        { title: 'دعم الإلغاء',        desc: 'معالجة سلسة لطلبات الإلغاء الواردة مع التواصل الفوري للحفاظ على تحديث السائقين.' },
        { title: 'مشاكل الرحلة',      desc: 'حل المواقف الطارئة على الطريق ومطابقة البدائل بسرعة للحفاظ على أداء المرسلين.' },
      ],
    },
    activeTrip: {
      label: 'دعم الرحلات الجارية',
      h1a: 'على الطريق؟',
      h1b: 'نحن معك.',
      sub: 'سواء في مطابقة فتحة متاحة أو البحث عن طرق بديلة أو التحدث مع السائقين النشطين، يبقى نظامنا متزامناً.',
      btn: 'تواصل مع الإرسال',
      cardTitle: 'إنشاء رحلة',
      cardMap: 'الخريطة الحية',
      fieldFrom: 'من',
      fieldTo: 'إلى',
      fieldPassengers: 'الركاب',
      checkRates: 'تحقق من الأسعار',
      bookSupport: 'احجز الدعم',
    },
  },

  testimonialsPage: {
    hero: {
      h1a: 'عملاؤنا',
      h1b: 'يقولون الأفضل.',
      sub: 'من استقبال المطار إلى رحلات المديرين التنفيذيين، تحظى وايت لاين بثقة الركاب والشركات ممن يتوقعون الأفضل في كل ميل.',
      btn: 'اقرأ آراء العملاء',
    },
    stories: {
      label: 'قصص العملاء',
      h1: 'أكثر من مجرد رحلة.',
      h2a: 'تجربة ',
      h2b: 'أفضل.',
      sub: 'كل رحلة مختلفة. ما يبقى ثابتاً هو التجربة التي يحصل عليها ركابنا — سائقون محترفون وخدمة موثوقة ومركبات فاخرة وراحة البال بأن كل شيء في أيدٍ أمينة.',
      quote: '"جعلت وايت لاين كل جزء من رحلتي يبدو سلساً. كان السائق دقيقاً في المواعيد ومتحفظاً واحترافياً بشكل لا يُصدق."',
      reviewerName: 'Riad Husseini',
      reviewerRole: 'رائد أعمال',
    },
    voices: {
      label: 'أصوات التميز',
      h1: 'موثوق من قِبل من يطلبون',
      h2: 'التميز المطلق',
      sub: 'اسمع مباشرةً من قادة الشركات والشخصيات الرفيعة والمسافرين المتميزين الذين يعتمدون على وايت لاين لرفع مستوى رحلاتهم وحماية خصوصيتهم وتقديم فخامة لا تُضاهى في كل ميل.',
    },
  },

  contactPage: {
    hero: {
      h1a: 'نحن هنا لجعل',
      h1b: 'رحلتك سلسة.',
      sub: 'سواء احتجت إلى مساعدة في الحجز، أو ترغب في ترتيب نقل مؤسسي، أو لديك أسئلة، فريقنا جاهز للمساعدة.',
    },
    info: {
      h1: 'دعنا نتحدث عن',
      h2: 'رحلتك القادمة.',
      body: 'فريقنا متاح للمساعدة في الحجوزات وخدمات الشوفير والحسابات المؤسسية وأسئلة الأسطول ودعم العملاء.',
      cards: [
        { title: 'اتصل بنا',    value: '+966 55 643 1546',     sub: 'للحجوزات والمساعدة الفورية' },
        { title: 'راسلنا',      value: 'booking@whitelineglobal.com', sub: 'نسعى للرد بأسرع وقت ممكن' },
        { title: 'الدعم متاح', value: 'السبت–الخميس، 9:30 صباحاً – 5:30 مساءً',       sub: 'للرحلات الجارية والاستفسارات العاجلة' },
      ],
    },
    form: {
      title: 'أرسل لنا رسالة',
      sub: 'أخبرنا بما تحتاجه وسيتواصل معك أحد أعضاء فريقنا.',
      firstName: 'الاسم الأول',  firstNamePh: 'الاسم الأول',
      lastName: 'اسم العائلة',   lastNamePh: 'اسم العائلة',
      email: 'البريد الإلكتروني', emailPh: 'your@email.com',
      phone: 'رقم الجوال',        phonePh: '+966 5X XXX XXXX',
      helpLabel: 'كيف يمكننا مساعدتك؟', helpPh: 'اختر خياراً',
      helpOptions: ['حجز رحلة', 'استفسار عن حساب مؤسسي', 'معلومات الأسطول', 'دعم العملاء', 'أخرى'],
      dateLabel: 'التاريخ المفضل',
      passengersLabel: 'الركاب',
      passenger: 'راكب', passengers: 'ركاب',
      messageLabel: 'رسالتك', messagePh: 'أخبرنا عن طلبك...',
      sendBtn: 'إرسال الرسالة',
      sentTitle: 'تم إرسال رسالتك!',
      sentBody: 'شكراً لتواصلك معنا. سيتواصل معك أحد أعضاء فريقنا عبر البريد الإلكتروني قريباً.',
      errFirstName: 'الاسم الأول مطلوب',
      errFirstNameShort: 'يجب أن يتكون الاسم الأول من حرفين على الأقل',
      errFirstNameInvalid: 'الاسم الأول يجب أن يحتوي على حروف فقط',
      errFirstNameLong: 'الاسم الأول يجب أن يكون أقل من ٥٠ حرفاً',
      errLastName: 'اسم العائلة مطلوب',
      errLastNameShort: 'يجب أن يتكون اسم العائلة من حرفين على الأقل',
      errLastNameInvalid: 'اسم العائلة يجب أن يحتوي على حروف فقط',
      errLastNameLong: 'اسم العائلة يجب أن يكون أقل من ٥٠ حرفاً',
      errEmail: 'البريد الإلكتروني مطلوب',
      errEmailInvalid: 'أدخل بريداً إلكترونياً صحيحاً',
      errEmailLong: 'البريد الإلكتروني يجب أن يكون أقل من ٢٥٤ حرفاً',
      errPhoneInvalid: 'أدخل رقم جوال صحيح',
      errHelpTopic: 'يرجى اختيار خيار',
      errMessage: 'الرسالة مطلوبة',
      errMessageShort: 'يجب أن تتكون الرسالة من ١٠ أحرف على الأقل',
      errMessageLong: 'الرسالة يجب أن تكون أقل من ٢٠٠٠ حرف',
      errDateRequired: 'التاريخ المفضل مطلوب',
      errDatePast: 'لا يمكن اختيار تاريخ في الماضي',
    },
  },

  b2bLogin: {
    portal: 'بوابة الشريك',
    tagline: 'دقة في الحركة',
    sub: 'مركز القيادة لأرقى عمليات لوجستيات الشوفير في العالم.',
    copyright: '© 2026 White Line',
    privacy: 'سياسة الخصوصية',
    terms: 'الشروط والأحكام',
    loginTab: 'تسجيل الدخول',
    signupTab: 'إنشاء حساب',
    email: 'البريد الإلكتروني',
    emailPlaceholder: 'أدخل بريدك الإلكتروني',
    password: 'كلمة المرور',
    passwordPlaceholder: 'أدخل كلمة المرور',
    forgotPassword: 'نسيت كلمة المرور؟',
    rememberMe: 'تذكرني',
    loginBtn: 'الدخول إلى لوحة التحكم',
  },

  fleetPage: {
    hero: {
      h1a: '',
      h1b: 'مركبة',
      h1c: ' لكل',
      h2: 'مناسبة',
      sub: 'من السيارات التنفيذية الأنيقة إلى سيارات الدفع الرباعي الفسيحة والفانات الفاخرة — كل مركبة في أسطولنا تخضع لصيانة دقيقة وتُختار لتقديم أقصى درجات الراحة والخصوصية والرقي في كل مناسبة.',
      btn: 'استعرض أسطولنا',
    },
    cars: {
      label: 'أسطول وايت لاين',
      h1: 'أسطول نخبوي مصمم لأقصى',
      h2a: 'درجات ',
      h2b: 'الراحة والتميز',
      sub: 'مجموعتنا المُصانة بعناية من المركبات الفاخرة تمثل قمة الرفاهية في عالم السيارات. كل طراز في أسطولنا يخضع لفحوصات دقيقة متعددة النقاط وتجهيز احترافي.',
      title: 'أسطولنا',
      headerDesc: 'اختر من أسطولنا المتميز لتجربة سفر مريحة وموثوقة.',
      luggages: 'حقيبة',
      persons: 'راكب',
      fetchError: 'تعذّر تحميل معلومات الأسطول. يرجى المحاولة مرة أخرى لاحقاً.',
      fetchEmpty: 'لا تتوفر مركبات في الوقت الحالي.',
      filters: ['الكل', 'الدرجة الأولى', 'درجة الأعمال الممتازة', 'SUV', 'سيدان الأعمال', 'سيدان اقتصادية', 'فان'],
      descs: [
        'قمة الفخامة الأوتوماتيكية — حضور طاغٍ وصمت رفيع وراحة استثنائية لا تُضاهى.',
        'هندسة تنفيذية جريئة مع مقصورة هادئة مصممة للسائق ولأقصى درجات الرقي.',
        'أداء أعمال متميز يجمع بين الديناميكية الحادة والداخلية الفاخرة الهادئة.',
        'سيارة دفع رباعي فاخرة بمقاعد ثلاثية الصفوف وحضور طاغٍ على الطريق.',
        'سيارة دفع رباعي الأيقونية تجمع بين الأداء القوي والراحة الفسيحة الفاخرة في كل رحلة.',
        'سيارة دفع رباعي موسعة للفخامة القصوى في مساحة الركاب والقدرة على الطريق السريع.',
        'سيارة دفع رباعي بحضور قوي وداخلية مريحة وأنيقة الطابع.',
        'سيدان تنفيذية سلسة وراقية بركوب هادئ ومقصورة فاخرة متطورة.',
        'سيدان كبيرة موثوقة ومريحة — مثالية للتنقل اليومي المهني والفعّال.',
        'فان فاخر فسيح متعدد الاستخدامات مصمم للمجموعات الكبيرة بأقصى راحة وعملية.',
        'فان فاخر واسع مصمم لرحلات المجموعات بمقصورة راقية ومساحة كبيرة للأمتعة وركوب سلس ومريح.',
      ],
      categoryMeta: [
        { title: 'الدرجة الأولى', desc: 'مركباتنا الأكثر فخامة لتجربة سفر استثنائية.' },
        { title: 'درجة الأعمال الممتازة', desc: 'راحة فائقة لرحلات الأعمال والتنفيذيين.' },
        { title: 'SUV', desc: 'فسيحة وقوية لرحلات الأعمال والعائلات.' },
        { title: 'سيدان الأعمال', desc: 'مثالية للسفر المهني والمؤسسي.' },
        { title: 'سيدان اقتصادية', desc: 'مريحة وموثوقة للاستخدام اليومي.' },
        { title: 'فان', desc: 'مثالية للمجموعات مع أقصى قدر من الراحة.' },
      ],
    },
  },

  airportTransferPage: {
    hero: {
      h1a: 'نقل',
      h1b: 'سلس من المطار',
      sub: 'من لحظة هبوط طائرتك حتى وجهتك النهائية — تضمن وايت لاين تجربة مطار خالية من التوتر تماماً مع سائقين محترفين وتتبع لحظي للرحلات.',
      btn1: 'احجز نقلاً',
      btn2: 'استكشف خدماتنا',
    },
    overview: {
      label: 'نظرة عامة على الخدمة',
      h1a: 'الارتقاء بتجربة',
      h1b: 'نقل المطار',
      h2: 'عبر دقة لوجستية لا مثيل لها',
      body: 'لا ينبغي أن يكون بدء رحلة دولية أو إنهاؤها مصدراً للتوتر. صُممت خدمة مطارنا بعناية لإزالة كل غموض من تجربة السفر الجوي، وتوفير انتقال سلس بين الصالة ووجهتك النهائية. من خلال المراقبة اللحظية للرحلات والتعديلات الاستباقية عند التأخير وبروتوكولات الاستقبال الشخصية داخل الصالة، نضمن أن يكون وصولك أو مغادرتك مصحوباً بالدقة المطلقة والأناقة العفوية.',
    },
    steps: {
      label: 'دقة لوجستية',
      h1a: 'رحلة سلسة',
      h1b: 'من أربع خطوات',
      h2: 'مصممة لراحة البال',
      sub: 'كل رحلة مختلفة. ما يبقى ثابتاً هو التجربة التي يحصل عليها ركابنا — سائقون محترفون وخدمة موثوقة ومركبات فاخرة وراحة البال بأن كل شيء في أيدٍ أمينة.',
      items: [
        { num: '٠١', title: 'حجز سلس', desc: 'احجز مركبتك بسهولة عبر منصتنا الذكية أو تطبيقنا الرقمي بمجرد إدخال رقم رحلتك وجدولك الزمني وتفاصيل الوجهة لتأكيد حجزك فوراً.' },
        { num: '٠٢', title: 'متابعة استباقية', desc: 'يتابع نظام الإرسال لدينا حالة رحلتك مباشرة، ويضبط تلقائياً وقت وصول سائقك ليستوعب الهبوط المبكر أو التأخيرات غير المتوقعة دون أي إزعاج.' },
        { num: '٠٣', title: 'استقبال في الصالة', desc: 'انزل من الطائرة لتجد سائقاً محترفاً ومدرباً يستقبلك داخل صالة الوصول حاملاً لافتة باسمك ومستعداً لمساعدتك بأمتعتك.' },
        { num: '٠٤', title: 'رحلة هادئة', desc: 'استرخِ أو تابع عملك في مقصورة فاخرة خاصة ومُكيَّفة بينما يسلك سائقك المسار الأمثل مباشرةً إلى فندقك أو مكتبك أو مقر إقامتك.' },
      ],
    },
    features: {
      label: 'الميزات الرئيسية',
      h1a: 'سائقك ',
      h1b: 'الخاص',
      h1c: '،',
      h2: 'في متناول يدك.',
      sub: 'يعمل تطبيق وايت لاين كمرافق شخصي داخل المطار. حالة السائق اللحظية وملاحظات تنسيق الصالة والفواتير الفورية — كلها نشطة دائماً.',
      items: [
        { title: 'فترات انتظار مريحة', desc: 'استمتع بوقت انتظار مجاني بعد الهبوط حتى لا تشعر بضغط الوقت عند المرور بالجمارك وانتزاع الأمتعة.' },
        { title: 'متابعة الرحلة مباشرة', desc: 'يتيح التتبع المستمر لفريقنا ضبط وقت الاستقبال تلقائياً حال الهبوط المبكر أو تأخر الرحلة.' },
        { title: 'استقبال احترافي وترحيب', desc: 'يستقبلك سائقك المحترف داخل صالة الوصول بلافتة واضحة ويقدم المساعدة الكاملة بالأمتعة.' },
        { title: 'مركبات فاخرة مخصصة', desc: 'اختر من سيارات السيدان الراقية أو SUV الفسيحة المناسبة للمسافرين المنفردين أو الوفود المؤسسية الكبيرة.' },
      ],
    },
    faq: {
      label: 'إجابات على الأسئلة الشائعة',
      h1: 'أسئلة قبل',
      h2: 'الحجز؟',
      sub: 'نعمل بشفافية تامة. إن لم تجد سؤالك هنا، تواصل مع فريق الدعم المتاح على مدار الساعة.',
      items: [
        {
          q: 'كيف أتابع وصول سائقي؟',
          a: 'عبر تطبيق وايت لاين، تحصل على تتبع GPS مباشر لسائقك منذ لحظة إرساله. ستتلقى أيضاً إشعارات استباقية مع تقديرات وصول دقيقة وفورية.',
        },
        {
          q: 'هل يمكنني تغيير وجهة الإنزال أثناء الرحلة؟',
          a: 'نعم. فقط أخبر سائقك أو تواصل مع فريق الدعم خلال الرحلة. يتم استيعاب التغييرات بسلاسة — وأي تعديل على الأجرة يُبلَّغ به بشفافية قبل التطبيق.',
        },
        {
          q: 'ماذا لو تأخرت رحلتي كثيراً؟',
          a: 'نظامنا يتابع رحلتك لحظياً. يُعدَّل وقت وصول سائقك تلقائياً ليتوافق مع موعد هبوطك الجديد دون أي رسوم إضافية — ودون الحاجة لأي اتصال من طرفك.',
        },
        {
          q: 'كيف تُحتسب رسوم العبور ومواقف السيارات؟',
          a: 'جميع رسوم العبور ومواقف المطار مشمولة في السعر المعروض مسبقاً. لا توجد رسوم مفاجئة عند الوصول — ما تراه عند الحجز هو ما تدفعه فعلاً.',
        },
      ],
    },
  },

  hourlyBookingPage: {
    hero: {
      h1a: 'سائق خاص مرن بالساعة',
      h1b: 'خدمة مصممة لك',
      sub: 'تنقّل عبر جدولك المزدحم بحرية واتزان تامّين. تضع خدمة السائق بالساعة الفاخرة لدينا مركبة خاصة وسائقاً محترفاً تحت تصرفك بالكامل، لتضمن تنقلاً سلساً دون انتظار وخصوصية كاملة في كل ميل من رحلتك.',
      btn1: 'احجز بالساعة',
      btn2: 'استكشف الخدمة',
    },
    overview: {
      label: 'نظرة عامة على الخدمة',
      h1a: 'الارتقاء بالتنقل عند الطلب',
      h1b: '',
      h2: 'بمرونة لا مثيل لها',
      body: 'لا ينبغي أن تقيّد خطط النقل الجامدة تنقلك خلال جدول حافل. صُممت خدمة السائق بالساعة لدينا بعناية لتمنحك مرونة مطلقة، مع إبقاء مركبة فاخرة خاصة وسائق محترف تحت تصرفك بالكامل. سواء كنت تدير اجتماعات عمل متتالية أو زيارات خاصة للمواقع أو برنامجاً متغيراً داخل المدينة، فإننا نوفر بيئة سلسة ومتواصلة تحمي وقتك بعناية وتضمن إدارة كل مسار باحترافية فائقة.',
    },
    steps: {
      label: 'دقة لوجستية',
      h1a: 'رحلة سلسة',
      h1b: 'من أربع خطوات',
      h2: 'مصممة لراحة البال',
      sub: 'كل رحلة مختلفة. ما يبقى ثابتاً هو التجربة التي يحصل عليها ركابنا — سائقون محترفون وخدمة موثوقة ومركبات فاخرة وراحة البال بأن كل شيء في أيدٍ أمينة.',
      items: [
        { num: '٠١', title: 'حجز سلس', desc: 'احجز مركبتك بسهولة عبر منصتنا الذكية أو تطبيقنا الرقمي بمجرد إدخال رقم رحلتك وجدولك الزمني وتفاصيل الوجهة لتأكيد حجزك فوراً.' },
        { num: '٠٢', title: 'متابعة استباقية', desc: 'يتابع نظام الإرسال لدينا حالة رحلتك مباشرة، ويضبط تلقائياً وقت وصول سائقك ليستوعب الهبوط المبكر أو التأخيرات غير المتوقعة دون أي إزعاج.' },
        { num: '٠٣', title: 'استقبال في الصالة', desc: 'انزل من الطائرة لتجد سائقاً محترفاً ومدرباً يستقبلك داخل صالة الوصول حاملاً لافتة باسمك ومستعداً لمساعدتك بأمتعتك.' },
        { num: '٠٤', title: 'رحلة هادئة', desc: 'استرخِ أو تابع عملك في مقصورة فاخرة خاصة ومُكيَّفة بينما يسلك سائقك المسار الأمثل مباشرةً إلى فندقك أو مكتبك أو مقر إقامتك.' },
      ],
    },
    features: {
      label: 'الميزات الرئيسية',
      h1a: 'سائقك ',
      h1b: 'الخاص',
      h1c: '،',
      h2: 'في متناول يدك.',
      sub: 'يعمل تطبيق وايت لاين كمرافق شخصي لك. حالة السائق اللحظية وملاحظات التنسيق والفواتير الفورية — كلها نشطة دائماً.',
      items: [
        { title: 'فترات وصول مريحة', desc: 'استمتع بوقت انتظار مجاني حتى لا تشعر بالعجلة عند بدء رحلتك أو الانتقال بين محطات يومك.' },
        { title: 'مرونة عند الطلب', desc: 'تمتع بحرية كاملة لتحديث برنامجك وإضافة محطات مفاجئة أو تعديل وجهتك.' },
        { title: 'حضور مخصص', desc: 'غادر اجتماعاتك أو مواعيدك لتجد سائقك المحترف ومركبتك النظيفة في انتظارك.' },
        { title: 'ختام سلس', desc: 'اختتم يومك المثمر برحلة هادئة إلى مقر إقامتك أو فندقك، مدعومة بخدمة متقنة.' },
      ],
    },
    faq: {
      label: 'إجابات على الأسئلة الشائعة',
      h1: 'أسئلة قبل',
      h2: 'الحجز؟',
      sub: 'نعمل بشفافية تامة. إن لم تجد سؤالك هنا، تواصل مع فريق الدعم المتاح على مدار الساعة.',
      items: [
        {
          q: 'كيف أتابع وصول سائقي؟',
          a: 'عبر تطبيق وايت لاين، تحصل على تتبع GPS مباشر لسائقك منذ لحظة إرساله. ستتلقى أيضاً إشعارات استباقية مع تقديرات وصول دقيقة وفورية.',
        },
        {
          q: 'هل يمكنني تغيير وجهة الإنزال أثناء الرحلة؟',
          a: 'نعم. فقط أخبر سائقك أو تواصل مع فريق الدعم خلال الرحلة. يتم استيعاب التغييرات بسلاسة — وأي تعديل على الأجرة يُبلَّغ به بشفافية قبل التطبيق.',
        },
        {
          q: 'ماذا لو تأخرت رحلتي كثيراً؟',
          a: 'نظامنا يتابع رحلتك لحظياً. يُعدَّل وقت وصول سائقك تلقائياً ليتوافق مع موعد هبوطك الجديد دون أي رسوم إضافية — ودون الحاجة لأي اتصال من طرفك.',
        },
        {
          q: 'كيف تُحتسب رسوم العبور ومواقف السيارات؟',
          a: 'جميع رسوم العبور ومواقف المطار مشمولة في السعر المعروض مسبقاً. لا توجد رسوم مفاجئة عند الوصول — ما تراه عند الحجز هو ما تدفعه فعلاً.',
        },
      ],
    },
  },

  cityToCityPage: {
    hero: {
      h1a: 'رحلات سلسة لمسافات طويلة',
      h1b: 'رحلة المدن',
      sub: 'اختصر المسافة بين المدن الكبرى بعيداً عن تعقيدات السفر التقليدي. توفر خدمتنا الفاخرة بين المدن بيئة راقية وخاصة داخل مركبة فخمة، لتتمكن من الاسترخاء أو الاستعداد لمواعيدك القادمة أو إدارة أعمالك السرية دون انقطاع طوال الرحلة.',
      btn1: 'احجز من مدينة إلى مدينة',
      btn2: 'استكشف الخدمة',
    },
    overview: {
      label: 'نظرة عامة على الخدمة',
      h1a: 'الارتقاء',
      h1b: 'بالسفر بين المدن',
      h2: 'عبر تنقل سلس',
      body: 'ينبغي أن يكون السفر بين المدن امتداداً لمساحة عملك المنتجة أو ملاذاً هادئاً، لا رحلة مرهقة عليك تحملها. صُممت خدمة النقل بين المدن لدينا بعناية للتخلص من إرهاق القيادة لمسافات طويلة وطوابير أمن المطارات وازدحام محطات النقل. ومن خلال توفير مركبة راقية وسائق خبير بالمسافات الطويلة ومقصورة خاصة وهادئة بالكامل، نحوّل رحلاتك الإقليمية إلى تجربة مريحة وسلسة من نقطة الانطلاق حتى وجهتك النهائية.',
    },
    steps: {
      label: 'دقة لوجستية',
      h1a: 'رحلة سلسة',
      h1b: 'من أربع خطوات',
      h2: 'مصممة لراحة البال',
      sub: 'كل رحلة مختلفة. ما يبقى ثابتاً هو التجربة التي يحصل عليها ركابنا — سائقون محترفون وخدمة موثوقة ومركبات فاخرة وراحة البال بأن كل شيء في أيدٍ أمينة.',
      items: [
        { num: '٠١', title: 'حجز سلس', desc: 'احجز مركبتك بسهولة عبر منصتنا الذكية أو تطبيقنا الرقمي بمجرد إدخال رقم رحلتك وجدولك الزمني وتفاصيل الوجهة لتأكيد حجزك فوراً.' },
        { num: '٠٢', title: 'متابعة استباقية', desc: 'يتابع نظام الإرسال لدينا حالة رحلتك مباشرة، ويضبط تلقائياً وقت وصول سائقك ليستوعب الهبوط المبكر أو التأخيرات غير المتوقعة دون أي إزعاج.' },
        { num: '٠٣', title: 'استقبال في الصالة', desc: 'انزل من الطائرة لتجد سائقاً محترفاً ومدرباً يستقبلك داخل صالة الوصول حاملاً لافتة باسمك ومستعداً لمساعدتك بأمتعتك.' },
        { num: '٠٤', title: 'رحلة هادئة', desc: 'استرخِ أو تابع عملك في مقصورة فاخرة خاصة ومُكيَّفة بينما يسلك سائقك المسار الأمثل مباشرةً إلى فندقك أو مكتبك أو مقر إقامتك.' },
      ],
    },
    features: {
      label: 'الميزات الرئيسية',
      h1a: 'رحلتك ',
      h1b: 'لمسافات طويلة',
      h1c: '،',
      h2: 'مصممة للراحة والتركيز.',
      sub: 'استمتع بسفر إقليمي مبني على وسائل راحة فاخرة وأمان وخصوصية تامة.',
      items: [
        { title: 'سفر مباشر بين المدن', desc: 'تجاوز صالات المطارات ومحطات القطار مع خدمة مباشرة من الباب إلى الباب، من نقطة انطلاقك الدقيقة حتى وجهتك.' },
        { title: 'خبراء المسافات الطويلة', desc: 'سافر بأمان مع سائقين محترفين خضعوا لفحوصات دقيقة ويتمتعون بخبرة في الطرق الإقليمية السريعة.' },
        { title: 'مقصورة هادئة ومتصلة', desc: 'استفد من بيئة هادئة ومكيّفة دون انقطاع لإجراء المكالمات أو مراجعة المستندات أو الاسترخاء بسلام.' },
        { title: 'مركبات فاخرة للرحلات الطويلة', desc: 'اختر من أسطولنا الراقي من سيارات السيدان الرحبة ومركبات SUV الفاخرة المصممة لتقديم أعلى مستويات الراحة.' },
      ],
    },
    faq: {
      label: 'إجابات على الأسئلة الشائعة',
      h1: 'أسئلة قبل',
      h2: 'الحجز؟',
      sub: 'نعمل بشفافية تامة. إن لم تجد سؤالك هنا، تواصل مع فريق الدعم المتاح على مدار الساعة.',
      items: [
        {
          q: 'كيف أتابع وصول سائقي؟',
          a: 'عبر تطبيق وايت لاين، تحصل على تتبع GPS مباشر لسائقك منذ لحظة إرساله. ستتلقى أيضاً إشعارات استباقية مع تقديرات وصول دقيقة وفورية.',
        },
        {
          q: 'هل يمكنني تغيير وجهة الإنزال أثناء الرحلة؟',
          a: 'نعم. فقط أخبر سائقك أو تواصل مع فريق الدعم خلال الرحلة. يتم استيعاب التغييرات بسلاسة — وأي تعديل على الأجرة يُبلَّغ به بشفافية قبل التطبيق.',
        },
        {
          q: 'ماذا لو تأخرت رحلتي كثيراً؟',
          a: 'نظامنا يتابع رحلتك لحظياً. يُعدَّل وقت وصول سائقك تلقائياً ليتوافق مع موعد هبوطك الجديد دون أي رسوم إضافية — ودون الحاجة لأي اتصال من طرفك.',
        },
        {
          q: 'كيف تُحتسب رسوم العبور ومواقف السيارات؟',
          a: 'جميع رسوم العبور ومواقف المطار مشمولة في السعر المعروض مسبقاً. لا توجد رسوم مفاجئة عند الوصول — ما تراه عند الحجز هو ما تدفعه فعلاً.',
        },
      ],
    },
  },

  dayServicePage: {
    hero: {
      h1a: 'خدمة مخصصة ليوم كامل',
      h1b: 'نقل احترافي',
      sub: 'احصل على شريك نقل احترافي مخصص لجدول يومك بالكامل. مثالية لاجتماعات الشركات المتتالية واستضافة كبار الشخصيات وبرامج الفعاليات المعقدة متعددة المواقع، إذ تضمن خدمتنا الشاملة لليوم الكامل توفر المركبة باستمرار وتنسيقاً متقناً.',
      btn1: 'احجز خدمة اليوم الكامل',
      btn2: 'استكشف الخدمة',
    },
    overview: {
      label: 'نظرة عامة على الخدمة',
      h1a: 'شراكة',
      h1b: 'شاملة ليوم كامل',
      h2: 'مصممة وفق جدولك',
      body: 'تتطلب إدارة الفعاليات المؤسسية المهمة أو جولات الأعمال المكثفة أو استضافة كبار الشخصيات شريك نقل يوفر موثوقية ومرونة كاملتين. صُممت خدمة اليوم الكامل لدينا بعناية لتوفير مركبة فاخرة وسائق مخصصين طوال مدة يوم ممتد. ومن خلال إلغاء الحاجة إلى الحجوزات المتكررة وضمان التوفر المستمر، نوفر بيئة مستقرة وخاصة تتكيف بسلاسة مع جدولك المتغير، لتتمكن من التركيز كلياً على أهدافك بينما تُدار كل التفاصيل اللوجستية بدقة.',
    },
    steps: {
      label: 'دقة لوجستية',
      h1a: 'رحلة سلسة',
      h1b: 'من أربع خطوات',
      h2: 'مصممة لراحة البال',
      sub: 'كل رحلة مختلفة. ما يبقى ثابتاً هو التجربة التي يحصل عليها ركابنا — سائقون محترفون وخدمة موثوقة ومركبات فاخرة وراحة البال بأن كل شيء في أيدٍ أمينة.',
      items: [
        { num: '٠١', title: 'حجز سلس', desc: 'احجز مركبتك بسهولة عبر منصتنا الذكية أو تطبيقنا الرقمي بمجرد إدخال رقم رحلتك وجدولك الزمني وتفاصيل الوجهة لتأكيد حجزك فوراً.' },
        { num: '٠٢', title: 'متابعة استباقية', desc: 'يتابع نظام الإرسال لدينا حالة رحلتك مباشرة، ويضبط تلقائياً وقت وصول سائقك ليستوعب الهبوط المبكر أو التأخيرات غير المتوقعة دون أي إزعاج.' },
        { num: '٠٣', title: 'استقبال في الصالة', desc: 'انزل من الطائرة لتجد سائقاً محترفاً ومدرباً يستقبلك داخل صالة الوصول حاملاً لافتة باسمك ومستعداً لمساعدتك بأمتعتك.' },
        { num: '٠٤', title: 'رحلة هادئة', desc: 'استرخِ أو تابع عملك في مقصورة فاخرة خاصة ومُكيَّفة بينما يسلك سائقك المسار الأمثل مباشرةً إلى فندقك أو مكتبك أو مقر إقامتك.' },
      ],
    },
    features: {
      label: 'الميزات الرئيسية',
      h1a: 'مزايا فاخرة ',
      h1b: 'ليوم كامل',
      h1c: '',
      h2: 'مصممة للموثوقية',
      sub: 'استمتع بنقل فاخر مستمر دون انقطاع، مدعوم بمعايير خدمة راقية صُممت للجداول المزدحمة.',
      items: [
        { title: 'تخصيص مستمر للمركبة', desc: 'استمتع بمركبة فاخرة وسائق مخصصين تحت تصرفك بالكامل من الصباح حتى المساء.' },
        { title: 'تنسيق متعدد المحطات', desc: 'أدر اجتماعات الشركات المتتالية وتغييرات المواقع وبرامج استضافة كبار الشخصيات بسهولة مع مسارات سلسة.' },
        { title: 'معايير خصوصية رفيعة', desc: 'اعمل بأمان داخل بيئة خاصة وسرية يدعمها سائقون محترفون خضعوا لفحوصات خلفية دقيقة.' },
        { title: 'مركبات تنفيذية للوفود', desc: 'اختر من سيارات السيدان الراقية والمركبات الفاخرة الرحبة المهيأة لاستيعاب المسؤولين التنفيذيين.' },
      ],
    },
    faq: {
      label: 'إجابات على الأسئلة الشائعة',
      h1: 'أسئلة قبل',
      h2: 'الحجز؟',
      sub: 'نعمل بشفافية تامة. إن لم تجد سؤالك هنا، تواصل مع فريق الدعم المتاح على مدار الساعة.',
      items: [
        {
          q: 'كيف أتابع وصول سائقي؟',
          a: 'عبر تطبيق وايت لاين، تحصل على تتبع GPS مباشر لسائقك منذ لحظة إرساله. ستتلقى أيضاً إشعارات استباقية مع تقديرات وصول دقيقة وفورية.',
        },
        {
          q: 'هل يمكنني تغيير وجهة الإنزال أثناء الرحلة؟',
          a: 'نعم. فقط أخبر سائقك أو تواصل مع فريق الدعم خلال الرحلة. يتم استيعاب التغييرات بسلاسة — وأي تعديل على الأجرة يُبلَّغ به بشفافية قبل التطبيق.',
        },
        {
          q: 'ماذا لو تأخرت رحلتي كثيراً؟',
          a: 'نظامنا يتابع رحلتك لحظياً. يُعدَّل وقت وصول سائقك تلقائياً ليتوافق مع موعد هبوطك الجديد دون أي رسوم إضافية — ودون الحاجة لأي اتصال من طرفك.',
        },
        {
          q: 'كيف تُحتسب رسوم العبور ومواقف السيارات؟',
          a: 'جميع رسوم العبور ومواقف المطار مشمولة في السعر المعروض مسبقاً. لا توجد رسوم مفاجئة عند الوصول — ما تراه عند الحجز هو ما تدفعه فعلاً.',
        },
      ],
    },
  },

  oneWayRidePage: {
    hero: {
      h1a: 'نقل مباشر من نقطة إلى نقطة',
      h1b: 'في مختلف أنحاء المملكة',
      sub: 'استمتع بتنقل سلس من نقطة إلى نقطة في مختلف أنحاء المملكة، مصمم بعناية للكفاءة والأناقة. سواء كنت متجهاً إلى اجتماع مؤسسي مهم أو موعد خاص أو مناسبة مسائية، تبقى رحلتك مباشرة وخاصة ومنضبطة التوقيت.',
      btn1: 'احجز رحلة المدن',
      btn2: 'استكشف الخدمة',
    },
    overview: {
      label: 'نظرة عامة على الخدمة',
      h1a: 'الارتقاء بالتنقل من نقطة إلى نقطة عبر',
      h1b: 'التزام كامل بالمواعيد',
      h2: '',
      body: 'لا ينبغي أن يصبح التنقل إلى وجهة واحدة معقداً بسبب ضغط المرور أو تحديات الملاحة. صُممت خدمة رحلة المدن لتوفير نقل تنفيذي مباشر من نقطة إلى نقطة يوصلك إلى وجهتك بكفاءة مطلقة. ومن خلال إزالة عناء القيادة والبحث عن مواقف، نوفر لك مقصورة هادئة ومكيّفة يمكنك فيها الاسترخاء أو مراجعة ملاحظاتك أو الاستعداد ذهنياً لموعدك القادم، لتصل بكامل هدوئك وفي الوقت المحدد.',
    },
    steps: {
      label: 'دقة لوجستية',
      h1a: 'رحلة سلسة',
      h1b: 'من أربع خطوات',
      h2: 'مصممة لراحة البال',
      sub: 'كل رحلة مختلفة. ما يبقى ثابتاً هو التجربة التي يحصل عليها ركابنا — سائقون محترفون وخدمة موثوقة ومركبات فاخرة وراحة البال بأن كل شيء في أيدٍ أمينة.',
      items: [
        { num: '٠١', title: 'حجز سلس', desc: 'احجز مركبتك بسهولة عبر منصتنا الذكية أو تطبيقنا الرقمي بمجرد إدخال نقطة الانطلاق والجدول الزمني وتفاصيل الوجهة لتأكيد حجزك فوراً.' },
        { num: '٠٢', title: 'متابعة استباقية', desc: 'يتابع نظام الإرسال لدينا موقع سائقك لحظياً، ويضمن وصوله في الوقت المحدد إلى نقطة الانطلاق الدقيقة، مع تحديثات فورية تصلك على هاتفك.' },
        { num: '٠٣', title: 'استقبال عند الباب', desc: 'اخرج لتجد سائقاً محترفاً ومدرباً بانتظارك عند نقطة الانطلاق الدقيقة، وجاهزاً لمساعدتك بأمتعتك أو مقتنياتك.' },
        { num: '٠٤', title: 'رحلة هادئة', desc: 'استرخِ أو تابع عملك في مقصورة فاخرة خاصة ومُكيَّفة بينما يسلك سائقك المسار الأمثل مباشرةً إلى وجهتك.' },
      ],
    },
    features: {
      label: 'الميزات الرئيسية',
      h1a: 'رحلة سلسة ',
      h1b: 'من أربع خطوات',
      h1c: '',
      h2: 'من الاستقبال حتى الوجهة',
      sub: 'من حجز رحلتك المباشرة حتى الإنزال في وجهتك النهائية، يضمن مسارنا المبسط شفافية كاملة وإرسالاً سلساً وراحة بال تامة.',
      items: [
        { title: 'تنقل مباشر دون توقف', desc: 'انتقل مباشرة من نقطة انطلاقك الدقيقة إلى وجهتك دون أي التفافات غير ضرورية أو محطات وسيطة.' },
        { title: 'تنفيذ دقيق للمواعيد', desc: 'صل إلى اجتماعاتك المؤسسية أو مواعيدك الخاصة في الوقت المحدد، بدعم من تخطيط متقدم للمسارات في كل رحلة.' },
        { title: 'بيئة هادئة دون إزعاج', desc: 'استفد من وقت الرحلة لإجراء مكالمات سرية أو متابعة البريد الإلكتروني أو الاسترخاء بخصوصية تامة.' },
        { title: 'اختيار من أسطول فاخر', desc: 'اختر من مجموعتنا المتقنة من سيارات السيدان الفاخرة والمركبات التنفيذية المصممة للتنقل الحضري الراقي.' },
      ],
    },
    faq: {
      label: 'إجابات على الأسئلة الشائعة',
      h1: 'أسئلة قبل',
      h2: 'الحجز؟',
      sub: 'نعمل بشفافية تامة. إن لم تجد سؤالك هنا، تواصل مع فريق الدعم المتاح على مدار الساعة.',
      items: [
        {
          q: 'كيف أتابع وصول سائقي؟',
          a: 'عبر تطبيق وايت لاين، تحصل على تتبع GPS مباشر لسائقك منذ لحظة إرساله. ستتلقى أيضاً إشعارات استباقية مع تقديرات وصول دقيقة وفورية.',
        },
        {
          q: 'هل يمكنني تغيير وجهة الإنزال أثناء الرحلة؟',
          a: 'نعم. فقط أخبر سائقك أو تواصل مع فريق الدعم خلال الرحلة. يتم استيعاب التغييرات بسلاسة — وأي تعديل على الأجرة يُبلَّغ به بشفافية قبل التطبيق.',
        },
        {
          q: 'هل يمكنني حجز رحلة المدن بإشعار قصير؟',
          a: 'نعم، وفقاً لتوفر السائقين. يمكن تأكيد معظم حجوزات رحلة المدن خلال دقائق عبر التطبيق أو الموقع — دون الحاجة لإشعار مسبق.',
        },
        {
          q: 'كيف تُحتسب أجرة رحلة المدن؟',
          a: 'تُحتسب الأجرة بناءً على المسافة والوقت التقديري بين نقطتي الانطلاق والوصول، بالإضافة إلى أي رسوم عبور مطبّقة. تظهر الأجرة كاملة قبل تأكيد حجزك — دون أي رسوم مفاجئة.',
        },
      ],
    },
  },

  whyChooseUsPage: {
    hero: {
      h1a: '',
      h1b: 'التميز',
      h1c: ' يظهر',
      h2: 'في كل ميل.',
      sub: 'تجمع وايت لاين بين خدمات السائق الفاخرة والتقنية الحديثة لتقديم تجربة نقل استثنائية مبنية على الراحة والموثوقية والخصوصية والخدمة المتميزة.',
      btn1: 'استكشف خدماتنا',
      btn2: 'تعرف على سياراتنا',
    },
    detail: {
      row1: {
        h1: 'لماذا يختار القادة وايت لاين',
        h2: 'للسفر التنفيذي',
        body: 'في عالم متسارع تتغافل فيه وسائل النقل العادية عن دقائق الراحة والأمان، تتميز وايت لاين بمعاملة كل رحلة باعتبارها معياراً للتميز. نفهم أن السفر بالنسبة لقادة الشركات والشخصيات الرفيعة والأفراد البارزين ليس مجرد وصول إلى وجهة، بل هو امتداد جوهري لمكانتك المهنية ومعاييرك الشخصية وراحة بالك.',
      },
      row2: {
        h1: 'مصمم لكل ',
        h2: 'نطاق',
        h3: 'من رحلات الأعمال',
        body: 'الفخامة الحقيقية تُقاس بسلاسة التنفيذ، وفلسفتنا التشغيلية مبنية على التكيف السلس مع متطلباتك الدقيقة مهما تنوعت. سواء احتجت إلى نقل سري واحد لمسؤول تنفيذي أو أسطول كامل لقمة مؤسسية دولية متعددة الأيام، يتولى إطارنا اللوجستي المتقدم إدارة التعقيد من وراء الكواليس ليبقى تركيزك على ما يهم.',
      },
    },
    quote: {
      plain: 'الأمان الحقيقي غير مرئي لكنه دائم الحضور. في وايت لاين نؤمن بأن راحة البال المطلقة لا يمكن تحقيقها',
      bold: 'بتدابير عادية — بل تتطلب دمجاً سلساً لتتبع المركبات المتقدم والفحص الدقيق للكوادر.',
    },
    betterExp: {
      label: 'تجربة أفضل',
      h1: 'الفخامة هي ما ',
      h2: 'تشعر به.',
      body: 'لا نعرّف الفخامة بالإضافات المكلفة. بالنسبة لنا، الفخامة تعني إزالة الاحتكاك والحفاظ على أمانك والتأكد من استعداد سائقك وتوفير المعلومات التي تحتاجها بسلاسة تامة.',
      points: [
        { num: '٠١', title: 'جاهز لرحلتك', desc: 'يتم تعقيم المركبة وتجهيزها بخيارات الشحن وضبط درجة حرارتها قبل صعودك.' },
        { num: '٠٢', title: 'متصل من الحجز حتى الوصول', desc: 'التأكيدات الفورية وبيانات تواصل السائق وحالة المركبة ونسخ الفاتورة — كلها في متناولك دائماً.' },
        { num: '٠٣', title: 'مصمم حولك', desc: 'احفظ مساراتك المفضلة واختر إعداد المقصورة الداخلية وخصص طلبات الدعم بكل سهولة.' },
      ],
    },
    faq: {
      label: 'الأسئلة الشائعة',
      h1: 'قبل أن ',
      h2: 'تتواصل معنا.',
      h3: 'كل ما تحتاج معرفته',
      items: [
        { q: 'كيف يمكنني حجز رحلة مع وايت لاين؟', a: 'الحجز بسيط جداً — عبر تطبيقنا أو الموقع الإلكتروني أو الاتصال بخط الكونسيرج المتاح على مدار الساعة. يمكنك جدولة الرحلات مسبقاً أو طلبها فوراً. يصلك تأكيد فوري بمجرد إتمام الحجز.' },
        { q: 'هل يمكنني التواصل مع الدعم بشأن حجز قائم؟', a: 'بالتأكيد. فريق الدعم متاح على مدار الساعة عبر الدردشة داخل التطبيق أو البريد الإلكتروني أو الهاتف. يمكنك التعديل أو الإلغاء أو الاستفسار عن أي حجز في ثوانٍ. كما تُشارَك بيانات تواصل السائق بمجرد تعيينه.' },
        { q: 'هل تقدمون خدمات نقل مؤسسي؟', a: 'نعم. نوفر حسابات مؤسسية مخصصة مع فوترة شهرية وأولوية الوصول للأسطول وتنسيق متعدد الركاب ومدير حساب مخصص. باقاتنا المؤسسية مصممة لتتوافق مع إيقاع أعمالك.' },
        { q: 'هل يمكنني طلب مركبة بعينها؟', a: 'يمكنك الاختيار من أسطولنا المنتقى — من السيارات التنفيذية إلى الـ SUV الكبيرة — عند الحجز. وإن كان لديك تفضيل متكرر، نحفظه في ملفك لتجد كل رحلة جاهزة وفق ما تحب.' },
        { q: 'هل دعم العملاء متاح على مدار الساعة؟', a: 'نعم. تعمل وايت لاين على مدار الساعة مع وكلاء مباشرين جاهزين للمساعدة. سواء احتجت تغييرات اللحظة الأخيرة أو لديك أسئلة أثناء الرحلة أو تريد التخطيط لرحلة قادمة، يوجد دائماً من يساعدك.' },
        { q: 'هل سائقو وايت لاين مدربون باحترافية؟', a: 'كل سائق يخضع لفحص خلفية صارم وشهادة قيادة دفاعية وتدريب على خدمة العملاء قبل الانضمام لأسطولنا. نراجع الأداء بانتظام عبر تقييمات الركاب ومراجعات الجودة الداخلية.' },
      ],
    },
  },

  privacyPage: {
    hero: {
      h1a: 'الخصوصية',
      h1b: 'سياسة',
      sub: 'توضّح سياسة الخصوصية هذه كيفية جمع وايت لاين لبياناتك الشخصية واستخدامها ومشاركتها وحمايتها عند استخدامك لموقعنا الإلكتروني وتطبيق الركاب وبوابة العملاء التجارية (B2B) وخدمات السائق الخاص، بموجب نظام حماية البيانات الشخصية السعودي (PDPL).',
    },
    effectiveDate: 'آخر تحديث: ديسمبر 2026',
    copyright: 'مؤسسة وايت لاين سيت. جميع الحقوق محفوظة.',
    intro: 'توضّح سياسة الخصوصية هذه كيفية جمع وايت لاين لبياناتك الشخصية واستخدامها ومشاركتها وحمايتها عند استخدامك لموقعنا الإلكتروني (whitelineglobal.com)، وتطبيق الركاب الخاص بوايت لاين، وبوابة العملاء التجارية (B2B)، وخدمات السائق الخاص لدينا. وقد صدرت هذه السياسة بموجب نظام حماية البيانات الشخصية السعودي (PDPL) ولوائحه التنفيذية.',
    sections: [
      {
        title: '1. من نحن',
        body: 'الجهة المتحكمة في البيانات هي مؤسسة وايت لاين سيت (White Line Set Establishment)، السجل التجاري رقم 7021315119، الرقم الوطني للعنوان RHGA7630، طريق الملك عبدالعزيز، حي المروج، الرياض 12282، المملكة العربية السعودية ("وايت لاين"، "نحن"). جهة التواصل الخاصة بالخصوصية: booking@whitelineglobal.com · ‎+966 55 643 1546.',
        subsections: [],
      },
      {
        title: '2. البيانات الشخصية التي نجمعها',
        body: '',
        subsections: [
          { title: 'بيانات الحساب', body: 'الاسم ورقم الجوال والبريد الإلكتروني وطريقة تسجيل الدخول (رمز التحقق عبر الهاتف أو حساب جوجل). تُقدَّم منك.', items: [] },
          { title: 'بيانات الحجز', body: 'عناوين الاستلام والتسليم، والتاريخ والوقت، ونوع الخدمة، والمركبة، وعدد الركاب، ورقم الرحلة الجوية، والملاحظات. تُقدَّم منك.', items: [] },
          { title: 'بيانات الضيف', body: 'اسم الضيف ورقم جواله، عند الحجز لشخص آخر. تُقدَّم من الشخص الذي يجري الحجز.', items: [] },
          { title: 'الموقع الجغرافي', body: 'نقاط الاستلام والتسليم؛ وموقع جهازك فقط في حال سماحك بذلك.', items: [] },
          { title: 'بيانات الدفع', body: 'المبلغ، وحالة الدفع، ومرجع المعاملة، ونوع البطاقة وآخر أرقامها. تُجمع من مزود الدفع لدينا.', items: [], footer: 'لا نجمع رقم بطاقتك الكامل. تُدخَل بيانات البطاقة عبر الصفحة الآمنة لمزود الدفع.' },
          { title: 'التواصل', body: 'الشكاوى والتقييمات والرسائل الموجهة إلى الدعم.', items: [] },
          { title: 'بيانات العميل المؤسسي', body: 'اسم الشركة، وأرقام السجل التجاري والرقم الضريبي، والعنوان، وبيانات مسؤول التواصل، ومستخدمي البوابة، والعقود، والفواتير، وإيصالات التحويل البنكي. تُقدَّم من الشركة.', items: [] },
          { title: 'البيانات التقنية', body: 'نوع الجهاز، وإصدار التطبيق، وعنوان IP، ورمز الإشعارات، وملفات تعريف الارتباط على الموقع. تُجمع من جهازك أو متصفحك.', items: [] },
        ],
      },
      {
        title: '3. أسباب استخدامنا للبيانات وأساسها القانوني',
        body: 'نعتمد بموجب نظام حماية البيانات الشخصية (PDPL) على الأسس القانونية التالية لكل غرض:',
        subsections: [
          {
            title: '',
            body: '',
            items: [
              'إنشاء حسابك وإدارته — تنفيذ اتفاقيتنا معك.',
              'استلام وتأكيد وتخصيص وتنفيذ الحجوزات، بما يشمل مشاركة تفاصيل الاستلام مع السائق — تنفيذ اتفاقيتنا معك.',
              'تحصيل المدفوعات وإصدار المبالغ المستردة والفواتير الضريبية — تنفيذ الاتفاقية؛ التزام قانوني (القوانين الضريبية).',
              'إرسال تحديثات الحجز عبر الرسائل النصية والبريد الإلكتروني وإشعارات التطبيق — تنفيذ اتفاقيتنا معك.',
              'معالجة الشكاوى والتقييمات وطلبات الدعم — تنفيذ الاتفاقية؛ مصلحتنا المشروعة في جودة الخدمة.',
              'الحفاظ على أمان الخدمات ومنع الاحتيال — مصلحتنا المشروعة؛ التزام قانوني.',
              'الامتثال للمتطلبات القانونية والضريبية والتنظيمية، والرد على الجهات الرسمية — التزام قانوني.',
              'إرسال العروض والتسويق — بموافقتك فقط؛ ويمكنك سحبها في أي وقت.',
            ],
          },
        ],
      },
      {
        title: '4. مع من نشارك بياناتك',
        body: 'لا نبيع البيانات الشخصية. نشاركها فقط عند الحاجة:',
        subsections: [
          {
            title: '',
            body: '',
            items: [
              'سائقك: اسمك ورقم جوالك وتفاصيل الاستلام والتسليم الخاصة بالرحلة المخصصة لك.',
              'مزودو الخدمات الذين يعملون لصالحنا: الاستضافة السحابية (Google Cloud، مركز بيانات في الدمام، المملكة العربية السعودية)؛ تسجيل الدخول والإشعارات في التطبيق (Google Firebase)؛ المدفوعات (Paymob)؛ الرسائل النصية ورموز التحقق (Taqnyat)؛ البريد الإلكتروني (Google Workspace)؛ الخرائط والعناوين (خرائط جوجل). ولا يجوز لها استخدام البيانات إلا لتقديم خدمتها لنا.',
              'مسؤولو الحسابات المؤسسية: للرحلات المحجوزة ضمن حساب مؤسسي.',
              'الجهات الرسمية: عند اقتضاء القانون أو طلب جهة مختصة ذلك.',
            ],
          },
        ],
      },
      {
        title: '5. أين تُخزَّن بياناتك',
        body: 'تُستضاف أنظمتنا وقواعد بياناتنا الرئيسية داخل المملكة العربية السعودية. قد يعالج بعض مزودي الخدمة المذكورين أعلاه (مثل خدمات تسجيل الدخول والإشعارات والخرائط) بيانات محدودة خارج المملكة. ويتم أي نقل من هذا القبيل وفقاً لما يسمح به نظام حماية البيانات الشخصية ولائحة نقل البيانات الشخصية خارج المملكة، وبما لا يتجاوز الحد الأدنى من البيانات اللازمة.',
        subsections: [],
      },
      {
        title: '6. مدة الاحتفاظ بالبيانات',
        body: '',
        subsections: [
          {
            title: '',
            body: '',
            items: [
              'بيانات الحساب: طوال فترة نشاط حسابك، وتُحذف أو تُجهَّل بعد حذف حسابك، باستثناء السجلات التي يلزمنا القانون بحفظها.',
              'الحجوزات والمدفوعات والفواتير: للمدة التي تقتضيها أنظمة حفظ السجلات الضريبية والتجارية في المملكة.',
              'الشكاوى ورسائل الدعم: طوال المدة اللازمة لحلها، ووفقاً لما يقتضيه القانون.',
              'بيانات الموقع من الرحلات: فقط للمدة اللازمة للرحلة وأي شكوى متعلقة بها.',
            ],
            footer: 'عندما لا تعود البيانات لازمة، نقوم بحذفها أو إخفاء هويتها بشكل آمن.',
          },
        ],
      },
      {
        title: '7. حقوقك',
        body: 'بموجب نظام حماية البيانات الشخصية، يحق لك:',
        subsections: [
          {
            title: '',
            body: '',
            items: [
              'أن تُبلَّغ بكيفية معالجة بياناتك',
              'الوصول إلى بياناتك والحصول على نسخة منها',
              'أن تطلب منا تصحيح البيانات غير المكتملة أو غير الدقيقة',
              'أن تطلب منا حذف البيانات التي لم نعد بحاجة إليها، وفقاً للمتطلبات القانونية',
              'سحب موافقتك متى اعتمدنا عليها',
            ],
            footer: 'لممارسة هذه الحقوق، راسلنا عبر booking@whitelineglobal.com. قد نتحقق من هويتك أولاً، وسنرد خلال المدة التي يحددها القانون. يمكنك حذف حسابك في أي وقت من التطبيق. وإذا لم تكن راضياً عن ردنا، يمكنك تقديم شكوى إلى الهيئة السعودية للبيانات والذكاء الاصطناعي (سدايا).',
          },
        ],
      },
      {
        title: '8. ملفات تعريف الارتباط على موقعنا',
        body: 'يستخدم الموقع ملفات تعريف الارتباط ضمن ثلاث فئات، يمكنك اختيارها من إعدادات ملفات تعريف الارتباط:',
        subsections: [
          {
            title: '',
            body: '',
            items: [
              'ضرورية: لازمة لعمل الموقع، وتكون مفعّلة دائماً.',
              'تحليلية: تساعدنا على فهم كيفية استخدام الموقع؛ تُفعَّل بموافقتك فقط.',
              'وظيفية: تتذكر اختياراتك، مثل اللغة؛ تُفعَّل بموافقتك فقط.',
            ],
            footer: 'يمكنك تغيير اختيارك في أي وقت من إعدادات ملفات تعريف الارتباط أو من متصفحك.',
          },
        ],
      },
      {
        title: '9. الأمان',
        body: 'نحمي البيانات الشخصية عبر ضوابط الوصول والتشفير أثناء النقل والحد ممّن يمكنه الاطلاع عليها. وفي حال وقوع خرق يؤثر على بياناتك ويعرّضك للخطر، سنبلغك وسنبلغ الجهات المختصة وفق ما يقتضيه القانون.',
        subsections: [],
      },
      {
        title: '10. الأطفال',
        body: 'خدماتنا غير موجهة لأي شخص دون سن 18 عاماً، ولا ننشئ حسابات لهم عن قصد. لا يجوز للقاصر السفر إلا بحجز يجريه شخص بالغ مسؤول.',
        subsections: [],
      },
      {
        title: '11. التعديلات على هذه السياسة',
        body: 'يجوز لنا تحديث سياسة الخصوصية هذه. سننشر النسخة الجديدة على موقعنا الإلكتروني وتطبيقنا مع تاريخ سريان جديد، ونُخطرك بأي تغييرات جوهرية.',
        subsections: [],
      },
      {
        title: '12. تواصل معنا',
        body: '',
        subsections: [
          {
            title: '',
            body: '',
            items: ['وايت لاين — الرقم الوطني للعنوان RHGA7630، طريق الملك عبدالعزيز، حي المروج، الرياض 12282، المملكة العربية السعودية', 'البريد الإلكتروني: booking@whitelineglobal.com', 'الهاتف: ‎+966 55 643 1546'],
          },
        ],
      },
    ],
  },

  termsPage: {
    hero: {
      h1a: 'الشروط',
      h1b: 'والأحكام',
      sub: 'تحكم هذه الشروط والأحكام استخدامك لموقع وايت لاين الإلكتروني وتطبيق الركاب وبوابة العملاء التجارية (B2B) وخدمات السائق الخاص المحجوزة عبرها. بإنشائك حساباً أو إجرائك حجزاً، فإنك توافق على هذه الشروط.',
    },
    effectiveDate: 'آخر تحديث: ديسمبر 2026',
    copyright: 'مؤسسة وايت لاين سيت. جميع الحقوق محفوظة.',
    intro: 'تحكم هذه الشروط والأحكام ("الشروط") استخدامك لموقع وايت لاين الإلكتروني (whitelineglobal.com)، وتطبيق الركاب الخاص بوايت لاين، وبوابة العملاء التجارية (B2B)، وخدمات السائق الخاص المحجوزة عبرها (يُشار إليها مجتمعة بـ"الخدمات"). تُقدَّم الخدمات من قِبل مؤسسة وايت لاين سيت (White Line Set Establishment)، السجل التجاري رقم 7021315119، الرقم الضريبي 310835213800003، الرقم الوطني للعنوان RHGA7630، طريق الملك عبدالعزيز، حي المروج، الرياض 12282، المملكة العربية السعودية ("وايت لاين"، "نحن"). بإنشائك حساباً أو إجرائك حجزاً، فإنك توافق على هذه الشروط.',
    sections: [
      {
        title: '1. الأهلية والحسابات',
        body: '',
        subsections: [
          {
            title: '',
            body: '',
            items: [
              'يجب أن يكون عمرك 18 عاماً على الأقل لإنشاء حساب أو إجراء حجز. لا يجوز للقاصر السفر إلا بحجز يجريه أحد الوالدين أو الوصي أو شخص بالغ مسؤول.',
              'يجب تقديم بيانات دقيقة (الاسم ورقم الجوال والبريد الإلكتروني) وإبقاؤها محدثة. أنت مسؤول عن جميع الأنشطة التي تتم عبر حسابك وعن الحفاظ على سرية بيانات الدخول.',
              'يمكنك حذف حسابك في أي وقت من التطبيق. تُحفظ السجلات التي يلزمنا القانون بحفظها (مثل الفواتير) وفق ما هو موضح في سياسة الخصوصية.',
              'يجوز لنا تعليق أو إغلاق أي حساب يخالف هذه الشروط أو يسيء استخدام الخدمات أو يقدّم معلومات غير صحيحة.',
            ],
          },
        ],
      },
      {
        title: '2. خدماتنا',
        body: 'تقدّم وايت لاين خدمات سائق خاص مُحجوزة مسبقاً في المملكة العربية السعودية:',
        subsections: [
          {
            title: '',
            body: '',
            items: [
              'نقل المطار — الاستلام من المطار أو التوصيل إليه. يلزم رقم رحلة صحيح لحالات الوصول.',
              'رحلة داخل المدينة — تنقل مباشر من نقطة إلى أخرى داخل المدينة.',
              'رحلة بين المدن — السفر بين المدن، بدءاً من الرياض.',
              'سائق بالساعة — سائق ومركبة بالساعة، بحد أدنى ساعتين.',
              'خدمة اليوم — سائق ومركبة مخصصان لنصف يوم (4 ساعات) أو ليوم كامل (8 ساعات).',
            ],
            footer: 'تُعرض المدن والمطارات وأنواع الخدمات المتاحة في التطبيق والموقع الإلكتروني وقت الحجز، وقد تتغير.',
          },
        ],
      },
      {
        title: '3. الحجوزات',
        body: '',
        subsections: [
          {
            title: '',
            body: '',
            items: [
              'تُجرى جميع الحجوزات مسبقاً لتاريخ ووقت محددين. يجب أن يكون وقت الاستلام بعد ساعتين على الأقل من وقت إجراء الحجز.',
              'تختار فئة المركبة والمركبة نفسها. صور المركبات أمثلة فقط؛ وقد نوفر مركبة من الفئة نفسها وبجودة مماثلة.',
              'تُعرض حدود الركاب والأمتعة لكل مركبة ويجب الالتزام بها لأسباب تتعلق بالسلامة. يجوز للسائق رفض بدء الرحلة إذا تم تجاوزها.',
              'يُعدّ الحجز مؤكداً بمجرد نجاح الدفع وظهوره مؤكداً في التطبيق، يليه تأكيد عبر البريد الإلكتروني أو إشعار. يمكنك متابعة حالته في سجل الحجوزات.',
            ],
          },
          {
            title: 'الحجز لشخص آخر',
            body: 'يمكنك الحجز لصالح ضيف. يجب عليك تقديم الاسم الصحيح ورقم جوال الضيف، والحصول على موافقته على مشاركة بياناته معنا، والتأكد من التزام الضيف بهذه الشروط. تبقى أنت المسؤول عن الحجز والدفع.',
            items: [],
          },
          {
            title: '',
            body: '',
            items: ['يجب طلب أي تعديلات على حجز مؤكد عبر خدمة العملاء، وتخضع لمدى التوفر. سيُعرض عليك أي تغيير في السعر قبل تطبيقه.'],
          },
        ],
      },
      {
        title: '4. الأسعار والدفع',
        body: '',
        subsections: [
          {
            title: '',
            body: '',
            items: [
              'السعر المعروض قبل الدفع هو السعر الإجمالي للرحلة، شاملاً ضريبة القيمة المضافة بنسبة 15٪. ويغطي المسار ووقت الانتظار المشمول والرسوم والمواقف، كما هو مذكور ضمن "ما يشمله الحجز".',
              'قد يُحتسب وقت انتظار إضافي أو توقفات إضافية أو تغييرات على المسار يُطلب إجراؤها أثناء الرحلة وفق أسعارنا المعلنة. سنُخبرك قبل تطبيقها.',
              'تُدفع حجوزات الأفراد (B2C) بالكامل وقت الحجز عبر البطاقة (Visa أو Mastercard أو مدى أو Apple Pay) من خلال مزود الدفع المرخّص لدينا. لا تخزّن وايت لاين بيانات بطاقتك الكاملة.',
              'تتوفر فاتورة ضريبية لكل حجز مدفوع في التطبيق.',
            ],
          },
        ],
      },
      {
        title: '5. الإلغاء والاسترداد',
        body: 'يمكنك إلغاء الحجز من التطبيق قبل الموعد النهائي للإلغاء الموضح في التطبيق. يجب طلب الإلغاءات بعد ذلك الموعد عبر خدمة العملاء.',
        subsections: [
          {
            title: '',
            body: 'يعتمد الاسترداد على المدة الزمنية الفاصلة بين الإلغاء وموعد الاستلام:',
            items: (_cutoff: number) => [
              'أكثر من 4 ساعات قبل الاستلام — استرداد 100٪ من الأجرة.',
              'من ساعتين إلى 4 ساعات قبل الاستلام — استرداد 50٪ من الأجرة.',
              'أقل من ساعتين قبل الاستلام — لا استرداد.',
              'عدم الحضور، أو الإلغاء بعد بدء الرحلة — لا استرداد؛ يُحتسب كامل الأجرة.',
            ],
          },
          {
            title: '',
            body: '',
            items: [
              'إذا ألغت وايت لاين حجزاً مؤكداً (لأسباب تشغيلية أو تتعلق بالسلامة أو لظروف قاهرة)، سنخبرك في أقرب وقت ممكن ونقدم استرداداً كاملاً أو حجزاً جديداً دون أي تكلفة إضافية.',
              'تُعاد المبالغ المستردة إلى وسيلة الدفع الأصلية خلال 7 أيام عمل من الموافقة عليها. قد يستغرق ظهور المبلغ في حسابك البنكي وقتاً أطول.',
            ],
          },
        ],
      },
      {
        title: '6. العملاء المؤسسيون (B2B)',
        body: '',
        subsections: [
          {
            title: '',
            body: '',
            items: [
              'يمكن للشركات التقدم بطلب لفتح حساب مؤسسي عبر بوابة العملاء التجارية (B2B). يجوز لوايت لاين قبول الطلب أو رفضه.',
              'تُقدَّم الخدمات المؤسسية بموجب عقد موقّع. وفي حال اختلاف العقد عن هذه الشروط، يُطبَّق العقد.',
              'يقدّم العملاء المؤسسيون طلبات الخدمة عبر البوابة. ولا يكون الطلب ملزماً إلا بعد موافقة وايت لاين عليه.',
              'تصدر الفواتير عبر البوابة وتُستحق الدفع عبر البطاقة من خلال البوابة أو بالتحويل البنكي إلى الحساب الموضح فيها، بحلول تاريخ الاستحقاق الموضح في الفاتورة.',
              'تتحمل الشركة مسؤولية مستخدمي البوابة التابعين لها ودقة بيانات الركاب التي تقدّمها.',
            ],
          },
        ],
      },
      {
        title: '7. مسؤولياتك',
        body: 'يجب عليك وعلى كل من يسافر ضمن حجزك:',
        subsections: [
          {
            title: '',
            body: '',
            items: [
              'التواجد في نقطة الاستلام في الموعد المحدد',
              'معاملة السائقين والموظفين باحترام',
              'ربط حزام الأمان واتباع تعليمات السلامة الصادرة عن السائق',
              'عدم التدخين أو استخدام السجائر الإلكترونية أو إحضار الكحول أو المواد غير المشروعة داخل المركبة',
              'عدم حمل أي أغراض محظورة أو خطيرة',
              'الالتزام بأنظمة المملكة العربية السعودية أثناء الرحلة',
            ],
            footer: 'أنت مسؤول عن أي ضرر يلحق بالمركبة بسببك أو بسبب مرافقيك يتجاوز الاستخدام العادي، بما يشمل تكاليف التنظيف. يجوز للسائق إنهاء الرحلة دون استرداد إذا كان سلوك أحد الركاب يُعرّض السلامة للخطر.',
          },
        ],
      },
      {
        title: '8. الأغراض المفقودة',
        body: 'يُرجى فحص المركبة قبل مغادرتها. أبلغ خدمة العملاء عن أي غرض مفقود في أقرب وقت ممكن؛ سنحاول إيجاده وإعادته إليك، لكننا لسنا مسؤولين عن الأغراض المتروكة داخل المركبة.',
        subsections: [],
      },
      {
        title: '9. التقييمات والشكاوى',
        body: 'بعد انتهاء الرحلة يمكنك تقييم السائق عبر التطبيق. يمكنك تقديم شكوى بشأن أي حجز عبر التطبيق أو البوابة التجارية أو من خلال خدمة العملاء. نراجع كل شكوى ونسعى للرد في أقرب وقت ممكن.',
        subsections: [],
      },
      {
        title: '10. المسؤولية',
        body: '',
        subsections: [
          {
            title: '',
            body: '',
            items: [
              'سنقدّم الخدمات بعناية ومهارة معقولتين.',
              'لسنا مسؤولين عن التأخيرات أو الإلغاءات الناجمة عن ظروف خارجة عن إرادتنا المعقولة، مثل الازدحام المروري أو إغلاق الطرق أو الأحوال الجوية أو تأخر الرحلات الجوية أو القيود الحكومية.',
              'لسنا مسؤولين عن الخسائر غير المباشرة، مثل فوات الرحلات الجوية أو الاجتماعات أو الفرص التجارية، ما لم ينص القانون على خلاف ذلك.',
              'تقتصر مسؤوليتنا الإجمالية عن أي مطالبة متعلقة بحجز ما على المبلغ المدفوع مقابل ذلك الحجز، إلا في الحالات التي لا يسمح فيها القانون بهذا الحد.',
            ],
          },
        ],
      },
      {
        title: '11. الموقع الإلكتروني والتطبيق والمحتوى',
        body: 'يملك اسم وايت لاين وشعارها وموقعها الإلكتروني وتطبيقاتها ومحتواها جميعاً حقوق وايت لاين الحصرية. يجوز لك استخدامها فقط لحجز خدماتنا وإدارتها. يُحظر نسخها أو إساءة استخدامها أو محاولة التدخل فيها.',
        subsections: [],
      },
      {
        title: '12. الخصوصية',
        body: 'نعالج بياناتك الشخصية وفق ما هو موضح في سياسة الخصوصية الخاصة بنا، والتي تُشكّل جزءاً من هذه الشروط.',
        subsections: [],
      },
      {
        title: '13. التعديلات على هذه الشروط',
        body: 'يجوز لنا تحديث هذه الشروط. سننشر النسخة الجديدة على موقعنا الإلكتروني وتطبيقنا مع تاريخ سريان جديد، ونُخطرك بأي تغييرات جوهرية. تخضع الحجوزات المؤكدة مسبقاً للشروط السارية وقت إجرائها.',
        subsections: [],
      },
      {
        title: '14. القانون الحاكم',
        body: 'تخضع هذه الشروط لقوانين المملكة العربية السعودية وتُفسَّر وفقاً لها. تتم أولاً مناقشة أي نزاع معنا بحسن نية؛ وإذا تعذّر حله، يُحال إلى المحاكم المختصة في مدينة الرياض.',
        subsections: [],
      },
      {
        title: '15. تواصل معنا',
        body: '',
        subsections: [
          {
            title: '',
            body: '',
            items: [
              'وايت لاين — الرقم الوطني للعنوان RHGA7630، طريق الملك عبدالعزيز، حي المروج، الرياض 12282، المملكة العربية السعودية',
              'البريد الإلكتروني: booking@whitelineglobal.com',
              'الهاتف: ‎+966 55 643 1546',
              'خدمة العملاء: من السبت إلى الخميس، 9:30 صباحاً حتى 5:30 مساءً',
            ],
          },
        ],
      },
    ],
  },

  cancellationPolicy: {
    title: 'سياسة الإلغاء',
    intro: 'يُسمح بالإلغاء في أي وقت. سيتم تطبيق سياسة الاسترداد والرسوم وفقاً لسياسة الإلغاء لدينا.',
    tiers: (_cutoff: number) => [
      { heading: 'قبل أكثر من 4 ساعات من موعد الاستلام', sub: 'مؤهل لاسترداد كامل بنسبة 100٪.' },
      { heading: 'من ساعتين إلى 4 ساعات قبل الاستلام', sub: 'مؤهل لاسترداد جزئي بنسبة 50٪.' },
      { heading: 'أقل من ساعتين قبل الاستلام', sub: 'فترة غير قابلة للاسترداد.' },
      { heading: 'عدم الحضور أو الإلغاء بعد بدء الخدمة', sub: 'سيُحتسب كامل مبلغ الأجرة على حسابك.' },
    ],
    gotIt: 'حسناً، فهمت',
  },

  cookieConsent: {
    banner: {
      title: 'إشعار ملفات تعريف الارتباط',
      text: 'يستخدم هذا الموقع تقنيات تتبع خارجية لتقديم خدماتنا وتحسينها باستمرار، وعرض إعلانات وفق اهتماماتك. أوافق على ذلك ويحق لي سحب موافقتي أو تعديلها في أي وقت مع سريان الأثر مستقبلاً.',
      moreInfo: 'مزيد من المعلومات',
      acceptAll: 'قبول الكل',
    },
    modal: {
      title: 'إعدادات الخصوصية',
      desc: 'تتيح لك هذه الأداة إدارة موافقتك على التقنيات الخارجية التي تجمع بياناتك الشخصية وتعالجها.',
      privacyPolicy: 'سياسة الخصوصية',
      legalNotice: 'الإشعار القانوني',
      tabs: { categories: 'الفئات', services: 'الخدمات' },
      categories: [
        { name: 'ضروري', desc: 'هذه التقنيات ضرورية لتفعيل الوظائف الأساسية لخدمتنا.', required: true },
        { name: 'تحليلي', desc: 'تُستخدم هذه التقنيات لتحليل سلوك المستخدم (مثل الصفحات الأكثر زيارة) لتحسين الوظائف وتجربة المستخدم. جميع البيانات مجمّعة ومجهولة الهوية.', required: false },
        { name: 'وظيفي', desc: 'تُمكّننا هذه التقنيات من تحليل سلوك الاستخدام لقياس الأداء وتحسينه.', required: false },
        { name: 'تسويقي', desc: 'تُستخدم هذه التقنيات من قِبَل شركاء الإعلان لعرض إعلانات ذات صلة باهتماماتك عبر مختلف المواقع والتطبيقات.', required: false },
      ],
      services: [
        {
          name: 'تحليلات وايت لاين',
          category: 'ضروري',
          desc: 'تحليلات المنصة الأساسية التي تدعم تجربة خدمة وايت لاين ومراقبة الجودة.',
          company: 'وايت لاين للنقل، الرياض، المملكة العربية السعودية',
          purposes: ['تقديم الخدمة', 'الحماية من الاحتيال', 'كشف الاحتيال', 'ضمان الأمان ومنع الاحتيال والتصحيح', 'الصيانة'],
        },
        {
          name: 'Google Tag Manager',
          category: 'ضروري',
          desc: 'نظام إدارة العلامات الذي يتيح إدارة علامات التسويق والتحليلات دون تعديل الكود.',
          company: 'Google LLC، 1600 Amphitheatre Parkway، Mountain View، CA 94043، الولايات المتحدة الأمريكية',
          purposes: ['تقديم الخدمة', 'التحليلات', 'إدارة العلامات'],
        },
        {
          name: 'Google Analytics',
          category: 'تحليلي',
          desc: 'خدمة تحليلات الويب التي تتتبع حركة المرور وتُقدّم تقارير عنها لتحسين تجربة المستخدم.',
          company: 'Google LLC، 1600 Amphitheatre Parkway، Mountain View، CA 94043، الولايات المتحدة الأمريكية',
          purposes: ['التحليلات', 'قياس الأداء', 'تحليل سلوك المستخدم'],
        },
        {
          name: 'Meta Pixel',
          category: 'تسويقي',
          desc: 'أداة إعلانية وقياسية تساعد على قياس مدى فعالية الحملات الإعلانية.',
          company: 'Meta Platforms, Inc.، 1 Meta Way، Menlo Park، CA 94025، الولايات المتحدة الأمريكية',
          purposes: ['التسويق', 'استهداف الإعلانات', 'كشف الاحتيال', 'قياس الحملات'],
        },
      ],
      serviceLabels: {
        descLabel: 'وصف الخدمة',
        companyLabel: 'شركة المعالجة',
        purposesLabel: 'أغراض البيانات',
        purposesNote: 'تمثل هذه القائمة أغراض جمع البيانات ومعالجتها.',
      },
      saveSettings: 'حفظ الإعدادات',
      acceptAll: 'قبول الكل',
      poweredBy: 'مدعوم من إدارة موافقة وايت لاين',
    },
  },

  bookingConfirmed: {
    eyebrow: 'تم تأكيد الحجز',
    title: 'حجزك',
    titleAccent: 'مؤكد!',
    subtitle: 'تم استلام دفعتك وتقديم طلب رحلتك بنجاح.',
    bookingReference: 'رقم الحجز',
    statusPayment: 'تم استلام الدفعة',
    statusBooking: 'تم استلام طلب الحجز',
    statusChauffeur: 'تعيين السائق',
    statusFinal: 'التأكيد النهائي',
    statusPending: 'قيد الانتظار',
    noteBody: 'سيراجع فريقنا حجزك وسيرسل تأكيد السائق النهائي إلى بريدك الإلكتروني قريباً.',
    emailMissing: 'لم تستلم البريد الإلكتروني؟',
    emailSpamNote: 'يرجى التحقق من مجلد الرسائل غير المرغوب فيها. إذا لم تستلمه، تواصل معنا عبر واتساب.',
    whatsapp: '‎+966 55 643 1546',
    backHome: 'العودة للرئيسية',
    appTitle: 'حمّل التطبيق',
    appBody: 'تطبيق وايت لاين متوفر الآن على جوجل بلاي. نسخة iOS قريباً.',
    apple: { sub: 'احصل عليه من', main: 'قريباً' },
    google: { sub: 'احصل عليه من', main: 'جوجل بلاي' },
  },

  bookingFailed: {
    eyebrow: 'وايت لاين',
    title: 'فشلت عملية الدفع.',
    titleAccent: 'لم يتم خصم أي مبلغ.',
    subtitle: 'لم نتمكن من معالجة دفعتك. لم يتم تأكيد حجزك.',
    body: 'يرجى المحاولة مجدداً أو التواصل مع فريق الدعم إذا استمرت المشكلة.',
    tryAgain: 'حاول مجدداً',
    contactSupport: 'تواصل مع الدعم',
  },
  loader: {
    label: 'جارٍ تحميل تجربتك',
  },

  socialsPage: {
    hero: {
      label: 'تواصل وتابعنا',
      h1a: 'ابقَ على تواصل',
      h1b: 'مع وايت لاين.',
      sub: 'سواء كان لديك سؤال أو طلب خاص أو تريد ببساطة متابعة آخر أخبارنا — نحن هنا دائماً للمساعدة.',
    },
    channels: {
      label: 'تابع رحلتنا',
      h1: 'قنواتنا الاجتماعية',
      sub: 'ابقَ على تواصل للاطلاع على المستجدات والعروض ونظرة أقرب على تجاربنا الفاخرة.',
      items: [
        { name: 'تويتر',    desc: 'تحديثات وأخبار لحظية',            url: 'https://x.com/whiteline_int' },
        { name: 'فيسبوك',   desc: 'الأخبار والعروض والإعلانات',   url: 'https://www.facebook.com/profile.php?id=61593680866369' },
        { name: 'إنستغرام', desc: 'خلف الكواليس وآخر المستجدات', url: 'https://www.instagram.com/whiteline_global' },
        { name: 'لينكدإن',  desc: 'أخبار الشركة والشراكات',        url: 'https://www.linkedin.com/company/whitelineglobal' },
        { name: 'واتساب',   desc: 'تواصل معنا مباشرةً',            url: 'https://wa.me/966556431546' },
      ],
      gridLabel: 'أكثر من مجرد رحلة',
      gridH1: 'تجربة',
      gridH2: 'متصلة.',
      gridSub1: 'تابع.',
      gridSub2: 'استكشف.',
      gridSub3: 'كن جزءاً من',
      gridSub4: 'رحلتنا.',
      gridInfo1: 'تحديثات',
      gridInfo2: 'عروض',
      gridInfo3: 'مسارات جديدة',
      gridInfo4: 'والمزيد.',
    },
    map: {
      label: 'موقعنا',
      h1: 'زيارة مكتبنا',
      h1b: 'دعنا نخطط لرحلتك القادمة.',
      sub: 'مقرنا في الرياض بالمملكة العربية السعودية ونرحب بزيارتك لمكتبنا أو التواصل معنا عبر الإنترنت.',
      address1: 'وايت لاين',
      address2: 'الطريق الفرعي رقم 4240، حي المروج',
      address3: 'الرياض 12282',
      address4: 'المملكة العربية السعودية',
    },
    help: {
      label: 'أسئلة أو طلبات خاصة؟',
      h1: 'نحن هنا للمساعدة.',
      sub: 'هل لديك خط سير مميز أو طلب مؤسسي أو تحتاج مساعدة؟ فريقنا على بُعد رسالة.',
      btn: 'أرسل لنا رسالة',
    },
  },
}

export type Translations = typeof en

export const translations: Record<LangCode, Translations> = { en, ar }
