import type { Faq } from '../types'

export const faqs: Faq[] = [
  {
    category: 'Reservations',
    question: 'How far in advance can I book?',
    answer:
      'Tables open exactly sixty days ahead at 09:00 Copenhagen time. Weekend evenings in December and February are usually the first to go. For parties of five or more, please write to us directly so we can plan the table properly.',
  },
  {
    category: 'Reservations',
    question: 'What is your cancellation policy?',
    answer:
      'We ask for forty-eight hours notice for tables of one to four, and seven days for larger parties. Cancellations inside that window may be charged 350 DKK per guest, or the full deposit for private dining. If plans change, call us — we will always try to find a solution.',
  },
  {
    category: 'Reservations',
    question: 'Do you require a deposit?',
    answer:
      'Standard tables do not require a deposit. Private dining rooms and buyouts require a 25% deposit at the time of booking, refundable up to fourteen days before the event.',
  },
  {
    category: 'Dining',
    question: 'Can you accommodate dietary requirements?',
    answer:
      'Yes. We offer a full vegetarian and vegan version of the tasting menus, and can adapt for most allergies with forty-eight hours notice. Please tell us at the time of booking; we cannot guarantee a full menu for requirements communicated on the night.',
  },
  {
    category: 'Dining',
    question: 'How long does dinner take?',
    answer:
      'The Ember menu takes around two hours and fifteen minutes. Solstice is a three-and-a-half-hour experience. The kitchen sends courses at a considered pace — we ask you not to schedule anything too tight afterwards.',
  },
  {
    category: 'Dining',
    question: 'Is there a dress code?',
    answer:
      'No. We ask only that you come as you are comfortable. Most guests wear something they would be happy to spend an evening in. There is no jacket requirement and no uniform for the room.',
  },
  {
    category: 'Dining',
    question: 'Can children dine at Vespera?',
    answer:
      'We welcome guests over twelve for dinner. Younger children are welcome at lunch in Aarhus, where we offer a shorter menu. The intimacy of the Copenhagen room makes it less suited to small children in the evening.',
  },
  {
    category: 'Orders & Delivery',
    question: 'Where do you deliver?',
    answer:
      'We deliver pantry orders within Copenhagen (10 km), Aarhus (8 km) and central Stockholm. Delivery is 45 DKK, free over 750 DKK. Orders placed before 14:00 can be delivered the same day; otherwise the next working day.',
  },
  {
    category: 'Orders & Delivery',
    question: 'Can I collect an order from the restaurant?',
    answer:
      'Yes. Choose “Collect” at checkout and select a branch and time. Collection is from the host desk during opening hours. We will send a message when your order is ready.',
  },
  {
    category: 'Orders & Delivery',
    question: 'Can I return a pantry item?',
    answer:
      'Unopened pantry items can be returned within fourteen days for a full refund. Perishable bread, fresh produce and opened jars cannot be returned. If something arrives damaged, contact us within forty-eight hours and we will replace it.',
  },
  {
    category: 'Orders & Delivery',
    question: 'Do you offer gift boxes?',
    answer:
      'Yes. The Vespera Table gift box includes five house provisions and a cellar bottle, wrapped in linen with a handwritten card. We can deliver directly to the recipient with no price information included.',
  },
  {
    category: 'Private Dining',
    question: 'What private rooms do you have?',
    answer:
      'Copenhagen has The Cellar (up to 10 guests) and The Grain Room (up to 18). Aarhus has a private courtyard and four smaller rooms. Stockholm has The Salon (up to 12) and a chef’s table for six. Full buyouts are possible on selected dates.',
  },
  {
    category: 'Private Dining',
    question: 'Can you host a wedding or a large event?',
    answer:
      'We host intimate weddings and celebrations of up to forty guests across our rooms, and full buyouts of up to sixty. Our events team will build a menu and wine plan with you. Please allow at least eight weeks for larger events.',
  },
  {
    category: 'Accessibility',
    question: 'Is the restaurant wheelchair accessible?',
    answer:
      'Copenhagen and Aarhus have step-free entrances and accessible toilets. The Stockholm dining room is on the ground floor, though the doorway is narrow (78 cm) — please call ahead so we can prepare the entrance. Service dogs are always welcome.',
  },
  {
    category: 'Accessibility',
    question: 'Do you have a quiet table or a low-light option?',
    answer:
      'Yes. Tell us when booking and we will reserve the corner table by the window or the small room off the bar, both of which are quieter. We can also adjust lighting at your table if needed.',
  },
  {
    category: 'Gift Cards',
    question: 'Do you sell gift cards?',
    answer:
      'Gift cards can be bought in denominations from 500 DKK and are valid for twelve months. They can be used across all three restaurants, or on the online pantry. Order online and we will send a printed card by post.',
  },
]

export const faqCategories = ['All', 'Reservations', 'Dining', 'Orders & Delivery', 'Private Dining', 'Accessibility', 'Gift Cards']
