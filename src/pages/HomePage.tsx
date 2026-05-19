import { Link } from 'react-router-dom';
import { Heart, Compass, Users, Star, ArrowRight, Calendar, MapPin } from 'lucide-react';
import Button from '@/components/ui/Button';
import EventCard from '@/components/events/EventCard';
import ExperienceCard from '@/components/experiences/ExperienceCard';
import { EVENTS, EXPERIENCES } from '@/lib/data';
import styles from '@/pages/HomePage.module.css';

export default function HomePage() {
  const featuredEvents = EVENTS.slice(0, 3);
  const featuredExperiences = EXPERIENCES.slice(0, 3);

  return (
    <div className={styles.page}>
      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <div className={styles.heroBadge}>
            <Heart size={14} fill="currentColor" />
            Real connections. Real life.
          </div>
          <h1 className={styles.heroTitle}>
            Find Your Person
            <span className={styles.heroAccent}> IRL</span>
          </h1>
          <p className={styles.heroSub}>
            Peared curates meaningful dating events and experiences designed to help lonely hearts discover authentic connections — no swiping required.
          </p>
          <div className={styles.heroActions}>
            <Link to="/events">
              <Button size="lg">Explore Events</Button>
            </Link>
            <Link to="/experiences">
              <Button size="lg" variant="secondary">Browse Experiences</Button>
            </Link>
          </div>
          <div className={styles.heroStats}>
            <div className={styles.stat}>
              <strong>2,400+</strong>
              <span>Singles Connected</span>
            </div>
            <div className={styles.statDivider} />
            <div className={styles.stat}>
              <strong>180+</strong>
              <span>Events Hosted</span>
            </div>
            <div className={styles.statDivider} />
            <div className={styles.stat}>
              <strong>94%</strong>
              <span>Would Recommend</span>
            </div>
          </div>
        </div>
        <div className={styles.heroVisual}>
          <div className={styles.heroImgGrid}>
            <img src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=400&q=80" alt="couple" className={styles.heroImg1} />
            <img src="https://images.unsplash.com/photo-1517841905240-472988babdf9?w=400&q=80" alt="social" className={styles.heroImg2} />
            <img src="https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=400&q=80" alt="event" className={styles.heroImg3} />
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className={styles.howSection}>
        <div className={styles.container}>
          <div className={styles.sectionHead}>
            <h2>How Peared Works</h2>
            <p>Three simple steps to meaningful connections</p>
          </div>
          <div className={styles.steps}>
            <div className={styles.step}>
              <div className={styles.stepIcon} style={{ background: 'rgba(232,103,74,0.12)', color: 'var(--color-primary)' }}>
                <Compass size={28} />
              </div>
              <h3>Discover</h3>
              <p>Browse curated events and experiences tailored to help singles connect naturally.</p>
            </div>
            <div className={styles.stepArrow}><ArrowRight size={20} /></div>
            <div className={styles.step}>
              <div className={styles.stepIcon} style={{ background: 'rgba(124,92,191,0.12)', color: 'var(--color-accent)' }}>
                <Calendar size={28} />
              </div>
              <h3>Join</h3>
              <p>Register for events and experiences that match your interests and relationship goals.</p>
            </div>
            <div className={styles.stepArrow}><ArrowRight size={20} /></div>
            <div className={styles.step}>
              <div className={styles.stepIcon} style={{ background: 'rgba(60,170,110,0.12)', color: 'var(--color-success)' }}>
                <Heart size={28} />
              </div>
              <h3>Connect</h3>
              <p>Meet attendees, send connection requests, and start 1:1 conversations after events.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Events */}
      <section className={styles.section}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <div>
              <h2>Upcoming Events</h2>
              <p>Curated experiences for meaningful connection</p>
            </div>
            <Link to="/events">
              <Button variant="secondary" size="sm">View All Events</Button>
            </Link>
          </div>
          <div className={styles.grid3}>
            {featuredEvents.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        </div>
      </section>

      {/* Featured Experiences */}
      <section className={styles.section} style={{ background: 'var(--color-surface-alt)' }}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <div>
              <h2>Curated Experiences</h2>
              <p>Vendor-crafted activities designed for connection</p>
            </div>
            <Link to="/experiences">
              <Button variant="secondary" size="sm">View All</Button>
            </Link>
          </div>
          <div className={styles.grid3}>
            {featuredExperiences.map((exp) => (
              <ExperienceCard key={exp.id} experience={exp} />
            ))}
          </div>
        </div>
      </section>

      {/* Social proof */}
      <section className={styles.testimonialSection}>
        <div className={styles.container}>
          <div className={styles.sectionHead}>
            <h2>Love Stories That Started Here</h2>
            <p>Real people, real connections</p>
          </div>
          <div className={styles.testimonials}>
            {[
              {
                text: 'I met my partner at the Paint & Pair event. We ended up collaborating on a canvas and haven\'t stopped talking since. Peared changed my life.',
                name: 'Sarah & Tom',
                location: 'New York',
                avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&q=80',
              },
              {
                text: 'As a serious introvert, I was terrified of dating events. The Sound Bath experience was so low-pressure and genuine. I found my person there.',
                name: 'Priya M.',
                location: 'Brooklyn',
                avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=80&q=80',
              },
              {
                text: 'The scavenger hunt was the most fun I had all year. My partner and I still joke about the clue that made us both completely lost. Best. Date. Ever.',
                name: 'Marcus K.',
                location: 'Manhattan',
                avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&q=80',
              },
            ].map((t, i) => (
              <div key={i} className={styles.testimonial}>
                <div className={styles.stars}>
                  {[1,2,3,4,5].map((s) => <Star key={s} size={14} fill="currentColor" color="var(--color-secondary)" />)}
                </div>
                <p>{t.text}</p>
                <div className={styles.tAuthor}>
                  <img src={t.avatar} alt={t.name} className={styles.tAvatar} />
                  <div>
                    <strong>{t.name}</strong>
                    <span><MapPin size={12} />{t.location}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className={styles.ctaSection}>
        <div className={styles.ctaInner}>
          <Users size={36} />
          <h2>Ready to find your person?</h2>
          <p>Join thousands of singles discovering meaningful connections through real-world events.</p>
          <div className={styles.ctaActions}>
            <Link to="/events"><Button size="lg" variant="secondary">Browse Events</Button></Link>
            <Link to="/vendor"><Button size="lg" variant="ghost">Become a Vendor</Button></Link>
          </div>
        </div>
      </section>
    </div>
  );
}
