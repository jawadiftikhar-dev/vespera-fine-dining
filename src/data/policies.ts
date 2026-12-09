import type { PolicyDocument } from '../types'

export const policies: PolicyDocument[] = [
  {
    slug: 'delivery-returns',
    title: 'Delivery & Returns',
    eyebrow: 'The pantry, at home',
    intro:
      'Our pantry is small and made by hand, often on the day it is sent. We pack every order ourselves and ask for your patience with the things that cannot be hurried.',
    updated: '1 November 2026',
    sections: [
      {
        id: 'delivery',
        title: 'Delivery',
        paragraphs: [
          'We deliver within Copenhagen (up to 10 km), Aarhus (up to 8 km) and central Stockholm. Delivery is 45 DKK and complimentary on orders over 750 DKK. Orders placed before 14:00 on a working day are delivered the same day where capacity allows; otherwise on the next working day.',
          'You will receive a message when your order leaves the kitchen, with a one-hour delivery window. If no one is available, we will attempt delivery once more the following day. Perishable items cannot be left unattended.',
        ],
      },
      {
        id: 'collection',
        title: 'Collection',
        paragraphs: [
          'Choose collection at checkout and select a branch and time. Orders are available from the host desk during opening hours. Please bring your order confirmation. Bread and fresh items are baked for the collection day.',
        ],
      },
      {
        id: 'packaging',
        title: 'Packaging',
        paragraphs: [
          'We use recycled and recyclable materials: paper tape, unbleached board, glass and linen. Insulated liners are made from recycled wool and can be returned to any branch for reuse. We are working to remove the last of our plastic closures in 2027.',
        ],
      },
      {
        id: 'returns',
        title: 'Returns & refunds',
        paragraphs: [
          'Unopened pantry items can be returned within fourteen days of delivery for a full refund. Perishable items — bread, fresh produce, opened jars, wine and gift boxes containing food — cannot be returned unless faulty.',
          'If something arrives damaged, contact us within forty-eight hours with a photograph and your order number. We will replace it or refund you, whichever you prefer.',
        ],
      },
      {
        id: 'cancellation',
        title: 'Cancelling an order',
        paragraphs: [
          'You can cancel an order free of charge up to 24 hours before the scheduled collection or delivery. Within 24 hours, orders already in production may not be cancellable; we will always tell you honestly what can be saved.',
        ],
      },
      {
        id: 'allergens',
        title: 'Allergens & storage',
        paragraphs: [
          'All products are made in a kitchen that handles gluten, milk, eggs, nuts, fish, shellfish and sulphites. We cannot guarantee an allergen-free environment. Ingredient and allergen information is listed on each product page and on the packaging.',
          'Bread is best eaten within two days. Preserves should be refrigerated after opening and used within three weeks. Oil should be kept away from direct light.',
        ],
      },
      {
        id: 'gift',
        title: 'Gifts',
        paragraphs: [
          'Gift boxes are packed without prices. Add a handwritten note at checkout and we will write it for you. We can deliver directly to the recipient — just enter their address as the delivery address and your email for confirmation.',
        ],
      },
      {
        id: 'contact',
        title: 'Questions',
        paragraphs: [
          'Write to pantry@vespera.dk or call +45 33 12 41 00 between 10:00 and 17:00, Tuesday to Saturday. We answer every message ourselves.',
        ],
      },
    ],
  },
  {
    slug: 'privacy',
    title: 'Privacy Policy',
    eyebrow: 'How we look after your details',
    intro:
      'Vespera collects as little information as possible, keeps it only as long as we need it, and never sells it. This policy explains what we collect, why, and how you can ask us to delete it.',
    updated: '1 November 2026',
    sections: [
      {
        id: 'who-we-are',
        title: 'Who we are',
        paragraphs: [
          'Vespera ApS, Havnegade 41, 1058 København K, Denmark, is the data controller for information collected through this website and our restaurants. You can reach us at privacy@vespera.dk.',
        ],
      },
      {
        id: 'what-we-collect',
        title: 'What we collect',
        paragraphs: [
          'When you book a table, place an order, create an account or write to us, we collect the details you give us: name, email address, telephone number, delivery address, dietary requirements, order history and any notes you choose to share. We also collect basic, anonymised analytics about how the site is used.',
        ],
      },
      {
        id: 'why',
        title: 'Why we collect it',
        paragraphs: [
          'To confirm and manage your booking or order; to prepare food safely, including in line with allergies; to respond to your messages; to keep you informed about the evening you have booked; and, where you have opted in, to send our occasional letters about the restaurant.',
        ],
      },
      {
        id: 'legal-basis',
        title: 'Our legal bases',
        paragraphs: [
          'We rely on contract performance for bookings and orders, legitimate interest for service messages and basic analytics, and consent for our newsletter. You can withdraw consent at any time by unsubscribing or writing to us.',
        ],
      },
      {
        id: 'storage',
        title: 'How we store it',
        paragraphs: [
          'Restaurant booking and order records are held securely for five years in line with Danish accounting requirements. Marketing preferences are held until you withdraw them. This demonstration site stores account, order and reservation information in your own browser using local storage; it is not transmitted to a server.',
        ],
      },
      {
        id: 'cookies',
        title: 'Cookies',
        paragraphs: [
          'This site uses only the essential storage needed to run the experience (for example, your cart, wishlist and preferences). No advertising cookies are used. If we introduce analytics cookies in future, we will ask for consent first.',
        ],
      },
      {
        id: 'your-rights',
        title: 'Your rights',
        paragraphs: [
          'You have the right to access the information we hold about you, to correct it, to ask us to delete it, to restrict how it is used, and to receive a copy in a portable format. You also have the right to object to direct marketing at any time.',
          'To exercise any of these rights, write to privacy@vespera.dk. We will respond within thirty days. If you are not satisfied, you can complain to Datatilsynet, the Danish Data Protection Agency.',
        ],
      },
      {
        id: 'changes',
        title: 'Changes',
        paragraphs: [
          'If this policy changes materially, we will post the updated version here and update the date above. We will not use your information for new purposes without telling you first.',
        ],
      },
    ],
  },
  {
    slug: 'terms',
    title: 'Terms & Conditions',
    eyebrow: 'The fine print, kept human',
    intro:
      'These terms cover bookings, dining, private events and the online pantry. They are written to be read. If anything is unclear, call us — we would rather talk it through.',
    updated: '1 November 2026',
    sections: [
      {
        id: 'reservations',
        title: 'Reservations',
        paragraphs: [
          'Reservations are confirmed by email. We hold tables for fifteen minutes; after that we may release them. Tables of one to four can be cancelled without charge up to 48 hours before the booking. Within 48 hours, a cancellation fee of 350 DKK per guest may apply.',
          'For tables of five or more, we ask for seven days notice and a card to confirm the booking. The card is not charged unless the booking is cancelled inside the window.',
        ],
      },
      {
        id: 'menus',
        title: 'Menus & prices',
        paragraphs: [
          'Our menus change with the season. The menu shown online is the current menu; dishes may vary slightly depending on what arrives from our growers. Prices include Danish VAT and are shown in DKK. A discretionary service charge of 5% is added to tables of six or more across all locations.',
        ],
      },
      {
        id: 'allergies',
        title: 'Allergies & dietary requirements',
        paragraphs: [
          'Please tell us about allergies and dietary requirements at the time of booking. We can adapt most menus with 48 hours notice. While we take great care, our kitchen handles all major allergens and we cannot guarantee an allergen-free environment.',
        ],
      },
      {
        id: 'private-events',
        title: 'Private dining & events',
        paragraphs: [
          'Private dining requires a 25% deposit at the time of booking, with the balance due fourteen days before the event. The deposit is refundable up to fourteen days before the event. Final guest numbers and menu choices are required seven days in advance. Minimum spend applies to certain rooms and dates and will be confirmed in your event proposal.',
        ],
      },
      {
        id: 'orders',
        title: 'Online orders',
        paragraphs: [
          'Orders are confirmed by email once payment is authorised. Delivery times are estimates and may vary with weather and traffic. Risk in the goods passes to you on delivery or collection. Our Delivery & Returns policy forms part of these terms.',
        ],
      },
      {
        id: 'gift-cards',
        title: 'Gift cards',
        paragraphs: [
          'Gift cards are valid for twelve months from purchase, are not redeemable for cash, and can be used across all three restaurants and the online pantry. Please treat them like cash. We cannot replace a lost card without proof of purchase.',
        ],
      },
      {
        id: 'conduct',
        title: 'In the restaurant',
        paragraphs: [
          'We want every guest to feel welcome. We ask that phones are on silent, calls are taken outside, and photography does not intrude on other tables. We reserve the right to refuse service where behaviour affects the safety or enjoyment of our guests or team.',
        ],
      },
      {
        id: 'liability',
        title: 'Liability',
        paragraphs: [
          'We are responsible for loss or damage caused by our negligence, but not for indirect or consequential loss. Nothing in these terms limits liability that cannot be limited by law. Danish law applies, and disputes may be brought before the courts of Copenhagen.',
        ],
      },
      {
        id: 'contact',
        title: 'Contact',
        paragraphs: [
          'Vespera ApS · Havnegade 41, 1058 København K · CVR 38 12 44 90 · hello@vespera.dk · +45 33 12 41 00.',
        ],
      },
    ],
  },
]
