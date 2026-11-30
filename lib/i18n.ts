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
      { title: 'City Trip',           desc: 'Point-to-point travel within Riyadh.' },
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
      { title: 'City Trip',           desc: 'Private point-to-point travel within Riyadh — relax or conduct business uninterrupted on a direct, single-city journey.' },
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
    sub: 'Download the White Line Chauffeur Hailing™ app to hail chauffeurs on demand in select cities.',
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
        { label: 'City Trip',           h1a: '',          h1b: 'Point-To-Point', h1c: ' Travel', h2a: 'Within Riyadh',      h2b: '',                      body: 'Move seamlessly across Riyadh in absolute comfort and tranquility. Our City Trip service provides a smooth, private, single-destination journey within an elite luxury vehicle, allowing you to relax, prepare for an upcoming meeting, or conduct confidential business on a direct route across the city.' },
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
        { title: 'Call Us',            value: '+966 55 073 5956',     sub: 'For bookings and immediate assistance' },
        { title: 'Email Us',           value: 'booking@whitelineglobal.com', sub: 'We aim to respond as quickly as possible' },
        { title: 'Support Available',  value: '24/7 Customer Support', sub: 'For active rides and urgent inquiries' },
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
      h1b: 'Travel Within Riyadh',
      sub: 'Experience seamless, point-to-point transportation within Riyadh, meticulously designed for efficiency and elegance. Whether you are heading to a high-stakes corporate briefing, a private appointment, or an evening engagement, your journey remains direct, private, and perfectly timed — entirely within the city.',
      btn1: 'Book City Trip',
      btn2: 'Explore Service',
    },
    overview: {
      label: 'Service Overview',
      h1a: 'Elevating Travel Across Riyadh Through',
      h1b: 'Uncompromised Punctuality',
      h2: '',
      body: 'Getting across Riyadh for a single destination should never be complicated by traffic stress or navigation hurdles. Our City Trip service is engineered to provide direct, point-to-point executive transit within the city that gets you where you need to be with absolute efficiency. By removing the friction of driving and parking, we offer a tranquil, climate-controlled cabin where you can relax, review your notes, or prepare mentally for your upcoming engagement, arriving completely composed and on time.',
    },
    steps: {
      label: 'Precision Logistics',
      h1a: 'A Effortless',
      h1b: 'Four-Step Journey',
      h2: 'Designed For Peace Of Mind',
      sub: 'Every journey is different. What remains consistent is the experience our passengers receive — professional chauffeurs, dependable service, premium vehicles and the comfort of knowing everything is taken care of.',
      items: [
        { num: '01', title: 'Effortless Booking', desc: 'Secure your vehicle seamlessly through our intuitive platform or digital app by simply entering your pickup point, schedule, and destination details within Riyadh to confirm your reservation instantly.' },
        { num: '02', title: 'Proactive Dispatch', desc: 'Our dispatch system continuously tracks your chauffeur in real time, ensuring a punctual arrival at your exact pickup point across Riyadh, with live status updates sent straight to your phone.' },
        { num: '03', title: 'Doorstep Welcome', desc: 'Step outside and into expert care as your vetted, professional chauffeur greets you at your exact pickup point, ready to assist with any bags or belongings.' },
        { num: '04', title: 'Tranquil Transit', desc: 'Relax or catch up on work within a private, climate-controlled luxury sanctuary as your chauffeur navigates the optimal route directly across the city to your destination.' },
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
        { title: 'Non-Stop City Transit', desc: 'Travel directly from your exact origin to your destination within Riyadh without any unnecessary detours or intermediate stops.' },
        { title: 'Timely Schedule Execution', desc: 'Arrive at your corporate meetings or private appointments strictly on time, supported by advanced route planning across the city.' },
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
          a: 'Yes, subject to chauffeur availability. Most City Trip bookings within Riyadh can be confirmed within minutes through the app or website — no advance notice required.',
        },
        {
          q: 'How is my City Trip fare calculated?',
          a: 'Your fare is calculated based on the distance and estimated time between your pickup and drop-off points within Riyadh, plus any applicable tolls. The full fare is shown upfront before you confirm your booking — no surprise charges.',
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
      sub: 'At White Line, we deeply value your privacy and are committed to safeguarding the personal and professional information you entrust to us. This Privacy Policy outlines how we collect, use, disclose, and protect your data when you interact with our executive transport platforms, applications, and services.',
    },
    effectiveDate: 'Effective Date: August 17, 2026',
    copyright: 'White Line. All rights reserved.',
    intro: 'At White Line ("White Line," "we," "us," or "our"), we are committed to protecting your privacy and safeguarding the personal and professional information you entrust to us. This Privacy Policy explains how we collect, use, process, store, disclose, and protect your information when you access or use our website, mobile applications, customer portals, corporate/B2B platforms, and luxury chauffeur and ride-hailing services (collectively, the "Services"). By accessing or using our Services, you acknowledge that you have read and understood this Privacy Policy. If you do not agree with the practices described in this Privacy Policy, please discontinue use of our Services.',
    sections: [
      {
        title: '1. Information We Collect',
        body: 'We may collect different categories of information, depending on how you interact with White Line, including when you create an account, book a ride, request customer support, use our website or mobile application, or communicate with us.',
        subsections: [
          {
            title: '1.1 Personal Information',
            body: 'When you create an account, make a booking, or otherwise interact with our Services, we may collect:',
            items: ['Full name', 'Email address', 'Phone number', 'Residential or business address', 'Account login and profile information', 'Date of birth or other identification information where required for service verification', 'Communication preferences', 'Information provided when contacting customer support'],
          },
          {
            title: '1.2 Booking and Transportation Information',
            body: 'To provide our chauffeur and transportation services, we may collect information associated with your bookings, including:',
            items: ['Pickup and drop-off locations', 'Pickup and drop-off times', 'Travel dates', 'Booking history', 'Passenger information', 'Number of passengers', 'Special transportation requests', 'Chauffeur or vehicle preferences', 'Flight information when provided for airport transfers', 'Additional instructions provided during the booking process', 'Information relating to ride cancellations, modifications, or disputes'],
          },
          {
            title: '1.3 Location Information',
            body: 'Because White Line provides chauffeur and ride-hailing services, location information is an important part of our Services. Depending on the features you use and the permissions you provide, we may collect precise location information, including:',
            items: ['Pickup location', 'Drop-off location', 'Current or approximate device location', 'Vehicle location while a ride is in progress', 'Route and trip information', 'Location information associated with booking and dispatch activities'],
            footer: 'Location information may be used to match passengers with available chauffeurs, facilitate pickups and drop-offs, monitor active trips, improve routing, provide customer support, and enhance the safety and reliability of our Services. You may be able to control certain location permissions through your device settings. However, disabling location services may affect your ability to use certain features of our Services.',
          },
          {
            title: '1.4 Payment and Billing Information',
            body: 'When you make a payment for our Services, we may collect information necessary to process and manage your transaction, such as:',
            items: ['Billing name', 'Billing address', 'Payment method', 'Transaction amount', 'Transaction date and time', 'Payment status', 'Invoice and receipt information'],
            footer: 'Credit and debit card information may be processed through third-party payment processors and certified payment gateways. White Line does not store complete payment card information on its own systems where such information can be securely processed by our authorized payment providers.',
          },
          {
            title: '1.5 Corporate and B2B Information',
            body: 'If you use our corporate transportation services or B2B portal, we may collect additional business-related information, including:',
            items: ['Company name', 'Business address', 'Corporate account information', 'Authorized personal details', 'Employee or passenger information', 'Business email addresses', 'Billing and invoicing information', 'Corporate travel preferences', 'Booking and transportation history', 'Account administrators and authorized users'],
            footer: 'Corporate customers are responsible for ensuring that they have the appropriate authority and permissions to provide personal information to White Line on behalf of their employees, customers, or other authorized passengers.',
          },
          {
            title: '1.6 Communications and Support Information',
            body: 'When you contact White Line, we may collect information contained in your communications, including:',
            items: ['Emails', 'Customer support requests', 'Chat messages', 'Phone or other communications', 'Feedback', 'Complaints', 'Service-related inquiries', 'Information you voluntarily provide to our support team'],
            footer: 'We use this information to respond to your requests, investigate issues, improve our Services, and maintain appropriate records of customer interactions.',
          },
          {
            title: '1.7 Device and Technical Information',
            body: 'When you access our website or applications, certain technical information may be collected automatically, including:',
            items: ['IP address', 'Browser type and version', 'Operating system', 'Device type', 'Device identifiers', 'Language preferences', 'Time zone', 'Access dates and times', 'Referring and exit pages', 'Application usage information', 'Diagnostic and performance information'],
            footer: 'This information helps us operate and improve our servers, troubleshoot, and enhance the overall performance and security of our Services.',
          },
        ],
      },
      {
        title: '2. How We Use Your Information',
        body: 'We use the information we collect to provide, maintain, and improve our Services, and to fulfill our obligations to you. Specifically, we may use your information to:',
        subsections: [
          {
            title: '',
            body: '',
            items: ['Process and manage your bookings and reservations', 'Dispatch and coordinate chauffeur services', 'Facilitate real-time trip tracking and navigation', 'Process payments and send invoices or receipts', 'Communicate with you about your bookings, account, or inquiries', 'Send service-related notifications and updates', 'Provide customer support and resolve disputes', 'Verify your identity and maintain account security', 'Comply with applicable laws and regulatory requirements', 'Detect, investigate, and prevent fraud or unauthorized activity', 'Improve the functionality, safety, and quality of our Services', 'Conduct internal analytics, research, and service development', 'Personalize your experience based on your preferences and usage history', 'Manage our corporate and B2B client relationships'],
          },
        ],
      },
      {
        title: '3. Sharing of Information',
        body: 'We do not sell your personal information. We may share your information in the following limited circumstances:',
        subsections: [
          {
            title: '3.1 With Chauffeurs and Service Partners',
            body: 'We share relevant booking and contact information with the chauffeur assigned to your trip to facilitate pickup, navigation, and service delivery.',
            items: [],
          },
          {
            title: '3.2 With Third-Party Service Providers',
            body: 'We engage trusted third-party vendors to assist in operating our platform, including payment processors, cloud infrastructure providers, communication platforms, mapping and navigation services, and customer support tools. These providers are contractually obligated to protect your information and use it only for the purposes we specify.',
            items: [],
          },
          {
            title: '3.3 With Corporate Account Administrators',
            body: 'If your account is linked to a corporate or B2B account, the authorized administrator of that account may have access to your booking history, travel activity, and related billing information.',
            items: [],
          },
          {
            title: '3.4 For Legal Compliance and Safety',
            body: 'We may disclose your information when required by law, court order, or governmental authority, or when we believe disclosure is necessary to protect the rights, property, or safety of White Line, our users, chauffeurs, or the public.',
            items: [],
          },
          {
            title: '3.5 Business Transfers',
            body: 'In the event of a merger, acquisition, restructuring, or sale of assets, your information may be transferred as part of the transaction. We will notify you of any such change and ensure continued protection of your information.',
            items: [],
          },
        ],
      },
      {
        title: '4. Data Retention',
        body: 'We retain your personal information for as long as necessary to provide our Services, comply with legal obligations, resolve disputes, and enforce our agreements. When your information is no longer required, we will securely delete or anonymize it in accordance with our data retention policies.',
        subsections: [],
      },
      {
        title: '5. Data Security',
        body: 'We implement industry-standard technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. These measures include encryption of data in transit and at rest, access controls, and regular security assessments. While we take reasonable precautions, no method of transmission over the internet or electronic storage is completely secure.',
        subsections: [],
      },
      {
        title: '6. Your Rights and Choices',
        body: 'Depending on your jurisdiction, you may have the following rights with respect to your personal information:',
        subsections: [
          {
            title: '',
            body: '',
            items: ['The right to access and receive a copy of the information we hold about you', 'The right to correct or update inaccurate or incomplete information', 'The right to request deletion of your personal information, subject to applicable legal requirements', 'The right to withdraw consent where processing is based on your consent', 'The right to restrict or object to certain processing activities', 'The right to data portability', 'The right to lodge a complaint with a relevant data protection authority'],
            footer: 'To exercise any of these rights, please contact us using the details provided in Section 9. We will respond to your request in accordance with applicable data protection laws.',
          },
        ],
      },
      {
        title: '7. Cookies and Tracking Technologies',
        body: 'Our website and applications may use cookies, web beacons, and similar tracking technologies to enhance functionality, analyze usage patterns, and personalize your experience. You may manage your cookie preferences through your browser settings or our cookie consent tool. Disabling certain cookies may limit some features of our Services.',
        subsections: [],
      },
      {
        title: '8. Children\'s Privacy',
        body: 'Our Services are not directed to individuals under the age of 18. We do not knowingly collect personal information from minors. If you believe we have inadvertently collected information from a minor, please contact us and we will promptly delete such information.',
        subsections: [],
      },
      {
        title: '9. Contact Us',
        body: 'If you have any questions, concerns, or requests regarding this Privacy Policy or the handling of your personal information, please contact our Privacy Team at:',
        subsections: [
          {
            title: '',
            body: '',
            items: ['White Line', 'Email: booking@whitelineglobal.com', 'Phone: +966 55 073 5956', 'Address: Riyadh, Kingdom of Saudi Arabia'],
          },
        ],
      },
      {
        title: '10. Updates to This Policy',
        body: 'We may update this Privacy Policy from time to time to reflect changes in our practices, legal requirements, or Service offerings. When we make material changes, we will notify you by updating the effective date at the top of this page and, where appropriate, providing additional notice through the application or email. Your continued use of our Services following such changes constitutes your acceptance of the updated policy.',
        subsections: [],
      },
    ],
  },

  termsPage: {
    hero: {
      h1a: 'Terms',
      h1b: '& Conditions',
      sub: 'Welcome to White Line. By accessing our platform, booking our executive transport services, or interacting with our digital applications, you agree to comply with and be bound by these Terms & Conditions. Please review them carefully before utilizing our services.',
    },
    effectiveDate: 'Effective Date: August 17, 2026',
    copyright: 'White Line. All rights reserved.',
    intro: 'These Terms & Conditions ("Terms") constitute a legally binding agreement between you ("User," "you," or "your") and White Line Transportation ("White Line," "we," "us," or "our"). By accessing or using any part of our platform, mobile applications, corporate portals, or requesting any of our chauffeur or transportation services, you acknowledge that you have read, understood, and agree to be bound by these Terms. If you do not agree, please discontinue use immediately.',
    sections: [
      {
        title: '1. Acceptance of Terms',
        body: 'By creating an account, making a booking, or using any White Line service, you confirm that you are at least 18 years of age, have the legal capacity to enter into a binding agreement, and accept these Terms in full. If you are using our services on behalf of a company or organization, you represent that you have the authority to bind that entity to these Terms.',
        subsections: [],
      },
      {
        title: '2. Services Provided',
        body: 'White Line offers premium chauffeur and executive transportation services, including but not limited to:',
        subsections: [
          {
            title: '',
            body: '',
            items: ['Airport Transfer — Arrivals, departures, and flight-tracked pickups', 'One-Way Ride — Point-to-point urban transportation', 'Hourly Chauffeur — Dedicated driver service billed by the hour', 'City Trip — Intercity executive travel', 'Day Service — Full-day dedicated vehicle and driver'],
            footer: 'All services are subject to availability, pricing, and the specific terms communicated at the time of booking. White Line reserves the right to modify, suspend, or discontinue any service at any time without prior notice.',
          },
        ],
      },
      {
        title: '3. Service Terms',
        body: 'This section explains how advance booking works, how and when a booking is confirmed, and when the service will be provided.',
        subsections: [
          {
            title: '3.1 Booking Process',
            body: 'Bookings may be made through our website, our mobile application, or by contacting our concierge team directly. Before you submit a booking, the fare for your selected trip and vehicle is calculated and displayed for your review, and you will be asked to complete payment through our secure payment gateway. We reserve the right to decline any booking request at our sole discretion.',
            items: [],
          },
          {
            title: '3.2 Advance Booking Requirements',
            body: 'All bookings are made in advance for a scheduled date and time, subject to the following requirements:',
            items: [
              'Minimum notice: the requested pickup time must be at least 2 hours from the time you make the booking, for every service type.',
              'Airport Transfer: a valid flight number is required so that we can track your flight and schedule your pickup.',
              'Hourly Chauffeur: bookings are made for a 2-hour minimum duration. For longer needs, please choose a Half Day or Full Day booking.',
              'City Trip: available within Riyadh.',
              'One-Way Ride (city to city): pickup is from Riyadh, with destinations including Dammam, Al Khobar, Jeddah, Makkah, Madinah, Taif, Al Ahsa, Al Ula, Al Kharj, and Al Qasim.',
              'Airport Transfers are available at Riyadh, Jeddah, Dammam, and Madinah airports.',
            ],
            footer: 'All bookings remain subject to vehicle and chauffeur availability.',
          },
          {
            title: '3.3 Booking Confirmation',
            body: 'After you submit a booking, we will record your request and our team will review it. Your booking is confirmed only when you receive a confirmation from White Line at the email address you provided. Until then, your request is treated as pending. You can follow the status of your booking at any time under My Journeys, where it progresses through Awaiting Driver, Driver Assigned, and Confirmed. If you have not received a confirmation and your pickup time is approaching, please contact us using the details in Section 13.',
            items: [],
          },
          {
            title: '3.4 When the Service Will Be Provided',
            body: 'Once your booking is confirmed, White Line will provide the service on the date and time and at the pickup location stated in your booking. A chauffeur and vehicle are assigned to your booking by our operations team, and you can follow the progress of your trip under My Journeys as it moves through Driver Assigned, En Route, Driver Arrived, and In Progress. The service ends when you reach your destination or when the booked duration is completed. Additional waiting time, route changes, or extra stops are handled as described in Section 4.1.',
            items: [],
          },
          {
            title: '3.5 Accuracy of Information',
            body: 'You are responsible for providing accurate and complete information when making a booking, including pickup and drop-off locations, travel dates, passenger count, and any special requirements. White Line shall not be liable for service failures resulting from inaccurate information provided by the user.',
            items: [],
          },
          {
            title: '3.6 Booking Modifications',
            body: 'Modifications to confirmed bookings must be requested by contacting support. Changes are subject to availability and may result in fare adjustments. White Line will communicate any pricing changes transparently before they are applied.',
            items: [],
          },
        ],
      },
      {
        title: '4. Pricing & Payment',
        body: '',
        subsections: [
          {
            title: '4.1 Fares',
            body: 'All fares are quoted in the applicable local currency and are inclusive of applicable taxes unless otherwise stated. Quoted fares include standard route charges and, where specified, airport fees and tolls. Waiting time charges, route deviations, or additional stops may result in supplementary charges communicated to the user.',
            items: [],
          },
          {
            title: '4.2 Payment Methods',
            body: 'White Line accepts payments through approved methods including credit and debit cards, digital wallets, and corporate invoicing for authorized accounts. Accepted payment methods include Visa, Mastercard, mada, and Apple Pay, processed through our secure payment gateway. Payment is due at the time of booking or as otherwise agreed for corporate accounts.',
            items: [],
          },
          {
            title: '4.3 Corporate & B2B Billing',
            body: 'Approved corporate clients may be issued monthly invoices in accordance with their account agreements. Corporate accounts are subject to credit limits and payment terms outlined in their individual service agreements.',
            items: [],
          },
        ],
      },
      {
        title: '5. Cancellation & Refund Policy',
        body: '',
        subsections: [
          {
            title: '5.1 User Cancellations',
            body: 'Cancellation fees are applied based on notice given before the scheduled pickup time:',
            items: (cutoff: number) => [
              `More than ${cutoff} ${cutoff === 1 ? 'hour' : 'hours'} before pickup — eligible for a 100% full refund.`,
              '2 to 4 hours before pickup — eligible for a 50% partial refund.',
              'Less than 2 hours before pickup — no refund (non-refundable notice period).',
              'No-show or cancellation after the service has started — full fare will be charged.',
            ],
          },
          {
            title: '5.2 White Line Cancellations',
            body: 'In rare circumstances where White Line must cancel a confirmed booking due to operational constraints, force majeure, or safety concerns, we will notify the user as soon as possible and offer either a full refund or rebooking at no additional charge.',
            items: [],
          },
          {
            title: '5.3 Refunds',
            body: 'Eligible refunds will be processed to the original payment method within 7 business days, subject to the policies of the relevant payment provider. White Line is not responsible for delays caused by third-party payment processors.',
            items: [],
          },
        ],
      },
      {
        title: '6. User Conduct & Responsibilities',
        body: 'When using White Line services, you agree to:',
        subsections: [
          {
            title: '',
            body: '',
            items: ['Treat all White Line chauffeurs and staff with dignity and respect', 'Not engage in any illegal, abusive, or threatening behavior inside or outside the vehicle', 'Not consume alcohol or controlled substances inside the vehicle unless explicitly permitted', 'Not smoke or vape inside any White Line vehicle', 'Ensure all passengers in your booking comply with these conduct standards', 'Compensate White Line for any damage caused to the vehicle by you or your party', 'Comply with all applicable laws, regulations, and local ordinances during your journey'],
            footer: 'White Line reserves the right to terminate a journey and refuse future service to any user who violates these conduct standards.',
          },
        ],
      },
      {
        title: '7. Chauffeur Conduct & Standards',
        body: 'All White Line chauffeurs are professionally trained, background-checked, and held to strict service standards. Our chauffeurs are committed to punctuality, discretion, and delivering a premium passenger experience. White Line continuously monitors chauffeur performance through passenger feedback and internal quality reviews.',
        subsections: [],
      },
      {
        title: '8. Limitation of Liability',
        body: '',
        subsections: [
          {
            title: '8.1 Service Disruptions',
            body: 'White Line shall not be liable for delays, cancellations, or service interruptions caused by circumstances beyond our reasonable control, including but not limited to traffic conditions, road closures, severe weather, acts of God, or third-party service failures.',
            items: [],
          },
          {
            title: '8.2 Indirect Damages',
            body: 'To the fullest extent permitted by applicable law, White Line shall not be liable for any indirect, incidental, consequential, or punitive damages arising from your use of our services, including loss of business opportunities, missed flights or appointments, or similar consequential losses.',
            items: [],
          },
          {
            title: '8.3 Maximum Liability',
            body: "White Line's total liability to you for any claim arising from or related to our services shall not exceed the amount paid by you for the specific booking giving rise to the claim.",
            items: [],
          },
        ],
      },
      {
        title: '9. Intellectual Property',
        body: 'All content on the White Line platform, including but not limited to logos, trademarks, design elements, text, images, and software, is the exclusive property of White Line Transportation and is protected by applicable intellectual property laws. You may not reproduce, distribute, or create derivative works from any White Line content without express written permission.',
        subsections: [],
      },
      {
        title: '10. Privacy',
        body: 'Your use of White Line services is also governed by our Privacy Policy, which is incorporated into these Terms by reference. By using our services, you consent to the collection, use, and sharing of your information as described in the Privacy Policy.',
        subsections: [],
      },
      {
        title: '11. Governing Law & Dispute Resolution',
        body: 'These Terms shall be governed by and construed in accordance with the laws of the Kingdom of Saudi Arabia. Any dispute arising out of or in connection with these Terms shall first be subject to good-faith negotiation. If unresolved, disputes shall be submitted to the competent courts of Riyadh, Kingdom of Saudi Arabia.',
        subsections: [],
      },
      {
        title: '12. Amendments',
        body: 'White Line reserves the right to update or modify these Terms at any time. Changes will be communicated by updating the effective date at the top of this page. Your continued use of our services following any amendment constitutes your acceptance of the revised Terms.',
        subsections: [],
      },
      {
        title: '13. Contact Us',
        body: 'If you have any questions or concerns regarding these Terms & Conditions, please contact us at:',
        subsections: [
          {
            title: '',
            body: '',
            items: ['White Line', 'Email: booking@whitelineglobal.com', 'Phone: +966 55 073 5956', 'Address: Riyadh, Kingdom of Saudi Arabia'],
          },
        ],
      },
    ],
  },

  cancellationPolicy: {
    title: 'Cancellation Policy',
    intro: 'Cancellation is allowed at any time. Refund and charges will be applied according to our cancellation policy.',
    tiers: (cutoff: number) => [
      { heading: `More than ${cutoff} ${cutoff === 1 ? 'hour' : 'hours'} before pickup`, sub: 'Eligible for a 100% full refund.' },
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
    whatsapp: '+966 55 073 5956',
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
        { name: 'WhatsApp',  desc: 'Connect with us directly',          url: 'https://wa.me/966550735956' },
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
      { title: 'رحلة المدن',       desc: 'تنقل من نقطة لأخرى داخل الرياض.' },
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
      { title: 'رحلة المدن',    desc: 'رحلة خاصة من نقطة إلى نقطة داخل الرياض — استرخِ أو أنجز أعمالك دون انقطاع في رحلة مباشرة داخل المدينة.' },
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
    sub: 'حمّل تطبيق وايت لاين للطلب الفوري للسائقين في المدن المتاحة.',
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
        { label: 'رحلة المدن',     h1a: '',               h1b: 'رحلة مباشرة',    h1c: ' داخل الرياض', h2a: 'من نقطة إلى نقطة',    h2b: '',                     body: 'تنقّل بسلاسة داخل الرياض في راحة وهدوء تامَّين. توفر خدمة رحلة المدن لدينا بيئة خاصة سلسة إلى وجهة واحدة داخل مركبة فاخرة، تتيح لك الاسترخاء والتحضير لاجتماعك القادم أو إجراء أعمالك السرية في رحلة مباشرة عبر المدينة.' },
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
        { title: 'اتصل بنا',    value: '+966 55 073 5956',     sub: 'للحجوزات والمساعدة الفورية' },
        { title: 'راسلنا',      value: 'booking@whitelineglobal.com', sub: 'نسعى للرد بأسرع وقت ممكن' },
        { title: 'الدعم متاح', value: 'دعم العملاء ٢٤/٧',       sub: 'للرحلات الجارية والاستفسارات العاجلة' },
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
      h1b: 'داخل الرياض',
      sub: 'استمتع بتنقل سلس من نقطة إلى نقطة داخل الرياض، مصمم بعناية للكفاءة والأناقة. سواء كنت متجهاً إلى اجتماع مؤسسي مهم أو موعد خاص أو مناسبة مسائية، تبقى رحلتك مباشرة وخاصة ومنضبطة التوقيت — داخل حدود المدينة بالكامل.',
      btn1: 'احجز رحلة المدن',
      btn2: 'استكشف الخدمة',
    },
    overview: {
      label: 'نظرة عامة على الخدمة',
      h1a: 'الارتقاء بالتنقل داخل الرياض عبر',
      h1b: 'التزام كامل بالمواعيد',
      h2: '',
      body: 'لا ينبغي أن يصبح التنقل داخل الرياض إلى وجهة واحدة معقداً بسبب ضغط المرور أو تحديات الملاحة. صُممت خدمة رحلة المدن لتوفير نقل تنفيذي مباشر من نقطة إلى نقطة داخل المدينة يوصلك إلى وجهتك بكفاءة مطلقة. ومن خلال إزالة عناء القيادة والبحث عن مواقف، نوفر لك مقصورة هادئة ومكيّفة يمكنك فيها الاسترخاء أو مراجعة ملاحظاتك أو الاستعداد ذهنياً لموعدك القادم، لتصل بكامل هدوئك وفي الوقت المحدد.',
    },
    steps: {
      label: 'دقة لوجستية',
      h1a: 'رحلة سلسة',
      h1b: 'من أربع خطوات',
      h2: 'مصممة لراحة البال',
      sub: 'كل رحلة مختلفة. ما يبقى ثابتاً هو التجربة التي يحصل عليها ركابنا — سائقون محترفون وخدمة موثوقة ومركبات فاخرة وراحة البال بأن كل شيء في أيدٍ أمينة.',
      items: [
        { num: '٠١', title: 'حجز سلس', desc: 'احجز مركبتك بسهولة عبر منصتنا الذكية أو تطبيقنا الرقمي بمجرد إدخال نقطة الانطلاق والجدول الزمني وتفاصيل الوجهة داخل الرياض لتأكيد حجزك فوراً.' },
        { num: '٠٢', title: 'متابعة استباقية', desc: 'يتابع نظام الإرسال لدينا موقع سائقك لحظياً، ويضمن وصوله في الوقت المحدد إلى نقطة الانطلاق الدقيقة في أي مكان داخل الرياض، مع تحديثات فورية تصلك على هاتفك.' },
        { num: '٠٣', title: 'استقبال عند الباب', desc: 'اخرج لتجد سائقاً محترفاً ومدرباً بانتظارك عند نقطة الانطلاق الدقيقة، وجاهزاً لمساعدتك بأمتعتك أو مقتنياتك.' },
        { num: '٠٤', title: 'رحلة هادئة', desc: 'استرخِ أو تابع عملك في مقصورة فاخرة خاصة ومُكيَّفة بينما يسلك سائقك المسار الأمثل مباشرةً عبر المدينة إلى وجهتك.' },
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
        { title: 'تنقل داخل المدينة دون توقف', desc: 'انتقل مباشرة من نقطة انطلاقك الدقيقة إلى وجهتك داخل الرياض دون أي التفافات غير ضرورية أو محطات وسيطة.' },
        { title: 'تنفيذ دقيق للمواعيد', desc: 'صل إلى اجتماعاتك المؤسسية أو مواعيدك الخاصة في الوقت المحدد، بدعم من تخطيط متقدم للمسارات داخل المدينة.' },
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
          a: 'نعم، وفقاً لتوفر السائقين. يمكن تأكيد معظم حجوزات رحلة المدن داخل الرياض خلال دقائق عبر التطبيق أو الموقع — دون الحاجة لإشعار مسبق.',
        },
        {
          q: 'كيف تُحتسب أجرة رحلة المدن؟',
          a: 'تُحتسب الأجرة بناءً على المسافة والوقت التقديري بين نقطتي الانطلاق والوصول داخل الرياض، بالإضافة إلى أي رسوم عبور مطبّقة. تظهر الأجرة كاملة قبل تأكيد حجزك — دون أي رسوم مفاجئة.',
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
      sub: 'في وايت لاين، نُولي خصوصيتك أهمية قصوى ونلتزم بحماية معلوماتك الشخصية والمهنية التي تعهد بها إلينا. توضح سياسة الخصوصية هذه كيفية جمعنا لبياناتك واستخدامها والإفصاح عنها وحمايتها عند تعاملك مع منصاتنا وتطبيقاتنا وخدمات النقل الفاخرة.',
    },
    effectiveDate: 'تاريخ السريان: 17 أغسطس 2026',
    copyright: 'وايت لاين. جميع الحقوق محفوظة.',
    intro: 'في وايت لاين، نلتزم بحماية خصوصيتك وصون المعلومات الشخصية والمهنية التي تعهد بها إلينا. تشرح سياسة الخصوصية هذه كيفية جمعنا لمعلوماتك واستخدامها ومعالجتها وتخزينها والإفصاح عنها وحمايتها عند وصولك إلى خدماتنا أو استخدامها، بما يشمل الموقع الإلكتروني والتطبيقات ومنصات B2B وخدمات التوصيل الفاخرة.',
    sections: [
      {
        title: '1. المعلومات التي نجمعها',
        body: 'قد نجمع فئات مختلفة من المعلومات وفقاً لطريقة تفاعلك مع وايت لاين، بما يشمل إنشاء الحساب وحجز الرحلات وطلب الدعم واستخدام الموقع أو التطبيق.',
        subsections: [
          { title: '1.1 المعلومات الشخصية', body: 'عند إنشاء حساب أو إجراء حجز أو التفاعل مع خدماتنا، قد نجمع:', items: ['الاسم الكامل', 'عنوان البريد الإلكتروني', 'رقم الهاتف', 'العنوان السكني أو التجاري', 'بيانات تسجيل الدخول وملف الحساب', 'تاريخ الميلاد أو معلومات التحقق من الهوية', 'تفضيلات التواصل', 'المعلومات المقدمة عند التواصل مع خدمة العملاء'] },
          { title: '1.2 معلومات الحجز والنقل', body: 'لتقديم خدمات النقل، قد نجمع:', items: ['مواقع الاستلام والتسليم', 'أوقات الاستلام والتسليم', 'تواريخ السفر', 'سجل الحجوزات', 'معلومات الركاب', 'عدد الركاب', 'طلبات النقل الخاصة', 'تفضيلات السائق أو المركبة', 'معلومات الرحلة الجوية عند الطلب', 'تعليمات إضافية أثناء الحجز', 'معلومات الإلغاء أو التعديل أو النزاعات'] },
          { title: '1.3 معلومات الموقع الجغرافي', body: 'نظراً لطبيعة خدمات التوصيل، تُعدّ معلومات الموقع جزءاً أساسياً من خدماتنا. قد نجمع:', items: ['موقع الاستلام', 'موقع التسليم', 'الموقع التقريبي للجهاز', 'موقع المركبة أثناء الرحلة', 'معلومات المسار والرحلة', 'معلومات الموقع المرتبطة بالحجز والإرسال'], footer: 'قد تُستخدم معلومات الموقع لمطابقة الركاب مع السائقين وتحسين التوجيه وتعزيز سلامة الخدمة. يمكنك التحكم في أذونات الموقع عبر إعدادات جهازك.' },
          { title: '1.4 معلومات الدفع والفواتير', body: 'عند إجراء الدفع، قد نجمع:', items: ['اسم الفاتورة', 'عنوان الفاتورة', 'طريقة الدفع', 'مبلغ المعاملة', 'تاريخ ووقت المعاملة', 'حالة الدفع', 'الفواتير والإيصالات'], footer: 'قد تُعالج معلومات البطاقة عبر مزودي دفع خارجيين معتمدين. لا تخزّن وايت لاين بيانات البطاقة الكاملة على أنظمتها الخاصة.' },
          { title: '1.5 معلومات الشركات وB2B', body: 'إذا كنت تستخدم خدماتنا المؤسسية، قد نجمع:', items: ['اسم الشركة', 'عنوان العمل', 'معلومات الحساب المؤسسي', 'بيانات الشخص المفوض', 'معلومات الموظفين أو الركاب', 'عناوين البريد الإلكتروني التجارية', 'معلومات الفواتير', 'تفضيلات السفر المؤسسي', 'سجل الحجوزات', 'المسؤولون والمستخدمون المعتمدون'], footer: 'يتحمل العملاء المؤسسيون مسؤولية الحصول على الصلاحيات اللازمة لمشاركة بيانات موظفيهم مع وايت لاين.' },
          { title: '1.6 معلومات التواصل والدعم', body: 'عند تواصلك مع وايت لاين، قد نجمع:', items: ['الرسائل الإلكترونية', 'طلبات الدعم', 'رسائل الدردشة', 'المكالمات الهاتفية', 'الملاحظات والشكاوى', 'الاستفسارات المتعلقة بالخدمة', 'المعلومات التي تقدمها طوعاً لفريق الدعم'], footer: 'نستخدم هذه المعلومات للرد على طلباتك والتحقيق في المشكلات وتحسين الخدمات.' },
          { title: '1.7 معلومات الجهاز والتقنية', body: 'عند استخدام الموقع أو التطبيق، قد يُجمع تلقائياً:', items: ['عنوان IP', 'نوع وإصدار المتصفح', 'نظام التشغيل', 'نوع الجهاز', 'معرّفات الجهاز', 'تفضيلات اللغة', 'المنطقة الزمنية', 'تواريخ وأوقات الوصول', 'الصفحات المرجعية وصفحات الخروج', 'معلومات استخدام التطبيق', 'معلومات التشخيص والأداء'], footer: 'تساعدنا هذه المعلومات في تشغيل خوادمنا وتحسين أداء وأمن خدماتنا.' },
        ],
      },
      { title: '2. كيف نستخدم معلوماتك', body: 'نستخدم المعلومات التي نجمعها لتقديم خدماتنا وصيانتها وتحسينها، بما يشمل:', subsections: [{ title: '', body: '', items: ['معالجة وإدارة الحجوزات', 'إرسال وتنسيق خدمات السائق', 'تتبع الرحلات في الوقت الفعلي', 'معالجة المدفوعات وإرسال الإيصالات', 'التواصل بشأن الحجوزات والحساب', 'إرسال إشعارات الخدمة', 'تقديم دعم العملاء وحل النزاعات', 'التحقق من الهوية وأمان الحساب', 'الامتثال للمتطلبات القانونية', 'الكشف عن الاحتيال ومنعه', 'تحسين وظائف الخدمات وجودتها', 'إجراء التحليلات الداخلية وتطوير الخدمات', 'تخصيص تجربتك وفق تفضيلاتك', 'إدارة العلاقات مع العملاء المؤسسيين'] }] },
      { title: '3. مشاركة المعلومات', body: 'لا نبيع معلوماتك الشخصية. قد نشارك معلوماتك في الحالات المحدودة التالية:', subsections: [
        { title: '3.1 مع السائقين وشركاء الخدمة', body: 'نشارك معلومات الحجز والتواصل الضرورية مع السائق المعين لرحلتك لتسهيل الاستلام والتوصيل.', items: [] },
        { title: '3.2 مع مزودي الخدمات الخارجيين', body: 'نتعاون مع جهات خارجية موثوقة لتشغيل منصتنا، بما يشمل معالجة المدفوعات والبنية التحتية السحابية وخدمات التواصل والخرائط. هذه الجهات ملزمة تعاقدياً بحماية معلوماتك.', items: [] },
        { title: '3.3 مع مسؤولي الحسابات المؤسسية', body: 'إذا كان حسابك مرتبطاً بحساب مؤسسي، يحق للمسؤول المعتمد الاطلاع على سجل حجوزاتك ونشاط سفرك وبيانات الفواتير.', items: [] },
        { title: '3.4 للامتثال القانوني والسلامة', body: 'قد نكشف عن معلوماتك عند الاقتضاء القانوني أو لحماية حقوق وسلامة وايت لاين ومستخدميها وسائقيها والعامة.', items: [] },
        { title: '3.5 عمليات نقل الأعمال', body: 'في حالة الاندماج أو الاستحواذ أو بيع الأصول، قد تُنقل معلوماتك كجزء من الصفقة مع ضمان استمرار حمايتها.', items: [] },
      ]},
      { title: '4. الاحتفاظ بالبيانات', body: 'نحتفظ بمعلوماتك الشخصية طالما كان ذلك ضرورياً لتقديم خدماتنا والامتثال للالتزامات القانونية وحل النزاعات وإنفاذ اتفاقياتنا. عند انتهاء الحاجة إليها، نقوم بحذفها أو إخفاء هويتها بأمان.', subsections: [] },
      { title: '5. أمان البيانات', body: 'نطبّق تدابير تقنية وتنظيمية وفق أفضل المعايير الصناعية لحماية معلوماتك من الوصول غير المصرح به أو التغيير أو الإفصاح أو التدمير، بما يشمل تشفير البيانات أثناء النقل وفي وضع الراحة وضوابط الوصول وتقييمات الأمان الدورية.', subsections: [] },
      { title: '6. حقوقك وخياراتك', body: 'وفقاً لولايتك القضائية، قد تتمتع بالحقوق التالية:', subsections: [{ title: '', body: '', items: ['الحق في الوصول إلى نسخة من معلوماتك', 'الحق في تصحيح المعلومات غير الدقيقة', 'الحق في طلب حذف بياناتك وفق المتطلبات القانونية', 'الحق في سحب موافقتك', 'الحق في تقييد المعالجة أو الاعتراض عليها', 'الحق في نقل البيانات', 'الحق في تقديم شكوى إلى هيئة حماية البيانات'], footer: 'للممارسة أي من هذه الحقوق، يرجى التواصل معنا عبر التفاصيل الواردة في القسم التاسع.' }] },
      { title: '7. ملفات تعريف الارتباط وتقنيات التتبع', body: 'قد يستخدم موقعنا وتطبيقاتنا ملفات تعريف الارتباط وإشارات الويب وتقنيات التتبع المماثلة لتعزيز الوظائف وتحليل أنماط الاستخدام وتخصيص تجربتك. يمكنك إدارة تفضيلات ملفات تعريف الارتباط من خلال إعدادات متصفحك.', subsections: [] },
      { title: '8. خصوصية الأطفال', body: 'خدماتنا غير موجهة للأفراد دون سن 18 عاماً. إذا اعتقدت أننا جمعنا معلومات من قاصر عن غير قصد، يرجى التواصل معنا وسنحذف هذه المعلومات فوراً.', subsections: [] },
      { title: '9. تواصل معنا', body: 'إذا كانت لديك أسئلة أو مخاوف أو طلبات تتعلق بسياسة الخصوصية أو التعامل مع معلوماتك الشخصية، يرجى التواصل مع فريق الخصوصية لدينا:', subsections: [{ title: '', body: '', items: ['White Line', 'البريد الإلكتروني: booking@whitelineglobal.com', 'الهاتف: 7770 311 56 966+', 'العنوان: الرياض، المملكة العربية السعودية'] }] },
      { title: '10. تحديثات هذه السياسة', body: 'قد نُحدّث سياسة الخصوصية هذه بشكل دوري لتعكس التغييرات في ممارساتنا أو المتطلبات القانونية أو عروض الخدمات. عند إجراء تغييرات جوهرية، سنُخطرك بتحديث تاريخ السريان وتقديم إشعار إضافي حسب الاقتضاء. استمرارك في استخدام خدماتنا بعد هذه التغييرات يُعدّ قبولاً للسياسة المحدّثة.', subsections: [] },
    ],
  },

  termsPage: {
    hero: {
      h1a: 'الشروط',
      h1b: 'والأحكام',
      sub: 'مرحباً بك في وايت لاين. بالوصول إلى منصتنا أو حجز خدمات النقل التنفيذية أو التفاعل مع تطبيقاتنا الرقمية، فإنك توافق على الالتزام بهذه الشروط والأحكام. يُرجى مراجعتها بعناية قبل استخدام خدماتنا.',
    },
    effectiveDate: 'تاريخ السريان: 17 أغسطس 2026',
    copyright: 'وايت لاين. جميع الحقوق محفوظة.',
    intro: 'تُشكّل هذه الشروط والأحكام ("الشروط") اتفاقية ملزمة قانوناً بينك ("المستخدم") وبين وايت لاين للنقل ("وايت لاين"). باستخدام أي جزء من منصتنا أو تطبيقاتنا أو طلب أي من خدمات النقل لدينا، فإنك تُقرّ بأنك قرأت هذه الشروط وفهمتها وتوافق على الالتزام بها.',
    sections: [
      { title: '1. قبول الشروط', body: 'بإنشاء حساب أو إجراء حجز أو استخدام أي خدمة من خدمات وايت لاين، تُقرّ بأنك تجاوزت سن الثامنة عشرة، وتمتلك الأهلية القانونية لإبرام اتفاقية ملزمة، وتقبل هذه الشروط كاملة.', subsections: [] },
      { title: '2. الخدمات المقدمة', body: 'تقدم وايت لاين خدمات نقل راقية ومتنوعة تشمل:', subsections: [{ title: '', body: '', items: ['رحلة أحادية — نقل مباشر من نقطة لأخرى', 'سائق بالساعة — سائق خاص مخصص يُحتسب بالساعة', 'رحلة المدن — سفر تنفيذي بين المدن', 'خدمة اليوم — مركبة وسائق مخصصان ليوم كامل', 'نقل المطار — استقبال وتوصيل مع تتبع الرحلات'], footer: 'جميع الخدمات خاضعة للتوفر والتسعير والشروط المحددة عند الحجز. تحتفظ وايت لاين بحق تعديل أو تعليق أو إيقاف أي خدمة في أي وقت.' }] },
      { title: '3. شروط الخدمة', body: 'يوضح هذا القسم آلية الحجز المسبق، وكيفية تأكيد الحجز ووقته، وموعد تقديم الخدمة.', subsections: [
        { title: '3.1 عملية الحجز', body: 'يمكن إجراء الحجوزات عبر موقعنا الإلكتروني أو تطبيق الجوال أو بالتواصل مع فريق الكونسيرج مباشرة. قبل إتمام الحجز، يُحتسب السعر للرحلة والمركبة المختارتين ويُعرض عليك لمراجعته، وسيُطلب منك إتمام الدفع عبر بوابة الدفع الآمنة لدينا. تحتفظ وايت لاين بحق رفض أي طلب حجز وفق تقديرها الخاص.', items: [] },
        { title: '3.2 متطلبات الحجز المسبق', body: 'تُجرى جميع الحجوزات مسبقاً لتاريخ ووقت محددين، وفق المتطلبات التالية:', items: ['الحد الأدنى للإشعار المسبق: يجب أن يكون وقت الاستلام المطلوب بعد ساعتين على الأقل من وقت إجراء الحجز، لجميع أنواع الخدمات.', 'نقل المطار: يلزم إدخال رقم رحلة صحيح لنتمكن من تتبع رحلتك وجدولة الاستلام.', 'سائق بالساعة: تُجرى الحجوزات لمدة أدنى قدرها ساعتان. للمدد الأطول يُرجى اختيار حجز نصف يوم أو يوم كامل.', 'رحلة المدينة: متاحة داخل مدينة الرياض.', 'رحلة أحادية (بين المدن): يكون الاستلام من الرياض، وتشمل الوجهات: الدمام والخبر وجدة ومكة المكرمة والمدينة المنورة والطائف والأحساء والعلا والخرج والقصيم.', 'نقل المطار متاح في مطارات الرياض وجدة والدمام والمدينة المنورة.'], footer: 'تظل جميع الحجوزات خاضعة لتوفر المركبات والسائقين.' },
        { title: '3.3 تأكيد الحجز', body: 'بعد تقديم الحجز، نسجّل طلبك ويقوم فريقنا بمراجعته. يُعدّ حجزك مؤكداً فقط عند استلامك تأكيداً من وايت لاين على البريد الإلكتروني الذي قدّمته، وحتى ذلك الحين يُعامل طلبك على أنه قيد الانتظار. يمكنك متابعة حالة حجزك في أي وقت ضمن «رحلاتي»، حيث تنتقل من «بانتظار السائق» إلى «تم تعيين السائق» ثم «مؤكد». إذا لم تستلم تأكيداً واقترب موعد الاستلام، يُرجى التواصل معنا عبر البيانات الواردة في القسم 13.', items: [] },
        { title: '3.4 موعد تقديم الخدمة', body: 'بعد تأكيد حجزك، ستقدّم وايت لاين الخدمة في التاريخ والوقت وموقع الاستلام المذكورة في حجزك. يعيّن فريق العمليات لدينا سائقاً ومركبة لحجزك، ويمكنك متابعة تقدم رحلتك ضمن «رحلاتي» وهي تنتقل بين «تم تعيين السائق» و«في الطريق» و«وصل السائق» و«جارٍ المشوار». تنتهي الخدمة عند وصولك إلى وجهتك أو عند انتهاء المدة المحجوزة. يجري التعامل مع وقت الانتظار الإضافي أو تغيير المسار أو المحطات الإضافية وفق ما ورد في القسم 4.1.', items: [] },
        { title: '3.5 دقة المعلومات', body: 'أنت مسؤول عن تقديم معلومات دقيقة وكاملة عند الحجز، بما تشمل مواقع الاستلام والتسليم والتواريخ وعدد الركاب وأي متطلبات خاصة.', items: [] },
        { title: '3.6 تعديل الحجوزات', body: 'يجب طلب تعديلات الحجوزات المؤكدة بالتواصل مع الدعم. التعديلات خاضعة للتوفر وقد تستلزم تعديل الأسعار.', items: [] },
      ]},
      { title: '4. التسعير والدفع', body: '', subsections: [
        { title: '4.1 الأسعار', body: 'تُعرض جميع الأسعار بالعملة المحلية المعمول بها وتشمل الضرائب المنطبقة ما لم يُذكر خلاف ذلك. قد تنشأ رسوم إضافية عن أوقات الانتظار أو الانحراف عن المسار أو المحطات الإضافية.', items: [] },
        { title: '4.2 طرق الدفع', body: 'تقبل وايت لاين المدفوعات عبر بطاقات الائتمان والخصم والمحافظ الرقمية والفوترة المؤسسية للحسابات المعتمدة. تشمل طرق الدفع المقبولة: Visa وMastercard ومدى وApple Pay، وتتم المعالجة عبر بوابة دفع آمنة.', items: [] },
        { title: '4.3 فواتير الشركات وB2B', body: 'يحق للعملاء المؤسسيين المعتمدين الحصول على فواتير شهرية وفق اتفاقيات حساباتهم وحدود الائتمان المحددة.', items: [] },
      ]},
      { title: '5. سياسة الإلغاء والاسترداد', body: '', subsections: [
        { title: '5.1 الإلغاء من قبل المستخدم', body: 'تُطبَّق رسوم الإلغاء بناءً على مدة الإشعار المُقدَّم قبل موعد الاستلام:', items: (cutoff: number) => {
          const h = cutoff === 1 ? 'ساعة' : cutoff === 2 ? 'ساعتين' : `${cutoff} ساعات`
          return [`قبل أكثر من ${h} من الاستلام — مؤهل لاسترداد كامل بنسبة 100٪.`, 'من ساعتين إلى 4 ساعات قبل الاستلام — مؤهل لاسترداد جزئي بنسبة 50٪.', 'أقل من ساعتين قبل الاستلام — لا استرداد (فترة غير قابلة للاسترداد).', 'عدم الحضور أو الإلغاء بعد بدء الخدمة — سيُحتسب كامل مبلغ الأجرة.']
        } },
        { title: '5.2 الإلغاء من قبل وايت لاين', body: 'في الحالات النادرة التي تضطر فيها وايت لاين لإلغاء حجز مؤكد، سنُخطرك فوراً ونقدم استرداداً كاملاً أو إعادة جدولة دون رسوم.', items: [] },
        { title: '5.3 المبالغ المستردة', body: 'تُعالَج المبالغ المستردة المؤهلة على وسيلة الدفع الأصلية خلال 7 أيام عمل، وفقاً لسياسات مزود الدفع ذي الصلة. لا تتحمل وايت لاين المسؤولية عن التأخيرات الناجمة عن معالجات الدفع الخارجية.', items: [] },
      ]},
      { title: '6. سلوك المستخدم ومسؤولياته', body: 'عند استخدام خدمات وايت لاين، توافق على:', subsections: [{ title: '', body: '', items: ['معاملة جميع السائقين والموظفين باحترام', 'عدم الانخراط في أي سلوك غير قانوني أو مسيء أو مهدد', 'عدم تناول الكحول أو المواد الخاضعة للرقابة داخل المركبة إلا بإذن صريح', 'عدم التدخين أو الاستخدام في أي مركبة تابعة لوايت لاين', 'ضمان امتثال جميع ركاب حجزك لهذه المعايير', 'تعويض وايت لاين عن أي أضرار تلحق بالمركبة', 'الامتثال لجميع القوانين واللوائح المعمول بها'], footer: 'تحتفظ وايت لاين بحق إنهاء الرحلة ورفض الخدمة مستقبلاً لأي مستخدم ينتهك هذه المعايير.' }] },
      { title: '7. معايير السائقين', body: 'جميع سائقي وايت لاين مدربون مهنياً وخاضعون للتحقق من الخلفية ومُلزمون بمعايير خدمة صارمة. تراقب وايت لاين أداء السائقين باستمرار من خلال تقييمات الركاب ومراجعات الجودة الداخلية.', subsections: [] },
      { title: '8. تحديد المسؤولية', body: '', subsections: [
        { title: '8.1 انقطاع الخدمة', body: 'لا تتحمل وايت لاين المسؤولية عن التأخيرات أو الإلغاءات الناجمة عن ظروف خارجة عن إرادتها كأحوال المرور أو إغلاق الطرق أو الأحداث القاهرة.', items: [] },
        { title: '8.2 الأضرار غير المباشرة', body: 'لا تتحمل وايت لاين بأي حال المسؤولية عن الأضرار غير المباشرة أو العرضية أو التبعية الناجمة عن استخدام خدماتنا.', items: [] },
        { title: '8.3 الحد الأقصى للمسؤولية', body: 'لا تتجاوز المسؤولية الإجمالية لوايت لاين تجاهك المبلغ المدفوع مقابل الحجز المحدد المُسبّب للنزاع.', items: [] },
      ]},
      { title: '9. الملكية الفكرية', body: 'جميع المحتويات على منصة وايت لاين بما تشمل الشعارات والعلامات التجارية والنصوص والصور والبرمجيات هي الملك الحصري لوايت لاين للنقل ومحمية بموجب قوانين الملكية الفكرية المعمول بها.', subsections: [] },
      { title: '10. الخصوصية', body: 'يخضع استخدامك لخدمات وايت لاين أيضاً لسياسة الخصوصية الخاصة بنا، المدمجة في هذه الشروط بالإشارة. باستخدام خدماتنا، توافق على جمع معلوماتك واستخدامها ومشاركتها وفق ما هو موضح في سياسة الخصوصية.', subsections: [] },
      { title: '11. القانون الحاكم وحل النزاعات', body: 'تخضع هذه الشروط لقوانين المملكة العربية السعودية وتُفسَّر وفقها. تُحسم أي نزاعات عبر التفاوض حسن النية أولاً، وإن لم تُحسم، تُحال إلى المحاكم المختصة في الرياض.', subsections: [] },
      { title: '12. التعديلات', body: 'تحتفظ وايت لاين بحق تحديث أو تعديل هذه الشروط في أي وقت. يُعدّ استمرارك في استخدام خدماتنا بعد أي تعديل قبولاً للشروط المعدّلة.', subsections: [] },
      { title: '13. تواصل معنا', body: 'لأي استفسارات أو مخاوف تتعلق بهذه الشروط، يُرجى التواصل معنا:', subsections: [{ title: '', body: '', items: ['White Line', 'البريد الإلكتروني: booking@whitelineglobal.com', 'الهاتف: 7770 311 56 966+', 'العنوان: الرياض، المملكة العربية السعودية'] }] },
    ],
  },

  cancellationPolicy: {
    title: 'سياسة الإلغاء',
    intro: 'يُسمح بالإلغاء في أي وقت. سيتم تطبيق سياسة الاسترداد والرسوم وفقاً لسياسة الإلغاء لدينا.',
    tiers: (cutoff: number) => {
      const h = cutoff === 1 ? 'ساعة' : cutoff === 2 ? 'ساعتين' : `${cutoff} ساعات`
      return [
        { heading: `قبل أكثر من ${h} من موعد الاستلام`, sub: 'مؤهل لاسترداد كامل بنسبة 100٪.' },
        { heading: 'من ساعتين إلى 4 ساعات قبل الاستلام', sub: 'مؤهل لاسترداد جزئي بنسبة 50٪.' },
        { heading: 'أقل من ساعتين قبل الاستلام', sub: 'فترة غير قابلة للاسترداد.' },
        { heading: 'عدم الحضور أو الإلغاء بعد بدء الخدمة', sub: 'سيُحتسب كامل مبلغ الأجرة على حسابك.' },
      ]
    },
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
    whatsapp: '‎+966 55 073 5956',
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
        { name: 'واتساب',   desc: 'تواصل معنا مباشرةً',            url: 'https://wa.me/966550735956' },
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
