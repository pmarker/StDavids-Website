import { useState } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ArrowRight, ArrowUpRight, BookOpen, CalendarDays, Church, Cross, HandCoins, HeartHandshake, Menu, Phone, PlayCircle, UserRoundPlus, UsersRound, X } from 'lucide-react';
import { ErrorBoundary } from '@/components/error-boundary';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import NotFound from '@/pages/not-found';
import { Route, Switch, useLocation, Router as WouterRouter } from 'wouter';

const queryClient = new QueryClient();
const parishUrl = 'https://stdavidparish.org/';

const pathways = [
  { title: 'Parish events', body: 'Gather for worship, fellowship, and the life we share as a parish.', icon: CalendarDays },
  { title: 'Faith formation', body: 'Grow in faith at every age and every stage of the journey.', icon: BookOpen },
  { title: 'Ministries & service', body: 'Put your gifts to work in service of neighbors and community.', icon: HeartHandshake },
  { title: 'Watch the livestream', body: 'Join the celebration of Mass and parish life from wherever you are.', icon: PlayCircle },
  { title: 'Give online', body: 'Support the mission and ministries of Saint David Parish.', icon: HandCoins },
  { title: 'Register as a newcomer', body: 'Take a first step toward making this parish your spiritual home.', icon: UserRoundPlus },
  { title: 'Children & families', body: 'Discover sacramental preparation and ways to learn together.', icon: UsersRound },
  { title: 'Parish life', body: 'Find practical information and connect with the wider parish.', icon: Church },
];

function ParishHome() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);
  const external = (label: string, className = 'text-link', id?: string) => (
    <a className={className} href={parishUrl} target="_blank" rel="noreferrer" data-testid={id}>
      {label}<ArrowUpRight size={15} aria-hidden="true" />
    </a>
  );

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
            <a href="#worship" data-testid="link-nav-worship">Worship</a>
            <a href="#pathways" data-testid="link-nav-parish-life">Parish life</a>
            <a href="#contact" data-testid="link-nav-contact">Contact</a>
          </div>
          {external('Plan a visit', 'nav-cta', 'link-nav-visit')}
          <button className="menu-toggle" type="button" aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)} data-testid="button-mobile-menu">
            {menuOpen ? <X size={23} /> : <Menu size={23} />}
          </button>
          {menuOpen && (
            <div className="mobile-menu">
              <a href="#welcome" onClick={closeMenu}>Welcome</a>
              <a href="#worship" onClick={closeMenu}>Worship</a>
              <a href="#pathways" onClick={closeMenu}>Parish life</a>
              <a href="#contact" onClick={closeMenu}>Contact</a>
              <a href={parishUrl} target="_blank" rel="noreferrer" onClick={closeMenu}>Plan a visit <ArrowUpRight size={14} /></a>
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
              {external('Meet the parish', 'text-link', 'link-meet-parish')}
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
              {pathways.map(({ title, body, icon: Icon }, index) => (
                <a className="pathway" href={parishUrl} target="_blank" rel="noreferrer" key={title} data-testid={`link-pathway-${index}`}>
                  <Icon className="pathway-icon" strokeWidth={1.5} aria-hidden="true" />
                  <h3>{title}</h3>
                  <p>{body}</p>
                  <span className="pathway-arrow"><ArrowUpRight size={17} aria-hidden="true" /></span>
                </a>
              ))}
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
              {external('Ask about Baptism', 'text-link', 'link-baptism')}
            </div>
          </div>
        </section>

        <section className="section schedule" id="worship">
          <div className="section-inner">
            <div className="section-head">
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
                <div className="schedule-note">The source lists an 8:00 AM weekday Mass during its summer schedule. Please check the parish website for the current seasonal schedule.</div>
              </div>
              <div className="schedule-aside">
                <h3>Make room for stillness.</h3>
                <p><strong>Adoration</strong> is held Monday and Wednesday after daily Mass until 7:00 PM, and Friday after daily Mass until 5:00 PM.</p>
                <p>For the latest worship information and livestream access, visit the parish website.</p>
                {external('Visit parish website', 'button button-primary', 'link-worship-website')}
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
              {external('Explore parish life', 'text-link', 'link-community-all')}
            </div>
            <div className="community-grid">
              <article className="community-card">
                <div><small>Learn & grow</small><h3>Formation for every age.</h3><p>Discover faith formation, sacramental preparation, and ways to keep growing in faith.</p></div>
                {external('Explore faith formation', 'text-link', 'link-faith-formation')}
              </article>
              <article className="community-card">
                <div><small>Care & serve</small><h3>Make a difference nearby.</h3><p>Find a ministry or a way to serve that connects your gifts with the needs of others.</p></div>
                {external('Find a ministry', 'text-link', 'link-ministries')}
              </article>
              <article className="community-card">
                <div><small>Keep connected</small><h3>Stay in the know.</h3><p>See parish events and find the FlockNote newsletter through the parish website.</p></div>
                {external('Events & FlockNote', 'text-link', 'link-events-flocknote')}
              </article>
            </div>
          </div>
        </section>

        <section className="section contact" id="contact">
          <div className="section-inner contact-grid">
            <div>
              <div className="section-label">We are here for you</div>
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
              {external('Newcomer information', 'text-link', 'link-newcomer-info')}
            </div>
          </div>
        </section>

        <section className="newsletter" id="newsletter">
          <div className="newsletter-inner">
            <div><h2>A little parish life in your inbox.</h2><p>Find FlockNote newsletter sign-up and parish updates on the Saint David website.</p></div>
            {external('Find FlockNote', 'button', 'link-newsletter-flocknote')}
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
              <a href="#worship">Mass times</a><a href="#pathways">Parish life</a><a href="#contact">Contact</a>
              <a href={parishUrl} target="_blank" rel="noreferrer" data-testid="link-footer-website">Parish website <ArrowUpRight size={12} /></a>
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
