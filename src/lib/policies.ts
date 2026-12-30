import { business, contact } from './site';

/** First drafts, written from how the shop works today. Read and correct them before the site goes live. */
type Block = string | string[];
export interface Policy { title: string; body: [string, Block[]][] }
const who = business.legalName || 'Urban Sports Studio';

export const policies = (delivery: { freeAbove: number; charge: number }): Record<string, Policy> => ({
  shipping: {
    title: 'Shipping',
    body: [
      ['Charges', [`Delivery costs ₹${delivery.charge} per order. It is free on orders of ₹${delivery.freeAbove.toLocaleString('en-IN')} or more.`]],
      ['When it arrives', ['We confirm stock and give you a delivery date when we confirm your order. Customised gear and team kit take longer because they are made for you. We tell you the date before we start.']],
      ['If it arrives damaged', ['Take photos of the box and the item and send them to us within 48 hours of delivery. We will replace it or refund you.']],
    ],
  },
  refunds: {
    title: 'Refunds and returns',
    body: [
      ['Returning an item', ['You can return an unused item within 7 days of delivery. Keep the tags and packaging. Message us first with your order number and we will arrange it.']],
      ['What we can’t take back', [['Bats that have been knocked in, oiled or played with', 'Anything customised with a name, number or logo', 'Protective gear worn against the skin, once opened']], ],
      ['Wrong or faulty items', ['If we sent the wrong item or it is faulty, we pay for the return and replace it or refund you in full. This covers customised items too.']],
      ['Getting your money back', ['We refund you within 7 working days of checking the returned item, the same way you paid.']],
      ['Cancelling', ['You can cancel any time before we ship. Customised orders can be cancelled until we start making them.']],
    ],
  },
  terms: {
    title: 'Terms',
    body: [
      ['Who you are dealing with', [`This website is run by ${who}, ${contact.city}.`]],
      ['Orders', ['Placing an order on the website is a request to buy. The sale is made when we confirm it with you. If an item is out of stock or the price was shown wrongly, we tell you and you can cancel at no cost.']],
      ['Prices', ['Prices are in Indian rupees and include taxes. Delivery is shown before you order.']],
      ['Custom designs', ['You must have the right to use any name, logo or picture you ask us to print.']],
      ['Demo auction', ['The auction game on this site uses made-up points. No money is involved.']],
      ['Law', ['Indian law applies. Courts in Gurugram, Haryana have jurisdiction.']],
    ],
  },
  privacy: {
    title: 'Privacy',
    body: [
      ['What we keep', ['When you order we keep your name, phone number, address, email if you give one, and what you bought. We use this to deliver your order, help you afterwards and keep the records the law asks for.']],
      ['Who sees it', ['Our team, the courier who delivers to you, and the companies that host this website and its database. We don’t sell your details.']],
      ['On your device', ['Your cart is saved in your browser so it is there when you come back. We don’t use advertising cookies.']],
      ['Your choices', ['Ask us to show, correct or delete your details, or withdraw your consent, by writing to the email on this page. We may have to keep invoices for tax.']],
      ['League players', ['If you registered for USCL, the league website has its own registration details.']],
    ],
  },
  help: {
    title: 'Help and complaints',
    body: [
      ['Start here', ['Message or email us with your order number. Most problems are sorted out in that chat.']],
      ['Grievance officer', [`${business.grievanceOfficer || 'Urban Sports Studio'}, ${contact.email}. We acknowledge a complaint within 48 hours and resolve it within one month.`]],
      ['Still not solved', ['You can call the National Consumer Helpline on 1915.']],
    ],
  },
});
