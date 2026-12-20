import s from './style.module.css'

const address = 'Dubininskaya Ulitsa, 96, Moscow, Russia, 115093'
const query = encodeURIComponent(address)

export default function Footer() {
  return <footer className={'container ' + s.footer}>
    <h2>Contact</h2>
    <div className={s.contacts}>
      <div><h3>Phone</h3><a href="tel:+74993506604">+7 (499) 350-66-04</a></div>
      <div>
        <h3>Socials</h3>
        <div className={s.socials}>
          <a href="https://www.instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram">
            <svg viewBox="0 0 40 40" fill="currentColor" aria-hidden="true">
              <rect x="1" y="1" width="38" height="38" rx="10" />
              <circle cx="20" cy="20" r="8" fill="white" /><circle cx="30" cy="10" r="2.5" fill="white" />
            </svg>
          </a>
          <a href="https://wa.me/74993506604" target="_blank" rel="noreferrer" aria-label="WhatsApp">
            <svg viewBox="0 0 40 40" fill="currentColor" aria-hidden="true">
              <path d="M2 39l2.7-9A19 19 0 1 1 11 36Z"/>
              <path fill="white" d="M11 10q-5 6 3 15t15 5q4-5-1-6l-4-2-3 3q-4-2-6-6l3-3-3-7q-2-1-4 1Z"/>
            </svg>
          </a>
        </div>
      </div>
      <div><h3>Address</h3><a target="_blank" rel="noreferrer" href={'https://maps.google.com/?q=' + query}>{address}</a></div>
      <div><h3>Working Hours</h3><p>24 hours a day</p></div>
    </div>
    <iframe title="Store location" loading="lazy" referrerPolicy="no-referrer"
      src={'https://www.google.com/maps?q=' + query + '&z=14&output=embed'} />
  </footer>
}
