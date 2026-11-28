export const ROUTING_NODES = {
  whatsapp: {
    id: 'whatsapp',
    label: 'WhatsApp',
    badge: 'INBOUND · WHATSAPP',
    latency: '1.4s',
    lead: 'Rohan Mehta',
    quote: '"Looking for 4 deluxe rooms in Udaipur for Dec 14–17 with airport pickup."',
    intent: 'group_booking',
    value: '₹1,53,600',
    action: 'Assigned to Priya S.',
    outcome:
      'Provisional hold created in Channel Manager. CRM updated with guest preferences & quote sent.',
  },
  voice: {
    id: 'voice',
    label: 'Voice Call',
    badge: 'INBOUND · VOICE AI',
    latency: '0.9s',
    lead: 'Ananya Verma',
    quote: '"Checking if the Creta SX Automatic is available for a test drive tomorrow at 11 AM."',
    intent: 'test_drive',
    value: '₹18,40,000',
    action: 'Assigned to Arjun K.',
    outcome:
      'Slot locked at Indiranagar hub. WhatsApp pin & driver details dispatched automatically.',
  },
  ads: {
    id: 'ads',
    label: 'Meta / Web',
    badge: 'INBOUND · META / WEB',
    latency: '1.1s',
    lead: 'Kabir Malhotra',
    quote: '"Need 120 matte ceramic carafes with custom packaging for December gifting."',
    intent: 'bulk_order',
    value: '₹2,64,000',
    action: 'Assigned to Neha R.',
    outcome:
      'Inventory verified in Delhi warehouse. GST bulk quote generated and routed to B2B desk.',
  },
};

export const TICKER_ITEMS = [
  'VEERHA HOTELS',
  'VEERHA MOBILITY',
  'VEERHA COMMERCE',
  'VEERHA REALTY',
  'VEERHA STAYS',
  'SERVICES & AGENCIES',
];

export const VERTICALS = [
  {
    id: 'hotels',
    indexLabel: '01 · Hotels & Stays',
    tag: 'VEERHA HOTELS & STAYS',
    addon: 'Add-on: Hotel Channel Manager',
    heading: 'Convert direct guest enquiries into confirmed bookings.',
    copy: 'Sync live room availability across OTAs, send instant WhatsApp quotes, automate pre-arrival messaging, and trigger post-stay review requests.',
    items: [
      'Enquiry management',
      'Availability workflows',
      'Guest messaging',
      'Booking follow-up & upsell',
    ],
  },
  {
    id: 'commerce',
    indexLabel: '02 · Commerce',
    tag: 'VEERHA COMMERCE',
    addon: 'Add-on: Commerce Inventory Sync',
    heading: 'Turn storefront conversations into repeat orders.',
    copy: 'Keep online store and physical stock aligned, answer bulk or sizing questions in seconds, and recover abandoned carts on WhatsApp.',
    items: [
      'Inventory sync',
      'Cart recovery flows',
      'Order status updates',
      'Reviews & reputation',
    ],
  },
  {
    id: 'mobility',
    indexLabel: '03 · Mobility',
    tag: 'VEERHA MOBILITY',
    addon: 'Add-on: Multi-Location Routing',
    heading: 'Book test drives and service bays without missed calls.',
    copy: 'Answer inbound calls and ad leads 24/7, route by dealership location, and automate periodic service reminders.',
    items: [
      'Test-drive booking',
      'Service reminders',
      'Location routing',
      'Customer history',
    ],
  },
  {
    id: 'realty',
    indexLabel: '04 · Realty & Services',
    tag: 'VEERHA REALTY & SERVICES',
    addon: 'Add-on: Custom Integrations',
    heading: 'Qualify buyer intent before your sales desk dials.',
    copy: 'Capture budget, preferred locality, and timeline from every portal enquiry, schedule site visits, and run proposal follow-ups.',
    items: [
      'Lead qualification',
      'Site visit booking',
      'Proposal follow-up',
      'Drip marketing',
    ],
  },
];

export const PRICING_TIERS = [
  {
    name: 'Starter',
    audience: 'Single-location teams',
    price: '₹12,000',
    period: '/ mo',
    description:
      'Enquiry management, WhatsApp & web chat workflows, appointment & review requests.',
    cta: 'Choose Starter',
    featured: false,
  },
  {
    name: 'Growth',
    badge: 'Popular',
    audience: 'Multi-channel teams',
    price: '₹28,000',
    period: '/ mo',
    description:
      'AI voice calling, proposal follow-up, multi-location routing, and drip marketing.',
    cta: 'Book Growth',
    featured: true,
  },
  {
    name: 'Enterprise',
    audience: 'Custom architecture',
    price: 'Custom',
    period: null,
    description:
      'Custom workflow design, advanced permissions, custom reports, and POS/PMS/ERP sync.',
    cta: 'Talk to Sales',
    featured: false,
  },
];
