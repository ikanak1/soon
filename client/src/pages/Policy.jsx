import { useParams } from 'react-router-dom';

// Sample wording for a demo store. Replace with your real policies.
const pages = {
  returns: ['Return policy', ['Return unused items in their original packaging within 7 days of delivery.', 'Refunds are made within 5 to 7 working days after we check the item.']],
  shipping: ['Shipping policy', ['Delivery is free on every order.', 'Orders usually arrive in 3 to 7 working days.']],
  privacy: ['Privacy policy', ['We use your name, contact details and address only to process your order.', 'Your cart and theme choice are saved in your browser.']],
  contact: ['Contact us', ['Email: support@soon.example', 'Hours: Monday to Saturday, 10 am to 6 pm.']],
};

export default function Policy() {
  const [title, lines] = pages[useParams().page] || ['Page not found', []];
  return <><h1>{title}</h1>{lines.map((l) => <p key={l}>{l}</p>)}</>;
}
