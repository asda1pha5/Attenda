import { useState } from 'react';
import gathering from '../assets/family-celebration-hero-v2.png';
import shower from '../assets/family-baby-shower.png';
import birthday from '../assets/family-birthday.png';
import graduation from '../assets/family-graduation.png';

const occasions = [
  { name: 'Family gatherings', image: gathering, alt: 'Three generations gathered around a cake', guest: 'Olivia', icon: 'M15 21v-2a6 6 0 0 0-12 0v2 M13 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0 M16 3a4 4 0 0 1 0 8 M18 14q4 1 4 6v1' },
  { name: 'Baby showers', image: shower, alt: 'Family smiling over a baby blanket', guest: 'Avery', icon: 'M2 10h18l2-3 M2 10a8 8 0 0 1 8-8v8 M2 10a9 7 0 0 0 18 0 M9 20a2 2 0 1 1-4 0 2 2 0 1 1 4 0 M18 20a2 2 0 1 1-4 0 2 2 0 1 1 4 0' },
  { name: 'Birthdays', image: birthday, alt: 'A family celebrating a birthday together', guest: 'Sam', icon: 'M2 21h20 M4 21v-9q0-2 2-2h12q2 0 2 2v9 M4 15q2 3 4 0 2-3 4 0 2 3 4 0 2-3 4 0 M7 10V7m5 3V7m5 3V7 M7 4V3m5 1V2m5 2V3' },
  { name: 'Graduations', image: graduation, alt: 'A graduate celebrating with her family', guest: 'Maya', icon: 'M1 9l11-5 11 5-11 5z M5 11v6q7 5 14 0v-6 M22 10v7' },
];

export default function CelebrationGallery({ children }) {
  const [active, setActive] = useState(occasions[0]);
  return <>
    <section className="landing-hero">
      {children}
      <div className="celebration-photo" aria-live="polite">
        <img src={active.image} alt={active.alt} fetchPriority="high" />
        <svg className="celebration-rays" viewBox="0 0 72 72" aria-hidden="true">
          <path d="M9 31Q14 15 14 6M28 42Q44 24 52 18M40 61Q55 55 68 54" />
        </svg>
        <div className="rsvp-example">
          <svg viewBox="0 0 32 32" aria-hidden="true">
            <path d="M3 13l13-10 13 10v15H3z" fill="#d4dfc9"/>
            <path d="M7 16V7h18v9l-9 6z" fill="#fffdf6"/>
            <path d="M3 13l13 9 13-9M3 28l10-8m6 0 10 8"/>
            <path d="M16 18c-9-5-3-9 0-6 3-3 9 1 0 6" fill="#b97f4b" stroke="none"/>
          </svg>
          <div><small>New RSVP</small><strong>{active.guest} is attending!</strong></div>
        </div>
      </div>
    </section>
    <div className="occasion-bar" role="group" aria-label="Choose a celebration photo">
      {occasions.map(item => <button type="button" key={item.name} aria-pressed={item === active} onClick={() => setActive(item)}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d={item.icon} /></svg>{item.name}
      </button>)}
    </div>
  </>;
}
