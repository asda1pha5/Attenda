import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../lib/useAuth';
import { useSeoMetadata } from '../lib/useSeoMetadata';
import { trackFunnelEvent } from '../lib/funnelAnalytics';
import CelebrationGallery from '../components/CelebrationGallery';
import stationeryImage from '../assets/landing-stationery.png';
import InvitationDemo from '../components/InvitationDemo';

export default function Landing() {
  const { user } = useAuth();
  useSeoMetadata({
    title: 'Attendaa | RSVP pages for family milestones',
    description: 'Create a beautiful RSVP page for baby showers, birthdays, graduations, reunions, and the family milestones worth gathering for.',
    path: '/',
  });

  useEffect(() => {
    void trackFunnelEvent('landing_view');

    const sections = document.querySelectorAll('.landing-reveal');
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add('is-visible')),
      { threshold: 0.16 }
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const startLink = '/create';

  return (
    <main className="landing-page">
      <CelebrationGallery>
        <div className="landing-copy">
          <p className="landing-eyebrow">Plan, invite, celebrate</p>
          <h1>The easy yes<br /> for family<br /> <em>milestones.</em></h1>
          <p className="landing-lede">Create a beautiful invitation, share one link, and track every RSVP in one place.</p>
          <div className="landing-actions">
            <Link className="primary-btn landing-primary" to={startLink} onClick={() => void trackFunnelEvent('landing_cta_clicked', { placement: 'hero' }, user?.id)}>
              Create a free event <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d="M3 12h17m-7-7 7 7-7 7"/></svg>
            </Link>
            <a className="landing-text-link" href="#how-it-works">How it works</a>
          </div>
          <p className="landing-note">Free to start. No card required.</p>
        </div>
      </CelebrationGallery>

      <InvitationDemo />
      <section className="landing-section landing-reveal" id="how-it-works">
        <p className="landing-eyebrow">BUILT FOR FAMILY MILESTONES</p>
        <h2>From invite to headcount in three simple steps.</h2>
        <div className="landing-walkthroughs">
          <article><img src="/marketing/brunch-live-hub-styles.png" alt="Real Attendaa Hub styling controls" /><div><span>01 · MAKE IT YOURS</span><h3>Start with the details, then choose the feeling.</h3><p>Add your flyer, date, place, and the invitation look that fits your celebration.</p></div></article>
          <article><img src="/marketing/attendaa-live-rsvp-story.png" alt="Real Attendaa RSVP page with a Send RSVP callout" /><div><span>02 · SHARE ONE LINK</span><h3>Give guests a page they’ll actually want to open.</h3><p>Text it, add it to an invitation, or share it anywhere your people are gathering.</p></div></article>
          <article><img src="/marketing/attendaa-live-guestbook-story.png" alt="Real Attendaa guest book and photo album page section" /><div><span>03 · KEEP THE CELEBRATION CLOSE</span><h3>More than a headcount.</h3><p>Keep guests’ wishes in the guest book. Signature adds a photo album for the celebration.</p></div></article>
        </div>
      </section>

      <section className="landing-signature landing-reveal" id="signature">
        <div>
          <p className="landing-eyebrow">ATTENDAA SIGNATURE</p>
          <h2>For the invitation they will remember, not just the RSVP.</h2>
          <p>Make it feel custom, keep the details for your people, and give guests a place to return to after the day—with elevated looks, privacy, reminders, music, photos, and more.</p>
          <p className="landing-signature-price">$19 one time for one event · no automatic renewal</p>
        </div>
        <Link className="secondary-btn" to="/upgrade" onClick={() => void trackFunnelEvent('signature_interest_clicked', { placement: 'landing' }, user?.id)}>Explore Signature</Link>
      </section>

      <section className="landing-stationery landing-reveal" aria-label="Attendaa invitation stationery">
        <img src={stationeryImage} alt="Elegant invitation cards and an RSVP envelope" />
        <div className="landing-stationery-copy">
          <p className="landing-eyebrow">THE DETAILS, BEAUTIFULLY HELD</p>
          <h2>More than a form. A warm welcome to your event.</h2>
          <p>Give guests a thoughtful first impression, then give yourself a simple way to stay organized.</p>
        </div>
      </section>

      <section className="landing-section landing-occasions landing-reveal">
        <p className="landing-eyebrow">ONE LINK, THE PEOPLE WHO MATTER</p>
        <h2>Made for the family milestones worth showing up for.</h2>
        <div><span>Baby showers</span><span>Birthdays</span><span>Graduations</span><span>Family reunions</span><span>Anniversaries</span><span>Welcome-home gatherings</span></div>
      </section>

      <section className="landing-final-cta landing-reveal">
        <h2>Ready to make your next family milestone feel special?</h2>
        <Link className="primary-btn landing-primary" to={startLink} onClick={() => void trackFunnelEvent('landing_cta_clicked', { placement: 'footer' }, user?.id)}>Create your free event</Link>
        <p>Planning a shower? Explore the <Link to="/baby-shower-rsvp">baby shower RSVP guide</Link>, <Link to="/baby-shower-wording">invitation wording tool</Link>, and <Link to="/baby-shower-rsvp-reminder">RSVP reminder examples</Link>.</p>
        <Link className="landing-help-link" to="/help">Need a hand? Contact Attendaa support</Link>
      </section>
    </main>
  );
}
