import { useEffect, useState, type MouseEvent } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ArrowLeft, ArrowRight, BookOpen, CalendarDays, Cross, HandCoins, HeartHandshake, Menu, Phone, PlayCircle, UserRoundPlus, UsersRound, X } from 'lucide-react';
import { ErrorBoundary } from '@/components/error-boundary';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import NotFound from '@/pages/not-found';
import { Link, Route, Switch, Router as WouterRouter } from 'wouter';

const queryClient = new QueryClient();

const pathways = [
  { slug: 'events', title: 'Parish events', body: 'Gather for worship, fellowship, and the life we share as a parish.', icon: CalendarDays },
  { slug: 'formation', title: 'Faith formation', body: 'Grow in faith at every age and every stage of the journey.', icon: BookOpen },
  { slug: 'ministries', title: 'Ministries & service', body: 'Put your gifts to work in service of neighbors and community.', icon: HeartHandshake },
  { slug: 'livestream', title: 'Watch the livestream', body: 'Find the parish’s weekend Mass livestream and recording information.', icon: PlayCircle },
  { slug: 'giving', title: 'Maintenance Campaign', body: 'Support parish maintenance through online giving.', icon: HandCoins },
  { slug: 'newcomers', title: 'Register as a newcomer', body: 'Learn how Catholics moving to Willow Grove can register.', icon: UserRoundPlus },
  { slug: 'families', title: 'Children & families', body: 'Find the parish’s information about faith formation and sacramental preparation.', icon: UsersRound },
];

type InfoPageContent = {
  eyebrow: string;
  title: string;
  intro: string;
  sections: { heading: string; body: string[] }[];
};

const infoPages: Record<string, InfoPageContent> = {
  visit: {
    eyebrow: 'Plan a visit',
    title: 'All are welcome at Saint David.',
    intro: 'Saint David welcomes Catholics moving into the Willow Grove area to its parish community.',
    sections: [
      { heading: 'Rectory hours', body: ['Monday–Thursday: 9:00 AM–5:00 PM.', 'Friday: 9:00 AM–3:30 PM.', 'The rectory is closed each day from 12:00–1:00 PM for lunch.'] },
    ],
  },
  welcome: {
    eyebrow: 'Welcome to Saint David',
    title: 'A place to begin.',
    intro: 'Saint David Roman Catholic Church is a parish community in Willow Grove, Pennsylvania. Its welcome begins with the words: “It all begins with Baptism.”',
    sections: [
      { heading: 'Come worship with us', body: ['Saturday Vigil Mass is at 4:00 PM. Sunday Masses are at 7:00 AM, 9:00 AM, and 11:00 AM.', 'All are welcome to join the parish in person.'] },
      { heading: 'Connect with the parish', body: ['For registration, parish events, or questions, call the rectory at 215-657-0252.'] },
    ],
  },
  events: {
    eyebrow: 'Parish events',
    title: 'Gather, grow, and serve.',
    intro: 'The parish shares faith formation opportunities, social events, and service projects as part of parish life.',
    sections: [
      { heading: 'Pancake Breakfast', body: ['The Pancake Breakfast listed on the parish website has already passed. Call the rectory at 215-657-0252 to ask about future breakfasts.'] },
      { heading: 'Upcoming opportunities', body: ['For current event dates and details about faith formation, social events, or service projects, call the rectory at 215-657-0252.'] },
    ],
  },
  formation: {
    eyebrow: 'Faith formation',
    title: 'Keep growing in faith.',
    intro: 'Faith formation opportunities are part of Saint David’s parish events.',
    sections: [
      { heading: 'Learn about opportunities', body: ['The parish shares upcoming faith formation opportunities along with social events and service projects.', 'For current dates and program details, call the rectory at 215-657-0252.'] },
    ],
  },
  ministries: {
    eyebrow: 'Ministries & service',
    title: 'Faith lived together.',
    intro: 'Saint David’s parish community includes service projects and opportunities to take part in parish life.',
    sections: [
      { heading: 'Find a way to participate', body: ['For current service opportunities and details about getting involved, call the rectory at 215-657-0252.'] },
      { heading: 'Volunteer', body: ['Call the rectory at 215-657-0252 to ask about current volunteer opportunities.'] },
    ],
  },
  livestream: {
    eyebrow: 'Online resources',
    title: 'Join Sunday Mass from home.',
    intro: 'The parish lists a livestream with its Sunday Masses at 7:00 AM, 9:00 AM, and 11:00 AM.',
    sections: [
      { heading: 'Weekend recordings', body: ['Recordings of weekend Mass are available through the St. David Livestream in the parish’s online resources.'] },
      { heading: 'In-person schedule', body: ['Saturday Vigil: 4:00 PM. Sunday: 7:00 AM, 9:00 AM, and 11:00 AM.'] },
    ],
  },
  giving: {
    eyebrow: 'Maintenance Campaign',
    title: 'Support the parish.',
    intro: 'Saint David’s public information invites donations to the Maintenance Campaign.',
    sections: [
      { heading: 'Questions about giving?', body: ['For information about the campaign, call the rectory at 215-657-0252.'] },
    ],
  },
  newcomers: {
    eyebrow: 'New to Willow Grove?',
    title: 'Find a parish home.',
    intro: 'Saint David welcomes Catholics moving into the Willow Grove, Pennsylvania area.',
    sections: [
      { heading: 'Rectory hours', body: ['Monday–Thursday: 9:00 AM–5:00 PM. Friday: 9:00 AM–3:30 PM. Closed daily from 12:00–1:00 PM.'] },
    ],
  },
  families: {
    eyebrow: 'Children & families',
    title: 'Faith begins with Baptism.',
    intro: '“It all begins with Baptism” is Saint David’s message about the beginning of parish life.',
    sections: [
      { heading: 'Faith formation', body: ['The parish shares faith formation opportunities through its parish events. For current details about children and family programs, call the rectory at 215-657-0252.'] },
      { heading: 'Sacramental preparation', body: ['For information about sacramental preparation, call the rectory at 215-657-0252.'] },
    ],
  },
  'parish-life': {
    eyebrow: 'Parish life',
    title: 'A community of faith, worship, and service.',
    intro: 'Saint David brings people together for worship, faith formation, social events, and service projects.',
    sections: [
      { heading: 'Stay connected', body: ['The parish sends updates and a weekly newsletter through FlockNote.', 'Sign up at stdavidrcc.flocknote.com or text STDAVIDWG to 84576.'] },
      { heading: 'Get involved', body: ['For current events, faith formation opportunities, and service projects, call the rectory at 215-657-0252.'] },
    ],
  },
  newsletter: {
    eyebrow: 'FlockNote',
    title: 'Parish updates in your inbox.',
    intro: 'Saint David sends parish updates and a weekly newsletter through FlockNote.',
    sections: [
      { heading: 'Sign up for updates', body: ['Open the Saint David FlockNote newsletter to receive parish updates.', 'You can also text STDAVIDWG to 84576.'] },
    ],
  },
  baptism: {
    eyebrow: 'Rooted in the sacraments',
    title: 'It all begins with Baptism.',
    intro: 'Baptism is the parish’s stated beginning of a life in the Saint David community.',
    sections: [
      { heading: 'Ask about preparation', body: ['For information about Baptism and sacramental preparation, call the rectory at 215-657-0252.'] },
    ],
  },
};

const flocknoteUrl = 'https://stdavidrcc.flocknote.com/note/40058625';
const givingUrl = 'https://www.parishgiving.org/index?e=43B0EBEC70F6838FBEEE99C6AB77EBD465DA73D4E337484C';
const resiEmbedId = '38c1ae47-cb5f-497c-a299-4026cef72d25';
const parishTimeZone = 'America/New_York';

type UpcomingParishDay = {
  key: string;
  dateLabel: string;
  events: { time: string; name: string }[];
};

function getZonedDateParts(date: Date) {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: parishTimeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(date);
  const values = Object.fromEntries(parts.map(({ type, value }) => [type, value]));
  return {
    year: Number(values.year),
    month: Number(values.month),
    day: Number(values.day),
    hour: Number(values.hour),
    minute: Number(values.minute),
  };
}

function makeParishDateTime(dateOnly: Date, hour: number, minute: number) {
  const desiredUtc = Date.UTC(dateOnly.getUTCFullYear(), dateOnly.getUTCMonth(), dateOnly.getUTCDate(), hour, minute);
  let result = new Date(desiredUtc);
  for (let attempt = 0; attempt < 2; attempt += 1) {
    const observed = getZonedDateParts(result);
    const observedUtc = Date.UTC(observed.year, observed.month - 1, observed.day, observed.hour, observed.minute);
    result = new Date(desiredUtc - (observedUtc - result.getTime()));
  }
  return result;
}

function getEasterSunday(year: number) {
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31);
  const day = ((h + l - 7 * m + 114) % 31) + 1;
  return new Date(Date.UTC(year, month - 1, day));
}

function getUpcomingParishDays() {
  const now = new Date();
  const todayParts = getZonedDateParts(now);
  const today = new Date(Date.UTC(todayParts.year, todayParts.month - 1, todayParts.day));
  const dateFormatter = new Intl.DateTimeFormat('en-US', { timeZone: parishTimeZone, weekday: 'long', month: 'long', day: 'numeric' });
  const timeFormatter = new Intl.DateTimeFormat('en-US', { timeZone: parishTimeZone, hour: 'numeric', minute: '2-digit', timeZoneName: 'short' });
  const days: UpcomingParishDay[] = [];

  for (let offset = 0; offset < 14; offset += 1) {
    const date = new Date(today);
    date.setUTCDate(today.getUTCDate() + offset);
    const weekday = date.getUTCDay();
    const schedule: { hour: number; minute: number; name: string }[] = [];
    const month = date.getUTCMonth();
    const dayOfMonth = date.getUTCDate();
    const summerWeekdayMass = (month === 5 && dayOfMonth >= 8) || (month > 5 && month < 8) || (month === 8 && dayOfMonth <= 7);

    if (weekday >= 1 && weekday <= 5) {
      schedule.push({ hour: summerWeekdayMass ? 8 : 6, minute: summerWeekdayMass ? 0 : 30, name: 'Daily Mass' });
    } else if (weekday === 6) {
      schedule.push({ hour: 8, minute: 0, name: 'Daily Mass' });
      const easter = getEasterSunday(date.getUTCFullYear());
      const holySaturday = new Date(easter);
      holySaturday.setUTCDate(holySaturday.getUTCDate() - 1);
      if (date.getTime() !== holySaturday.getTime()) {
        schedule.push({ hour: 8, minute: 30, name: 'Confession until 9:30 AM' });
      }
      schedule.push({ hour: 16, minute: 0, name: 'Saturday Vigil Mass' });
    } else {
      schedule.push(
        { hour: 7, minute: 0, name: 'Sunday Mass' },
        { hour: 9, minute: 0, name: 'Sunday Mass' },
        { hour: 11, minute: 0, name: 'Sunday Mass' },
      );
    }

    const upcomingEvents = schedule
      .map((event) => ({ ...event, startsAt: makeParishDateTime(date, event.hour, event.minute) }))
      .filter((event) => event.startsAt.getTime() >= now.getTime())
      .sort((a, b) => a.startsAt.getTime() - b.startsAt.getTime())
      .map((event) => ({ time: timeFormatter.format(event.startsAt), name: event.name }));

    if (upcomingEvents.length > 0) {
      const dateForDisplay = new Date(date);
      dateForDisplay.setUTCHours(12);
      days.push({
        key: `${date.getUTCFullYear()}-${String(date.getUTCMonth() + 1).padStart(2, '0')}-${String(date.getUTCDate()).padStart(2, '0')}`,
        dateLabel: dateFormatter.format(dateForDisplay),
        events: upcomingEvents,
      });
    }
  }
  return days;
}

function ResiLivestream() {
  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://control.resi.io/webplayer/loader.min.js';
    script.type = 'application/javascript';
    script.async = true;
    document.body.appendChild(script);
    return () => script.remove();
  }, []);

  return (
    <div className="livestream-frame" id="livestream-player" aria-label="Saint David live video player">
      <div id="resi-video-player" data-embed-id={resiEmbedId} />
    </div>
  );
}

function getInfoPageHref(slug: string) {
  return slug === 'livestream' ? '/info/livestream#livestream-player' : `/info/${slug}`;
}

function PageLink({ slug, label, className = 'text-link', id }: { slug: string; label: string; className?: string; id?: string }) {
  return (
    <Link className={className} href={getInfoPageHref(slug)} data-testid={id}>
      {label}<ArrowRight size={15} aria-hidden="true" />
    </Link>
  );
}

function scrollToPageAnchor(id: string) {
  const target = document.getElementById(id);
  if (!target) return;
  const root = document.documentElement;
  const previousScrollBehavior = root.style.scrollBehavior;
  root.style.scrollBehavior = 'auto';
  target.scrollIntoView({ behavior: 'auto', block: 'start' });
  root.style.scrollBehavior = previousScrollBehavior;
}

function handleSectionAnchor(event: MouseEvent<HTMLAnchorElement>, id: string) {
  event.preventDefault();
  const hash = `#${id}`;
  if (window.location.hash !== hash) window.history.pushState({}, '', hash);
  scrollToPageAnchor(id);
}

function ParishHome() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    const hash = window.location.hash;
    if (!hash) return;
    const targetId = decodeURIComponent(hash.slice(1));
    const frame = window.requestAnimationFrame(() => {
      scrollToPageAnchor(targetId);
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

  return (
    <div className="site-shell">
      <div className="topline">
        <div className="topline-inner">
          <span>Saint David Roman Catholic Church · Willow Grove, Pennsylvania</span>
          <a href="tel:+12156570252" data-testid="link-top-phone">Rectory <span aria-hidden="true">·</span> 215-657-0252</a>
        </div>
      </div>
      <header className="nav-wrap">
        <nav className="nav" aria-label="Main navigation">
          <a className="brand" href="#home" aria-label="Saint David Parish home" data-testid="link-home">
            <span className="brand-mark"><Cross size={23} strokeWidth={1.6} aria-hidden="true" /></span>
            <span className="brand-name">Saint David Parish<span className="brand-sub">Willow Grove, Pennsylvania</span></span>
          </a>
          <div className="nav-links">
            <a href="#welcome" data-testid="link-nav-welcome">Welcome</a>
            <a href="#worship" onClick={(event) => handleSectionAnchor(event, 'worship')} data-testid="link-nav-worship">Worship</a>
            <a href="#contact" onClick={(event) => handleSectionAnchor(event, 'contact')} data-testid="link-nav-contact">Contact</a>
          </div>
          <PageLink slug="visit" label="Plan a visit" className="nav-cta" id="link-nav-visit" />
          <button className="menu-toggle" type="button" aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)} data-testid="button-mobile-menu">
            {menuOpen ? <X size={23} /> : <Menu size={23} />}
          </button>
          {menuOpen && (
            <div className="mobile-menu">
              <a href="#welcome" onClick={closeMenu}>Welcome</a>
              <a href="#worship" onClick={(event) => { handleSectionAnchor(event, 'worship'); closeMenu(); }}>Worship</a>
              <a href="#contact" onClick={(event) => { handleSectionAnchor(event, 'contact'); closeMenu(); }}>Contact</a>
              <Link href="/info/visit" onClick={closeMenu}>Plan a visit <ArrowRight size={14} /></Link>
            </div>
          )}
        </nav>
      </header>

      <main id="home">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-content">
            <div className="eyebrow">A parish for every season of life</div>
            <h1 id="hero-title">A spiritual home.<br /><em>A life of faith.</em></h1>
            <p className="hero-copy">At Saint David, faith begins at the font and grows through worship, learning, service, and the people who walk beside us.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#worship" data-testid="link-hero-mass">Mass & confession times <ArrowRight size={16} /></a>
              <a className="button button-ghost" href="#welcome" data-testid="link-hero-welcome">Find your place</a>
            </div>
          </div>
          <div className="hero-note">Illustrative artwork · not a photograph of the parish</div>
          <div className="mass-ribbon" aria-label="Weekend Mass times">
            <div className="ribbon-heading"><small>Come worship with us</small><strong>Weekend Mass</strong></div>
            <div className="ribbon-item"><strong>4:00 PM</strong><span>Saturday Vigil</span></div>
            <div className="ribbon-item"><strong>7 · 9 · 11 AM</strong><span>Sunday Mass</span></div>
            <div className="ribbon-item"><strong>All are welcome</strong><span>Come as you are</span></div>
          </div>
        </section>

        <section className="section" id="welcome">
          <div className="section-inner welcome-grid">
            <div className="welcome-art">
              <img src="/images/sanctuary-illustration.png" alt="Illustrative interpretation of a welcoming church sanctuary; not Saint David's actual church interior." />
              <div className="art-caption">A place to belong, believe, and begin again</div>
            </div>
            <div className="welcome-copy">
              <div className="section-label">Welcome to Saint David</div>
              <h2>Faith grows best<br />in good company.</h2>
              <p>Whether you are returning to the Church, looking for a parish to call home, or simply curious, there is a place for you here. We gather around the Eucharist and carry that hope into daily life.</p>
              <p>Come for a Sunday Mass. Stay to meet someone. Take the next step when you are ready.</p>
              <PageLink slug="welcome" label="Meet the parish" id="link-meet-parish" />
            </div>
          </div>
        </section>

        <section className="section pathways" id="pathways">
          <div className="section-inner">
            <div className="section-head">
              <div className="section-label">A place to begin</div>
              <h2>Find your way into parish life.</h2>
              <p className="section-intro">There are many ways to belong, grow, and give. Explore what is happening at Saint David and find the next step that feels right for you.</p>
            </div>
            <div className="pathway-grid">
              {pathways.map(({ slug, title, body, icon: Icon }, index) => {
                const cardContent = (
                  <>
                    <Icon className="pathway-icon" strokeWidth={1.5} aria-hidden="true" />
                    <h3>{title}</h3>
                    <p>{body}</p>
                    <span className="pathway-arrow"><ArrowRight size={17} aria-hidden="true" /></span>
                  </>
                );
                return slug === 'giving'
                  ? <a className="pathway" href={givingUrl} target="_blank" rel="noopener noreferrer" key={title} data-testid={`link-pathway-${index}`}>{cardContent}</a>
                  : <Link className="pathway" href={getInfoPageHref(slug)} key={title} data-testid={`link-pathway-${index}`}>{cardContent}</Link>;
              })}
            </div>
          </div>
        </section>

        <section className="section sacraments" id="sacraments">
          <div className="section-inner sacrament-layout">
            <div>
              <div className="section-label">Rooted in the sacraments</div>
              <h2>It all begins<br />with Baptism.</h2>
              <p className="section-intro">Baptism is the beginning of a lifelong journey of faith: welcomed into the Church, nourished in worship, and sent to love and serve.</p>
              <div className="sacrament-tags" aria-label="Ways to grow in faith"><span>Baptism</span><span>Faith formation</span><span>Worship</span><span>Service</span></div>
            </div>
            <div className="baptism-quote">
              <span>“A beginning held by a community.”</span>
              <p>Saint David walks with individuals and families as faith takes root and grows. Reach out to the parish to learn about sacramental preparation and the next steps for your family.</p>
              <PageLink slug="baptism" label="Ask about Baptism" id="link-baptism" />
            </div>
          </div>
        </section>

        <section className="section schedule">
          <div className="section-inner">
            <div className="section-head" id="worship">
              <div className="section-label">Gather in prayer</div>
              <h2>Worship at Saint David.</h2>
              <p className="section-intro">Come celebrate the Eucharist, spend time in quiet prayer, or receive the Sacrament of Reconciliation.</p>
            </div>
            <div className="schedule-layout">
              <div className="schedule-card">
                <h3>Mass & confession</h3>
                <div className="schedule-row"><span>Saturday Vigil</span><strong>4:00 PM</strong></div>
                <div className="schedule-row"><span>Sunday</span><strong>7:00 AM · 9:00 AM · 11:00 AM</strong></div>
                <div className="schedule-row"><span>Monday–Friday</span><strong>6:30 AM</strong></div>
                <div className="schedule-row"><span>Saturday Mass</span><strong>8:00 AM</strong></div>
                <div className="schedule-row"><span>Confession</span><strong>Saturday, 8:30–9:30 AM</strong></div>
                <div className="schedule-note">Summer weekday Mass: 8:00 AM (June 8–September 7). Confessions are not held on Holy Saturday.</div>
              </div>
              <div className="schedule-aside">
                <h3>Make room for stillness.</h3>
                <p><strong>Adoration</strong> is held Monday and Wednesday after daily Mass until 7:00 PM, and Friday after daily Mass until 5:00 PM.</p>
                <p><strong>Summer Adoration:</strong> Monday and Wednesday, 8:30 AM–7:00 PM; Friday, 8:30 AM–5:00 PM.</p>
                <p><strong>Miraculous Medal Novena:</strong> Every Saturday after the 8:00 AM Mass.</p>
                <p>Weekend Mass livestream and recording information is available here.</p>
                <PageLink slug="livestream" label="Livestream information" className="button button-primary" id="link-worship-website" />
              </div>
            </div>
          </div>
        </section>

        <section className="section community" id="community">
          <div className="section-inner">
            <div className="community-top">
              <div className="section-head">
                <div className="section-label">The life we share</div>
                <h2>Faith, lived together.</h2>
                <p className="section-intro">A parish is more than a place we come to. It is a community we help make.</p>
              </div>
              <PageLink slug="parish-life" label="Explore parish life" id="link-community-all" />
            </div>
            <div className="community-grid">
              <article className="community-card">
                <div><small>Learn & grow</small><h3>Formation for every age.</h3><p>Discover faith formation, sacramental preparation, and ways to keep growing in faith.</p></div>
                <PageLink slug="formation" label="Explore faith formation" id="link-faith-formation" />
              </article>
              <article className="community-card">
                <div><small>Care & serve</small><h3>Make a difference nearby.</h3><p>Find a ministry or a way to serve that connects your gifts with the needs of others.</p></div>
                <PageLink slug="ministries" label="Find a ministry" id="link-ministries" />
              </article>
              <article className="community-card">
                <div><small>Keep connected</small><h3>Stay in the know.</h3><p>Find parish events and FlockNote sign-up information.</p></div>
                <PageLink slug="newsletter" label="Events & FlockNote" id="link-events-flocknote" />
              </article>
            </div>
          </div>
        </section>

        <section className="section contact">
          <div className="section-inner contact-grid">
            <div>
              <div className="section-label" id="contact">We are here for you</div>
              <h2>Let’s connect.</h2>
              <p className="section-intro">Questions about the parish, sacraments, or getting involved? The rectory is a good place to start.</p>
              <div className="contact-details">
                <div className="contact-block"><h3>Call the rectory</h3><a href="tel:+12156570252" data-testid="link-rectory-phone"><Phone size={14} /> 215-657-0252</a></div>
                <div className="contact-block"><h3>Office hours</h3><p>Monday–Thursday<br />9:00 AM–5:00 PM</p></div>
                <div className="contact-block"><h3>Friday</h3><p>9:00 AM–3:30 PM</p></div>
                <div className="contact-block"><h3>Daily closure</h3><p>12:00–1:00 PM</p></div>
              </div>
            </div>
            <div className="contact-card">
              <h3>Your next step can be simple.</h3>
              <p>New to Saint David? We would be glad to help you connect with parish life. Call the rectory or begin with the parish website.</p>
              <a className="button button-primary" href="tel:+12156570252" data-testid="button-call-rectory"><Phone size={15} /> Call the rectory</a>
              <PageLink slug="newcomers" label="Newcomer information" id="link-newcomer-info" />
            </div>
          </div>
        </section>

        <section className="newsletter" id="newsletter">
          <div className="newsletter-inner">
            <div><h2>A little parish life in your inbox.</h2><p>Sign up for the weekly newsletter or receive parish updates by text.</p></div>
            <PageLink slug="newsletter" label="FlockNote sign-up details" className="button" id="link-newsletter-flocknote" />
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="footer-inner">
          <div className="footer-main">
            <div>
              <a className="brand" href="#home" data-testid="link-footer-home">
                <span className="brand-mark"><Cross size={23} strokeWidth={1.6} aria-hidden="true" /></span>
                <span className="brand-name">Saint David Parish<span className="brand-sub">Willow Grove, Pennsylvania</span></span>
              </a>
              <p>A community of faith, worship, and service.<br />All are welcome.</p>
            </div>
            <div className="footer-links">
              <a href="#worship">Mass times</a>
              <a href="#pathways">Parish life</a>
              <a href={flocknoteUrl} target="_blank" rel="noopener noreferrer">FlockNote</a>
              <a href="#contact">Contact</a>
            </div>
          </div>
          <div className="footer-bottom"><span>Saint David Roman Catholic Church · Willow Grove, PA</span><a href="tel:+12156570252">Rectory 215-657-0252</a></div>
        </div>
      </footer>
    </div>
  );
}

function InfoPage({ slug }: { slug: string }) {
  const page = infoPages[slug];
  const externalAction = slug === 'newsletter'
    ? { href: flocknoteUrl, label: 'Open FlockNote' }
    : slug === 'giving'
      ? { href: givingUrl, label: 'Make a parish donation' }
      : null;

  useEffect(() => {
    document.title = page ? `${page.title} | Saint David Parish` : 'Page not found | Saint David Parish';
  }, [page]);

  useEffect(() => {
    if (slug !== 'livestream' || window.location.hash !== '#livestream-player') return;
    const frame = window.requestAnimationFrame(() => {
      scrollToPageAnchor('livestream-player');
    });
    return () => window.cancelAnimationFrame(frame);
  }, [slug]);

  if (!page) return <NotFound />;

  return (
    <div className="site-shell">
      <div className="topline">
        <div className="topline-inner">
          <span>Saint David Roman Catholic Church · Willow Grove, Pennsylvania</span>
          <a href="tel:+12156570252" data-testid="link-info-phone">Rectory <span aria-hidden="true">·</span> 215-657-0252</a>
        </div>
      </div>
      <header className="nav-wrap">
        <nav className="nav" aria-label="Main navigation">
          <Link className="brand" href="/" aria-label="Saint David Parish home">
            <span className="brand-mark"><Cross size={23} strokeWidth={1.6} aria-hidden="true" /></span>
            <span className="brand-name">Saint David Parish<span className="brand-sub">Willow Grove, Pennsylvania</span></span>
          </Link>
          <div className="nav-links">
            <Link href="/#welcome">Welcome</Link>
            <Link href="/#worship">Worship</Link>
            <Link href="/#pathways">Parish life</Link>
            <Link href="/#contact">Contact</Link>
          </div>
          <Link className="nav-cta" href="/info/visit">Plan a visit</Link>
        </nav>
      </header>

      <main className="info-main">
        <div className="info-inner">
          <Link className="info-back" href="/"><ArrowLeft size={15} aria-hidden="true" /> Back to parish home</Link>
          <div className="info-heading">
            <div className="section-label">{page.eyebrow}</div>
            <h1>{page.title}</h1>
            <p>{page.intro}</p>
          </div>
          <div className="info-sections">
            {page.sections.map((section) => (
              <section className="info-card" key={section.heading}>
                <h2>{section.heading}</h2>
                {section.body.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              </section>
            ))}
          </div>
          {slug === 'livestream' && (
            <section className="livestream-section" aria-labelledby="livestream-title">
              <div className="livestream-heading">
                <div className="section-label">Sunday Mass</div>
                <h2 id="livestream-title">Watch Saint David live.</h2>
                <p>The parish’s live video player appears here when the stream is available. Weekend recordings are also available.</p>
              </div>
              <ResiLivestream />
              <a className="livestream-fallback" href="https://stdavidparish.org/st-david-livestream/" target="_blank" rel="noreferrer">
                Open the livestream page <ArrowRight size={15} aria-hidden="true" />
              </a>
            </section>
          )}
          {slug === 'events' && (
            <section className="events-calendar" aria-labelledby="events-calendar-title">
              <div className="events-calendar-heading">
                <CalendarDays size={22} aria-hidden="true" />
                <div>
                  <div className="section-label">Plan ahead</div>
                  <h2 id="events-calendar-title">Upcoming parish events</h2>
                </div>
              </div>
              <p className="events-calendar-note">Regular Mass and Confession times for the next two weeks. All times are Eastern Time in Willow Grove; holiday schedules may differ.</p>
              <div className="events-calendar-list">
                {getUpcomingParishDays().map((day) => (
                  <article className="events-day" key={day.key}>
                    <h3>{day.dateLabel}</h3>
                    <ul>
                      {day.events.map((event, index) => (
                        <li key={`${event.name}-${event.time}-${index}`}>
                          <time>{event.time}</time>
                          <span>{event.name}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </section>
          )}
          {externalAction && (
            <div className="info-external-action">
              <a className="button button-primary" href={externalAction.href} target="_blank" rel="noopener noreferrer">
                {externalAction.label} <ArrowRight size={15} aria-hidden="true" />
              </a>
            </div>
          )}
          <div className="info-contact">
            <div>
              <span>Questions?</span>
              <h2>Call the rectory.</h2>
              <p>Monday–Thursday, 9:00 AM–5:00 PM · Friday, 9:00 AM–3:30 PM · Closed 12:00–1:00 PM</p>
            </div>
            <a className="button button-primary" href="tel:+12156570252"><Phone size={15} aria-hidden="true" /> 215-657-0252</a>
          </div>
          <Link className="info-home-link" href="/#pathways">Explore parish information <ArrowRight size={15} aria-hidden="true" /></Link>
        </div>
      </main>

      <footer className="footer">
        <div className="footer-inner">
          <div className="footer-main">
            <div>
              <Link className="brand" href="/">
                <span className="brand-mark"><Cross size={23} strokeWidth={1.6} aria-hidden="true" /></span>
                <span className="brand-name">Saint David Parish<span className="brand-sub">Willow Grove, Pennsylvania</span></span>
              </Link>
              <p>A community of faith, worship, and service.<br />All are welcome.</p>
            </div>
            <div className="footer-links">
              <Link href="/#worship">Mass times</Link>
              <Link href="/#pathways">Parish life</Link>
              <a href={flocknoteUrl} target="_blank" rel="noopener noreferrer">FlockNote</a>
              <Link href="/#contact">Contact</Link>
            </div>
          </div>
          <div className="footer-bottom"><span>Saint David Roman Catholic Church · Willow Grove, PA</span><a href="tel:+12156570252">Rectory 215-657-0252</a></div>
        </div>
      </footer>
    </div>
  );
}

function Router() {
  return (
    <ErrorBoundary>
      <Switch>
        <Route path="/" component={ParishHome} />
        <Route path="/info/:slug">{(params) => <InfoPage slug={params.slug} />}</Route>
        <Route component={NotFound} />
      </Switch>
    </ErrorBoundary>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
