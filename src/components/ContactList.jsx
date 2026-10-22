import { contacts } from "../content/site.js"

// withSupport adds the product support address (used on /contact).
export default function ContactList({ withSupport = false }) {
  return (
    <ul className="contact-list">
      {contacts.filter(item => withSupport || !item.support).map(item => (
        <li key={item.label}>
          <span>{item.label}</span>
          <a
            href={item.href}
            {...(item.external ? { target: "_blank", rel: "noreferrer" } : {})}
          >
            {item.text}
          </a>
        </li>
      ))}
    </ul>
  )
}
