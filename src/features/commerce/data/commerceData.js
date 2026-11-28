export const COMMERCE_REELS = [
  {
    id: 'cart-recovery',
    label: 'Cart recovery',
    subHeading: 'The sale that almost got away',
    subCopy: 'VEERHA follows up on abandoned checkouts and brings the shopper back to finish paying.',
    scenes: [
      {
        type: 'store-home',
        duration: 2800,
        caption: 'Rohan finds your shop',
        cursor: { startX: 52, startY: 55, targetX: 21, targetY: 74, clickAt: 1300 },
      },
      {
        type: 'store',
        duration: 2800,
        caption: 'Falls for the diyas',
        product: 'Brass Diya Trio',
        price: '₹899',
        tag: 'Bestsellers · Nilaa Living',
        detail: 'Three hand-cast brass diyas, polished by hand in Moradabad. Each burns for four hours.',
        cursor: { startX: 42, startY: 50, targetX: 67, targetY: 72, clickAt: 1200 },
      },
      {
        type: 'bag',
        duration: 2200,
        caption: 'Adds to bag',
        product: 'Brass Diya Trio',
        price: '₹899',
        cursor: { startX: 46, startY: 56, targetX: 74, targetY: 55, clickAt: 1000 },
      },
      {
        type: 'checkout',
        duration: 3000,
        caption: 'Starts to check out · Wait. What about delivery?',
        customer: 'Rohan Mehta',
        city: 'Jaipur, Rajasthan',
        product: 'Brass Diya Trio',
        price: '₹899',
        cursor: { startX: 35, startY: 42, targetX: 70, targetY: 70, clickAt: 1600 },
      },
      {
        type: 'interstitial',
        duration: 2200,
        theme: 'dark',
        title: 'Most shops lose this sale here.',
        subtitle: "Yours won't.",
        caption: '20 minutes later…',
      },
      {
        type: 'whatsapp-dual',
        duration: 4400,
        caption: 'Veerha catches it · Answers in seconds',
        customerName: 'Rohan',
        storeName: 'Nilaa Living',
        inboxNote: 'Veerha is handling this conversation. Hands over when a person is needed.',
        messages: [
          {
            sender: 'ai',
            text: 'Hi Rohan, your Brass Diya Trio is still in your cart, and only 6 sets are left. Want to finish up?',
            time: '12:05 PM',
          },
          {
            sender: 'customer',
            text: 'Is delivery free to Jaipur?',
            time: '12:05 PM',
          },
          {
            sender: 'ai',
            text: "Yes, it's free and reaches Jaipur by Saturday. Your cart is ready: nilaa.example/c/RM0899",
            time: '12:05 PM',
          },
        ],
      },
      {
        type: 'paid',
        duration: 2400,
        theme: 'light',
        amount: '₹899 paid.',
        title: 'Doubt gone.',
        subtitle: 'Rohan comes back.',
        caption: 'Instant WhatsApp checkout',
      },
      {
        type: 'ledger',
        duration: 3000,
        badge: 'Recovered by Veerha',
        amount: '+₹899',
        caption: "A sale you'd have lost",
        highlightId: 'ORD-1040',
        cursor: { startX: 24, startY: 72, targetX: 46, targetY: 54, clickAt: 1100 },
        rows: [
          { id: 'ORD-1038', customer: 'Ananya Rao', status: 'Packed', source: 'Veerha AI', total: '₹749' },
          { id: 'ORD-1040', customer: 'Rohan Mehta', status: 'Confirmed', source: 'Veerha AI', total: '₹899' },
          { id: 'ORD-1041', customer: 'Meera Iyer', status: 'Delivered', source: 'Veerha AI', total: '₹1,299' },
        ],
      },
      {
        type: 'finale',
        duration: 2200,
        title: 'Never lose a ready buyer.',
        caption: 'Cart recovery · Complete',
      },
    ],
  },
  {
    id: 'after-hours',
    label: 'After hours',
    subHeading: 'Sold at 11:42 pm, while you slept',
    subCopy: 'Product questions get answered in chat at any hour, so late-night interest still turns into orders.',
    scenes: [
      {
        type: 'interstitial',
        duration: 2000,
        theme: 'dark',
        title: '11:42 pm.',
        subtitle: 'Your shop is closed.',
        caption: 'Late-night browsing',
      },
      {
        type: 'store',
        duration: 2800,
        theme: 'night',
        caption: 'Priya is still shopping. And has one question.',
        product: 'Cane Planter Set (Terracotta)',
        price: '₹1,299',
        tag: 'Planters · Nilaa Living',
        detail: 'Hand-thrown terracotta pots with woven cane sleeves and drainage trays.',
        cursor: { startX: 30, startY: 40, targetX: 67, targetY: 72, clickAt: 1300 },
      },
      {
        type: 'whatsapp-dual',
        duration: 4200,
        caption: 'One question at 11:42 pm · Veerha answers in seconds',
        customerName: 'Priya',
        storeName: 'Nilaa Living',
        inboxNote: 'After-hours mode active · Veerha AI handling automatically.',
        messages: [
          {
            sender: 'customer',
            text: 'Hi! Is the terracotta cane planter set in stock? Can it reach Pune by Friday?',
            time: '11:42 PM',
          },
          {
            sender: 'ai',
            text: "Hi Priya! Yes, it's in stock at ₹1,299 with 3 planters and trays. Order tonight and it reaches Pune by Thursday, with free delivery: nilaa.example/c/PV1299",
            time: '11:42 PM',
          },
        ],
      },
      {
        type: 'paid',
        duration: 2400,
        theme: 'dawn',
        amount: '₹1,299 paid.',
        title: 'No waiting till morning.',
        subtitle: 'Priya buys tonight.',
        caption: 'Paid at 11:44 pm',
      },
      {
        type: 'interstitial',
        duration: 1800,
        theme: 'dawn',
        title: '8:00 am.',
        subtitle: 'Morning opens with a confirmed order.',
        caption: 'Next morning',
      },
      {
        type: 'ledger',
        duration: 3000,
        badge: 'Sold while you slept',
        amount: '+₹1,299',
        caption: 'You wake up to a sale',
        highlightId: 'ORD-1042',
        cursor: { startX: 24, startY: 70, targetX: 46, targetY: 54, clickAt: 1100 },
        rows: [
          { id: 'ORD-1040', customer: 'Rohan Mehta', status: 'Packed', source: 'Veerha AI', total: '₹899' },
          { id: 'ORD-1042', customer: 'Priya Verma', status: 'Confirmed', source: 'Veerha AI', total: '₹1,299' },
          { id: 'ORD-1043', customer: 'Dev Malhotra', status: 'Delivered', source: 'Veerha AI', total: '₹649' },
        ],
      },
      {
        type: 'finale',
        duration: 2200,
        title: 'Your shop never sleeps.',
        caption: 'After hours · Complete',
      },
    ],
  },
  {
    id: 'order-updates',
    label: 'Order updates',
    subHeading: 'Every order, looked after',
    subCopy: 'Proactive dispatch, delivery and review updates—with instant escalation if anything goes wrong.',
    scenes: [
      {
        type: 'lockscreen',
        duration: 2600,
        caption: 'Before Veerha · Customers keep asking',
      },
      {
        type: 'interstitial',
        duration: 2000,
        theme: 'dark',
        title: 'What if they never had to ask?',
        subtitle: 'Every milestone, sent automatically.',
        caption: 'Proactive order tracking',
      },
      {
        type: 'whatsapp-dual',
        duration: 4200,
        caption: 'Delivered · Veerha asks for a Google review',
        customerName: 'Priya',
        storeName: 'Nilaa Living',
        inboxNote: 'ORD-1042 · Dispatched → Delivered → Google Review requested',
        messages: [
          {
            sender: 'ai',
            text: 'Hi Priya, your order ORD-1042 has been dispatched.',
            time: '1:28 PM',
          },
          {
            sender: 'customer',
            text: 'Great, thank you!',
            time: '1:29 PM',
          },
          {
            sender: 'ai',
            text: 'Hi Priya, your order ORD-1042 has been delivered. Enjoy your planters! Would you leave a quick Google review? ★',
            time: '2 days later',
          },
        ],
      },
      {
        type: 'review-card',
        duration: 2600,
        caption: 'Five stars, in public',
      },
      {
        type: 'whatsapp-dual',
        duration: 4200,
        caption: 'Unhappy? You hear first · Step in and make it right',
        customerName: 'Dev',
        storeName: 'Nilaa Living',
        inboxNote: 'Escalated to owner: "Planter arrived cracked" — human takeover active.',
        messages: [
          {
            sender: 'customer',
            text: 'The planter arrived cracked. Really disappointed.',
            time: '2:14 PM',
          },
          {
            sender: 'ai',
            text: "I'm so sorry, Dev. I've flagged the owner and they'll help you personally today.",
            time: '2:14 PM',
          },
          {
            sender: 'ai',
            text: 'Dev, so sorry about this. A new planter ships tomorrow, free of charge.',
            time: '2:16 PM',
          },
        ],
      },
      {
        type: 'finale',
        duration: 2200,
        title: 'Every order, looked after.',
        caption: 'Order updates · Complete',
      },
    ],
  },
  {
    id: 'repeat-purchase',
    label: 'Repeat purchase',
    subHeading: 'The reorder that comes back on its own',
    subCopy: 'Timely reminders bring past customers back when it is time to buy again.',
    scenes: [
      {
        type: 'day-tracker',
        duration: 3200,
        caption: 'Day 1 → Day 45 · Potting mix running low',
        product: 'Organic Potting Mix · 5 kg',
      },
      {
        type: 'interstitial',
        duration: 2000,
        theme: 'dark',
        title: 'Most shops wait and hope.',
        subtitle: 'Yours checks in.',
        caption: 'Automated 45-day check-in',
      },
      {
        type: 'whatsapp-dual',
        duration: 4200,
        caption: 'Dev says yes · Cart ready, same order',
        customerName: 'Dev',
        storeName: 'Nilaa Living',
        inboxNote: '45-day replenishment trigger · One-tap reorder link generated.',
        messages: [
          {
            sender: 'ai',
            text: "Hi Dev, it's been 45 days since your last Organic Potting Mix. Running low? I can send another bag.",
            time: '10:02 AM',
          },
          {
            sender: 'customer',
            text: 'Yes please, same as last time',
            time: '10:03 AM',
          },
          {
            sender: 'ai',
            text: 'Done! Your cart is ready, with free delivery: nilaa.example/c/DM0449',
            time: '10:03 AM',
          },
        ],
      },
      {
        type: 'paid',
        duration: 2400,
        theme: 'light',
        amount: '₹449 paid.',
        title: 'Same bag.',
        subtitle: 'Same address.',
        caption: 'Zero ad spend reorder',
      },
      {
        type: 'ledger',
        duration: 2800,
        badge: 'Repeat sale',
        amount: '+₹449',
        caption: 'Customers who keep coming back',
        highlightId: 'ORD-1044',
        cursor: { startX: 24, startY: 70, targetX: 46, targetY: 54, clickAt: 1000 },
        rows: [
          { id: 'ORD-1042', customer: 'Priya Verma', status: 'Delivered', source: 'Veerha AI', total: '₹1,299' },
          { id: 'ORD-1044', customer: 'Dev Malhotra', status: 'Placed', source: 'Veerha AI', total: '₹449' },
          { id: 'ORD-1045', customer: 'Ananya Rao', status: 'Packed', source: 'Veerha AI', total: '₹749' },
        ],
      },
      {
        type: 'finale',
        duration: 2200,
        title: 'Customers who keep coming back.',
        caption: 'Repeat purchase · Complete',
      },
    ],
  },
  {
    id: 'integrations',
    label: 'Integrations',
    subHeading: 'Every channel, one inbox',
    subCopy: 'Instagram, WhatsApp, Meta Ads, Google Business, Messenger and Website chat connected in one place.',
    scenes: [
      {
        type: 'channels-intro',
        duration: 2400,
        caption: 'Your customers are everywhere',
        title: 'Your customers are everywhere.',
      },
      {
        type: 'whatsapp-dual',
        duration: 4200,
        caption: 'Instagram DM · Reels enquiry answered in seconds',
        customerName: 'Ananya',
        storeName: 'nilaa.living',
        inboxNote: 'Channel: Instagram DM · Veerha AI handling product & stock reply.',
        messages: [
          {
            sender: 'customer',
            text: 'Love the diyas in your reel! Are they still available?',
            time: '12:48 PM',
          },
          {
            sender: 'ai',
            text: 'Thank you! Yes, the Brass Diya Trio is ₹899 and 6 sets are left. Shall I send the link?',
            time: '12:48 PM',
          },
        ],
      },
      {
        type: 'integrations-hub',
        duration: 3200,
        caption: 'One Inbox. Nothing missed',
        leftChannels: ['WhatsApp', 'Instagram', 'Messenger', 'Website chat'],
        rightChannels: ['Meta Lead Ads', 'Google Business', 'Gmail & Outlook', 'Razorpay'],
      },
      {
        type: 'finale',
        duration: 2200,
        title: 'Every channel. One Veerha.',
        caption: 'Integrations · Complete',
      },
    ],
  },
];

export const STOREFRONT_CAPABILITIES = [
  {
    tag: '01 / INVENTORY & POS',
    title: 'Online + Offline Inventory & POS',
    description:
      'Keep store, outlet and warehouse stock in one place. Bill at the counter with POS, and scan QR codes or barcodes for stock-in, stock-out and transfers.',
    footer: 'One stock count everywhere.',
  },
  {
    tag: '02 / CATALOGUE',
    title: 'AI Catalogue Studio',
    description:
      'Clean up product photos with one click, generate SEO-ready titles and descriptions, and push new listings live faster.',
    footer: 'Catalogue ready in minutes.',
  },
  {
    tag: '03 / CRM',
    title: 'Lead & Customer CRM',
    description:
      'Bring Instagram, Facebook, WhatsApp, walk-in and phone orders into one CRM with customer profiles, order history and follow-up owners.',
    footer: 'One customer view.',
  },
  {
    tag: '04 / CAMPAIGNS',
    title: 'Email & WhatsApp Marketing',
    description:
      'Run segmented campaigns, festive launches and win-back journeys triggered by what customers actually do.',
    footer: 'Campaigns that stay relevant.',
  },
  {
    tag: '05 / RETENTION',
    title: 'Discounts, Coupons & Loyalty',
    description:
      'Set bulk, category, first-order and repeat-customer discounts with coupon codes and loyalty points.',
    footer: 'Give customers a reason to return.',
  },
  {
    tag: '06 / CHECKOUT',
    title: 'Payments & Shipping',
    description:
      'Share payment links, send receipts automatically after payment, and keep multi-carrier shipments synced.',
    footer: 'From payment to doorstep.',
  },
];

export const INBOUND_CHANNELS = [
  { name: 'Instagram', detail: 'DMs & comments' },
  { name: 'WhatsApp', detail: 'Direct messages' },
  { name: 'Meta ads', detail: 'Click-to-chat ads' },
  { name: 'Your store', detail: 'Webchat & checkout' },
];

export const WORKFLOW_STEPS = [
  {
    step: '01',
    icon: 'bolt',
    title: 'Instant answer',
    description: 'Price, sizes and stock answered from your catalogue.',
  },
  {
    step: '02',
    icon: 'inventory_2',
    title: 'Products shared',
    description: 'Photos and options sent right in the chat.',
  },
  {
    step: '03',
    icon: 'shopping_bag',
    title: 'Order in chat',
    description: 'Cart built and checkout link sent.',
  },
  {
    step: '04',
    icon: 'shopping_cart_checkout',
    title: 'Cart recovery',
    description: 'Abandoned checkouts get a timely reminder.',
  },
  {
    step: '05',
    icon: 'local_shipping',
    title: 'Order updates',
    description: 'Confirmation, shipping and delivery sent on their own.',
  },
  {
    step: '06',
    icon: 'autorenew',
    title: 'Repeat order',
    description: 'Reminders bring customers back to buy again.',
  },
];

export const COMMERCE_PLANS = [
  {
    id: 'starter',
    tierLabel: 'CORE PLATFORM',
    name: 'Commerce Starter',
    subtitle: 'Customer conversations and CRM for a growing store.',
    monthlyPrice: 2999,
    yearlyPrice: 2399,
    limitLabel: 'Up to 50 products',
    cta: 'Get started',
    featured: false,
    features: [
      '₹5,000 one-time setup',
      '1 user · 1,000 AI credits',
      'Website chat, Instagram DM and WhatsApp commerce',
      '2% transaction fee on orders',
      '1,000 marketing contacts',
    ],
  },
  {
    id: 'growth',
    tierLabel: 'CORE + GROWTH STACK',
    name: 'Commerce Growth',
    subtitle: 'More customer journeys and sales recovery for active brands.',
    monthlyPrice: 9999,
    yearlyPrice: 7999,
    limitLabel: 'Up to 200 products',
    cta: 'Get started',
    featured: true,
    features: [
      'Everything in Starter, plus:',
      '3 users · 2,500 AI credits',
      'Automated cart recovery flows',
      '1% transaction fee on orders',
      'Unlimited marketing contacts',
      'Product variants, 5 images per product',
    ],
  },
  {
    id: 'business',
    tierLabel: 'BIGGER SHOPS',
    name: 'Commerce Business',
    subtitle: 'For larger catalogues and connected operations.',
    monthlyPrice: 24999,
    yearlyPrice: 19999,
    limitLabel: 'Unlimited products',
    cta: 'Talk to us',
    featured: false,
    features: [
      'Everything in Growth, plus:',
      '5 users · 5,000 AI credits',
      '1% transaction fee on orders',
      'Unlimited products and images',
      'Stock across 3 locations',
    ],
  },
];

export const COMMERCE_ADDONS = [
  {
    name: 'AI Calling',
    iconKey: 'phone',
    description: 'Voice qualification and callbacks for customer enquiries.',
    priceAmount: '₹499',
    priceUnit: '/ month',
    ctaLabel: 'Usage add-on',
    ctaVariant: 'usage',
  },
  {
    name: 'Advanced Chat Flow Builder',
    iconKey: 'chat',
    description:
      'Branching flows, qualification paths, product recommendations and enhanced handover rules.',
    priceAmount: '₹799',
    priceUnit: '/ user / month',
    ctaLabel: 'Add on',
    ctaVariant: 'solid',
  },
  {
    name: 'Loyalty Points & Redemption',
    iconKey: 'gift',
    description:
      'Earn points on eligible purchases and redeem them against future orders with configurable rules.',
    priceAmount: '₹999',
    priceUnit: '/ month',
    ctaLabel: 'Add on',
    ctaVariant: 'solid',
  },
  {
    name: 'Customer Engagement Booster',
    iconKey: 'users',
    description: 'Automated follow-ups, targeted messages and re-engagement campaigns.',
    priceAmount: '₹799',
    priceUnit: '/ month',
    ctaLabel: 'Add on',
    ctaVariant: 'solid',
  },
  {
    name: 'Shop Booster',
    iconKey: 'chart',
    description: 'Back-in-stock alerts, wishlists and AI-based upsell prompts at checkout.',
    priceAmount: '₹799',
    priceUnit: '/ month',
    ctaLabel: 'Add on',
    ctaVariant: 'solid',
  },
  {
    name: 'Review Booster',
    iconKey: 'star',
    description: 'Ask happy customers for a Google review and route replies to reviews.',
    priceAmount: '₹799',
    priceUnit: '/ month',
    ctaLabel: 'Add on',
    ctaVariant: 'solid',
  },
  {
    name: 'Shiprocket Integration',
    iconKey: 'share',
    description: 'Shipment creation, shipping status and tracking workflows where supported.',
    priceAmount: 'Coming soon',
    priceUnit: '',
    ctaLabel: 'Integrate',
    ctaVariant: 'outline',
  },
  {
    name: 'Additional Staff',
    iconKey: 'staff',
    description: "Add more team members beyond your plan's limits.",
    priceAmount: '₹799',
    priceUnit: '/ user / month',
    ctaLabel: 'Add on',
    ctaVariant: 'solid',
  },
];

export const COMMERCE_FAQS = [
  {
    question: 'Does VEERHA replace my ecommerce platform?',
    answer:
      'No. VEERHA works alongside your existing storefront (Shopify, WooCommerce, or custom) as the AI conversation, CRM, cart recovery, and marketing layer—or runs your direct chat storefront.',
  },
  {
    question: 'Can VEERHA sync online and offline inventory?',
    answer:
      'Yes. With Inventory & Warehouse Sync enabled, store counters, outlets, and warehouses stay aligned in real time based on your POS/ERP sync cadence.',
  },
  {
    question: 'Can AI answer questions about products and orders?',
    answer:
      'Yes. VEERHA reads your live product catalogue, variants, pricing, shipping rules, and order status to answer customer questions in seconds.',
  },
  {
    question: 'Are WhatsApp, email and AI calling unlimited?',
    answer:
      'Plans include monthly AI credits and marketing contact tiers. You can scale credits or add channels anytime as order volume grows.',
  },
];
