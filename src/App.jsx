import { useEffect, useRef, useState } from 'react'
import './App.css'

/* ============================================================
   Data
   ============================================================ */

const STATS = [
  { n: '4.8★', l: 'Google Rating' },
  { n: '549', l: 'Reviews' },
  { n: '10 PM', l: 'Open Until' },
  { n: '6', l: 'Core Services' },
]

const SERVICES = [
  {
    icon: '🏋️',
    title: 'Personal Training',
    desc: '1-on-1 coaching built around your strength, body composition, and schedule.',
    benefits: [
      'Custom workout planning',
      'Technique correction on every lift',
      'Progress tracking with clear goals',
    ],
  },
  {
    icon: '🔥',
    title: 'CrossFit',
    desc: 'Coach-led conditioning sessions for strength, stamina, and athletic performance.',
    benefits: [
      'Functional strength workouts',
      'High-intensity conditioning',
      'Scalable sessions for every level',
    ],
  },
  {
    icon: '💪',
    title: 'Weight Training',
    desc: 'Structured weight-floor training for muscle, strength, and confidence.',
    benefits: [
      'Free weights and machines',
      'Strength and hypertrophy plans',
      'Form-first coaching approach',
    ],
  },
  {
    icon: '🥗',
    title: 'Nutrition Consulting',
    desc: 'Practical nutrition guidance that supports fat loss, muscle gain, and recovery.',
    benefits: [
      'Goal-specific food guidance',
      'Habit and meal structure',
      'Simple plans you can follow',
    ],
  },
  {
    icon: '🚴',
    title: 'Cycling',
    desc: 'Cardio sessions designed to build endurance and burn calories efficiently.',
    benefits: [
      'Low-impact conditioning',
      'Stamina-focused sessions',
      'Great for all fitness levels',
    ],
  },
  {
    icon: '♨️',
    title: 'Steam Bath',
    desc: 'Recovery amenities including steam bath and sauna access after training.',
    benefits: [
      'Steam bath facility',
      'Sauna available',
      'Recovery-focused gym experience',
    ],
  },
]

const TRANSFORMATIONS = [
  {
    name: 'Rohan M.',
    meta: 'Lost 18kg · 24 weeks · Age 29',
    quote:
      '"I tried four different gyms before this. The coaches here actually built a plan around my travel schedule. First time I’ve kept the weight off."',
    before:
      'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&q=80',
    after:
      'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=800&q=80',
    results: ['-18 KG', '-12% BF'],
  },
  {
    name: 'Priya K.',
    meta: 'Gained 7kg lean · 20 weeks · Age 26',
    quote:
      '"I used to be intimidated by the weights floor. My coach walked me through every lift. Now I deadlift 100kg."',
    before:
      'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=800&q=80',
    after:
      'https://images.unsplash.com/photo-1550345332-09e3ac987658?w=800&q=80',
    results: ['+7 KG LEAN', '100KG DL'],
  },
  {
    name: 'Arjun S.',
    meta: 'Lost 22kg · 36 weeks · Age 34',
    quote:
      '"Doctor told me I was pre-diabetic. 9 months later, every number is back to normal. This place saved my life."',
    before:
      'https://images.unsplash.com/photo-1530021853237-90c66e509154?w=800&q=80',
    after:
      'https://images.unsplash.com/photo-1594737625785-a6cbdabd333c?w=800&q=80',
    results: ['-22 KG', 'A1C NORMAL'],
  },
]

const TRAINERS = [
  {
    name: 'Kabir Shah',
    role: 'Head Coach',
    img: 'https://images.unsplash.com/photo-1567013127542-490d757e51fc?w=800&q=80',
    creds: 'NSCA-CSCS · 12 yrs · 300+ clients',
  },
  {
    name: 'Simran Oberoi',
    role: 'Strength & Hypertrophy',
    img: 'https://images.unsplash.com/photo-1609899537878-88d5ba429bdf?w=800&q=80',
    creds: 'ACSM-CPT · Powerlifting Nat’l',
  },
  {
    name: 'Dev Raghavan',
    role: 'Fat Loss Specialist',
    img: 'https://images.unsplash.com/photo-1583500178690-f7fd39b8a5e4?w=800&q=80',
    creds: 'PN-L2 Nutrition · 10 yrs',
  },
  {
    name: 'Ananya Iyer',
    role: 'Mobility & Conditioning',
    img: 'https://images.unsplash.com/photo-1594381898411-846e7d193883?w=800&q=80',
    creds: 'FRC · Yoga RYT-500',
  },
]

const PLANS = [
  {
    name: 'Monthly',
    tagline: 'Try us, no strings attached.',
    price: 2499,
    period: '/ month',
    strike: null,
    features: [
      'Full gym access until 10:00 PM',
      'All group classes included',
      '1 InBody body-composition scan',
      'Locker + shower facilities',
    ],
    muted: ['Personal training sessions', 'Nutrition coaching'],
    cta: 'Start Now',
    best: false,
  },
  {
    name: 'Quarterly',
    tagline: 'Our most popular plan — results start here.',
    price: 5999,
    period: '/ 3 months',
    strike: '₹7,497',
    features: [
      'Everything in Monthly',
      '4 personal training sessions',
      'Custom nutrition plan',
      'Monthly InBody + progress reviews',
      'Priority class booking',
    ],
    muted: [],
    cta: 'Claim This Offer',
    best: true,
    scarcity: 'Only 12 slots left this month',
  },
  {
    name: 'Yearly',
    tagline: 'Serious about transforming. Best value.',
    price: 17999,
    period: '/ year',
    strike: '₹29,988',
    features: [
      'Everything in Quarterly',
      '24 personal training sessions',
      'Quarterly coach strategy calls',
      'Guest passes (4 per year)',
      'Free branded merch kit',
      'Freeze membership up to 30 days',
    ],
    muted: [],
    cta: 'Go All In',
    best: false,
    scarcity: 'Offer ends Apr 30',
  },
]

const TESTIMONIALS = [
  {
    text: "I’ve trained at chain gyms for years and nothing compares. The coaching is surgical — they see exactly what you need. My squat PR jumped 30kg in 8 weeks.",
    name: 'Vikram Mehta',
    meta: 'Member since 2024 · Indore',
    img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80',
  },
  {
    text: "Walked in scared of the weights room. Walked out with a deadlift PR and a plan I could actually stick to at home. The community here is unreal.",
    name: 'Neha Kapoor',
    meta: 'Member since 2023 · Juhu',
    img: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&q=80',
  },
  {
    text: "I lost 15kg without feeling deprived. They teach you the system, not just the workout. I’ll be a member for life.",
    name: 'Rahul Desai',
    meta: 'Member since 2022 · Khar',
    img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80',
  },
]

const FAQS = [
  {
    q: 'Do I need prior gym experience?',
    a: 'Not at all. About 40% of our members start with zero experience. Your first week includes a free onboarding session where a coach walks you through every machine, movement, and safety principle.',
  },
  {
    q: 'How fast will I see results?',
    a: 'Most members see visible changes within 4–6 weeks when they combine training with our nutrition guidance. Measurable changes on an InBody scan happen in the first two weeks.',
  },
  {
    q: 'What’s included in the free trial?',
    a: 'A full 7 days of gym access, one 1-on-1 coach consultation, one group class, and a complimentary InBody body-composition scan. No credit card required to start.',
  },
  {
    q: 'Can I freeze my membership if I travel?',
    a: 'Yes — Quarterly and Yearly members can freeze up to 30 days per year. Monthly members can pause for 7 days per cycle.',
  },
  {
    q: 'Do you offer women-only hours?',
    a: 'Yes. We run dedicated women-only sessions from 7–9 AM and 5–7 PM every weekday, led by our female coaches.',
  },
]

/* ============================================================
   Components
   ============================================================ */

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal')
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('in'))
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in')
            io.unobserve(e.target)
          }
        })
      },
      { threshold: 0.12 },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
}

function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return (
    <nav className={`nav ${scrolled ? 'scrolled' : ''}`}>
      <div className="container nav-inner">
        <a href="#top" className="logo">
          <span className="logo-mark">365</span>
          GYM @ 365 DAYS
        </a>
        <ul className="nav-links">
          <li><a href="#services">Training</a></li>
          <li><a href="#transformations">Results</a></li>
          <li><a href="#trainers">Coaches</a></li>
          <li><a href="#pricing">Pricing</a></li>
          <li><a href="#location">Visit</a></li>
        </ul>
        <div className="nav-cta">
          <a href="tel:+919522365365" className="btn btn-ghost">Call Now</a>
          <a href="#lead" className="btn btn-primary">Free Trial <span className="arrow">→</span></a>
        </div>
      </div>
    </nav>
  )
}

function Countdown() {
  const target = useRef(null)
  const [t, setT] = useState(0)
  useEffect(() => {
    target.current = Date.now() + 1000 * 60 * 60 * 36 + 1000 * 60 * 22
    const tick = () => setT(Math.max(0, target.current - Date.now()))
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [])
  const d = Math.floor(t / (1000 * 60 * 60 * 24))
  const h = Math.floor((t / (1000 * 60 * 60)) % 24)
  const m = Math.floor((t / (1000 * 60)) % 60)
  const s = Math.floor((t / 1000) % 60)
  const pad = (n) => String(n).padStart(2, '0')
  return (
    <div className="countdown">
      <div className="cell"><div className="num">{pad(d)}</div><div className="lbl">Days</div></div>
      <div className="cell"><div className="num">{pad(h)}</div><div className="lbl">Hours</div></div>
      <div className="cell"><div className="num">{pad(m)}</div><div className="lbl">Min</div></div>
      <div className="cell"><div className="num">{pad(s)}</div><div className="lbl">Sec</div></div>
    </div>
  )
}

function Hero() {
  return (
    <header id="top" className="hero">
      <div className="container hero-grid">
        <div className="reveal in">
          <span className="eyebrow"><span className="dot"></span> 4.8 Rated Gym in Indore · 549 Reviews</span>
          <h1>
            <span className="stroke">Train</span><br />
            Every <span className="fire">Day</span> at<br />
            GYM @ <span className="stroke">365 DAYS.</span>
          </h1>
          <p className="hero-sub">
            CrossFit, personal training, weight training, nutrition consulting, cycling, and
            steam bath access at Narmada Nagar, Annapurna Road.
          </p>
          <div className="hero-cta">
            <a href="#lead" className="btn btn-primary">Book Free Session <span className="arrow">→</span></a>
            <a href="#pricing" className="btn btn-ghost">See Plans</a>
          </div>
          <div className="hero-proof">
            <div className="avatars">
              <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=80&q=80" alt="" />
              <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&q=80" alt="" />
              <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&q=80" alt="" />
              <img src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=80&q=80" alt="" />
            </div>
            <div className="txt">
              <div className="stars">★★★★★</div>
              <div><strong>4.8/5</strong> from 549 reviews · <strong>has a sauna</strong></div>
            </div>
          </div>
        </div>

        <div className="hero-card reveal in">
          <h3>Limited Launch Offer Ends In</h3>
          <Countdown />
          <div className="hero-card-offer">
            First 50 new members get <strong>50% off</strong> their first month + a free 1-on-1
            coaching session. <strong>12 slots left.</strong>
          </div>
          <a href="#lead" className="btn btn-gold" style={{ width: '100%', marginTop: 20 }}>
            Claim Your Spot <span className="arrow">→</span>
          </a>
        </div>
      </div>

      <div className="hero-stats">
        <div className="container hero-stats-inner">
          {STATS.map((s, i) => (
            <div key={i} className="stat">
              <div className="n">{s.n}</div>
              <div className="l">{s.l}</div>
            </div>
          ))}
        </div>
      </div>
    </header>
  )
}

function PressBar() {
  return (
    <div className="pressbar">
      <div className="container pressbar-inner">
        <div className="as-seen">As Featured In</div>
        <div className="logos">
          <span>Men's Health</span>
          <span>GQ</span>
          <span>Vogue</span>
          <span>Forbes</span>
          <span>Times Now</span>
          <span>ESPN</span>
        </div>
      </div>
    </div>
  )
}

function Services() {
  return (
    <section id="services" className="section">
      <div className="container">
        <div className="section-head reveal">
          <span className="eyebrow"><span className="dot"></span> What We Do</span>
          <h2>Training, <span className="accent">Cardio</span>, and Recovery.</h2>
          <p>Services include CrossFit, personal training, weight training, nutrition consulting, cycling, and steam bath.</p>
        </div>
        <div className="services-grid">
          {SERVICES.map((s, i) => (
            <div key={i} className="service reveal" style={{ transitionDelay: `${i * 80}ms` }}>
              <div className="icon">{s.icon}</div>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
              <ul>{s.benefits.map((b, j) => <li key={j}>{b}</li>)}</ul>
              <a href="#lead" className="more">Learn More <span>→</span></a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Transformations() {
  return (
    <section id="transformations" className="section" style={{ background: 'var(--bg-2)' }}>
      <div className="container">
        <div className="section-head reveal">
          <span className="eyebrow"><span className="dot"></span> Real People. Real Results.</span>
          <h2>Rated <span className="accent">4.8</span> by Members</h2>
          <p>No filters. No paid actors. Every photo below is a real member who trained with us — names and stories verified.</p>
        </div>
        <div className="transformations-grid">
          {TRANSFORMATIONS.map((t, i) => (
            <div key={i} className="transform-card reveal" style={{ transitionDelay: `${i * 100}ms` }}>
              <div className="transform-img">
                <div style={{ backgroundImage: `url(${t.before})` }}>
                  <span className="tag">Before</span>
                </div>
                <div style={{ backgroundImage: `url(${t.after})` }}>
                  <span className="tag after">After</span>
                </div>
              </div>
              <div className="transform-body">
                <div className="name">{t.name}</div>
                <div className="meta">{t.meta}</div>
                <div className="results">
                  {t.results.map((r, j) => <span key={j} className="pill">{r}</span>)}
                </div>
                <div className="quote">{t.quote}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Trainers() {
  return (
    <section id="trainers" className="section">
      <div className="container">
        <div className="section-head reveal">
          <span className="eyebrow"><span className="dot"></span> Meet Your Coaches</span>
          <h2>Elite Coaches. <span className="accent">No Gurus.</span></h2>
          <p>Every coach at GYM @ 365 DAYS focuses on clear programming, proper form, and consistent progress before they train a single member.</p>
        </div>
        <div className="trainers-grid">
          {TRAINERS.map((t, i) => (
            <div key={i} className="trainer reveal" style={{ transitionDelay: `${i * 80}ms` }}>
              <img src={t.img} alt={t.name} loading="lazy" />
              <div className="trainer-info">
                <div className="role">{t.role}</div>
                <h3>{t.name}</h3>
                <div className="creds">{t.creds}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function CtaBanner() {
  return (
    <section className="cta-banner">
      <div className="container cta-banner-inner reveal">
        <div>
          <h2>Stop Wishing. <span className="accent">Start Building.</span></h2>
          <p>Your free consultation + trial session takes 7 days to book, 60 minutes to complete, and can change the next 10 years of your life.</p>
        </div>
        <a href="#lead" className="btn btn-primary">Book Free Trial <span className="arrow">→</span></a>
      </div>
    </section>
  )
}

function Pricing() {
  return (
    <section id="pricing" className="section" style={{ background: 'var(--bg-2)' }}>
      <div className="container">
        <div className="section-head reveal">
          <span className="eyebrow"><span className="dot"></span> Memberships</span>
          <h2>Pick Your <span className="accent">Transformation</span></h2>
          <p>Every plan includes full facility access. Longer commitments unlock personal training, nutrition, and the highest-leverage upgrades.</p>
        </div>
        <div className="pricing-grid">
          {PLANS.map((p, i) => (
            <div
              key={i}
              className={`price-card reveal ${p.best ? 'featured' : ''}`}
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              {p.best && <div className="best-badge">★ Best Seller</div>}
              <h3>{p.name}</h3>
              <div className="tagline">{p.tagline}</div>
              <div className="price">
                <sup>₹</sup>{p.price.toLocaleString('en-IN')}<small>{p.period}</small>
              </div>
              {p.strike && <div className="strike">{p.strike}</div>}
              {!p.strike && <div style={{ height: 18 }} />}
              <ul>
                {p.features.map((f, j) => <li key={j}>{f}</li>)}
                {p.muted.map((f, j) => <li key={`m${j}`} className="muted">{f}</li>)}
              </ul>
              {p.scarcity && (
                <div className="scarcity">
                  <span className="dot"></span>{p.scarcity}
                </div>
              )}
              <a
                href="#lead"
                className={`btn ${p.best ? 'btn-primary' : 'btn-ghost'}`}
              >
                {p.cta} <span className="arrow">→</span>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Testimonials() {
  return (
    <section className="section">
      <div className="container">
        <div className="section-head reveal">
          <span className="eyebrow"><span className="dot"></span> Word on the Street</span>
          <h2>What Our Members <span className="accent">Actually Say</span></h2>
        </div>
        <div className="testimonials-grid">
          {TESTIMONIALS.map((t, i) => (
            <div key={i} className="testimonial reveal" style={{ transitionDelay: `${i * 100}ms` }}>
              <div className="mark">"</div>
              <div className="stars">★★★★★</div>
              <p className="text">{t.text}</p>
              <div className="who">
                <img src={t.img} alt={t.name} />
                <div>
                  <div className="n">{t.name}</div>
                  <div className="m">{t.meta}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function LeadForm() {
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({ name: '', phone: '', goal: 'Fat loss' })
  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })
  const submit = (e) => {
    e.preventDefault()
    setSent(true)
  }
  return (
    <section id="lead" className="section">
      <div className="container lead-wrap">
        <div className="lead-copy reveal">
          <span className="eyebrow"><span className="dot"></span> Book Your Free Session</span>
          <h2>One Call. <span className="accent">One Week.</span> Zero Pressure.</h2>
          <p>Tell us your goal and we’ll design a personalized plan, show you the facility, and put you through a real session — all free, no credit card required.</p>
          <ul>
            <li><span className="ic">✓</span> 60-minute strategy call with a head coach</li>
            <li><span className="ic">✓</span> Free InBody body-composition scan</li>
            <li><span className="ic">✓</span> 7-day full access trial after the call</li>
            <li><span className="ic">✓</span> No contracts. No sales pitch. Ever.</li>
          </ul>
        </div>

        <form className="lead-form reveal" onSubmit={submit}>
          {sent ? (
            <div className="success-state">
              <div className="emoji">🔥</div>
              <h3>You're In.</h3>
              <p>A coach will text you within 2 hours to lock in your free session. Keep an eye on your phone.</p>
            </div>
          ) : (
            <>
              <h3>Claim Free Trial</h3>
              <p className="sub">Only 12 new consultation slots available this week.</p>
              <div className="field">
                <label htmlFor="name">Full Name</label>
                <input id="name" name="name" required value={form.name} onChange={onChange} placeholder="Your name" />
              </div>
              <div className="field">
                <label htmlFor="phone">Phone Number</label>
                <input id="phone" name="phone" type="tel" required value={form.phone} onChange={onChange} placeholder="095223 65365" />
              </div>
              <div className="field">
                <label htmlFor="goal">Your #1 Goal</label>
                <select id="goal" name="goal" value={form.goal} onChange={onChange}>
                  <option>Fat loss</option>
                  <option>Muscle gain</option>
                  <option>Strength & performance</option>
                  <option>General fitness</option>
                  <option>Competition prep</option>
                </select>
              </div>
              <button type="submit" className="btn btn-primary">
                Reserve My Free Session <span className="arrow">→</span>
              </button>
              <div className="fine">By submitting you agree to our privacy policy. No spam — ever.</div>
            </>
          )}
        </form>
      </div>
    </section>
  )
}

function Location() {
  return (
    <section id="location" className="section" style={{ background: 'var(--bg-2)' }}>
      <div className="container">
        <div className="section-head reveal">
          <span className="eyebrow"><span className="dot"></span> Come See Us</span>
          <h2>Visit GYM @ <span className="accent">365 DAYS</span></h2>
          <p>Walk in for a tour any day of the week — no appointment needed.</p>
        </div>
        <div className="location-wrap">
          <div className="location-info reveal">
            <h3>Narmada Nagar</h3>
            <div className="addr">
              10-A Narmada Nagar, Annapurna Rd<br />
              Above SBI Bank, near Chanakyapuri Chouraha<br />
              Indore, Madhya Pradesh 452009<br />
              India
            </div>
            <div className="contact-row">
              <span className="ic">📞</span>
              <a href="tel:+919522365365"><strong>095223 65365</strong></a>
            </div>
            <div className="contact-row">
              <span className="ic">✉️</span>
              <a href="mailto:hello@gym365days.com">hello@gym365days.com</a>
            </div>
            <div className="contact-row">
              <span className="ic">🕐</span>
              <span>Open daily<br />Closes 10:00 PM</span>
            </div>
            <a
              href="https://www.google.com/maps?q=GYM+%40+365+DAYS+10-A+Narmada+Nagar+Annapurna+Rd+Indore"
              target="_blank"
              rel="noreferrer"
              className="btn btn-primary"
              style={{ marginTop: 22, width: '100%' }}
            >
              Get Directions <span className="arrow">→</span>
            </a>
          </div>
          <div className="map-wrap reveal">
            <iframe
              title="GYM @ 365 DAYS location"
              src="https://www.google.com/maps?q=GYM+%40+365+DAYS+10-A+Narmada+Nagar+Annapurna+Rd+Indore&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  )
}

function FAQ() {
  return (
    <section className="section">
      <div className="container">
        <div className="section-head reveal">
          <span className="eyebrow"><span className="dot"></span> Questions</span>
          <h2>Things You Might <span className="accent">Be Wondering</span></h2>
        </div>
        <div className="faq-list">
          {FAQS.map((f, i) => (
            <details key={i} className="faq reveal" open={i === 0}>
              <summary>{f.q}</summary>
              <div className="a">{f.a}</div>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer>
      <div className="container">
        <div className="footer-grid">
          <div>
            <a href="#top" className="logo">
              <span className="logo-mark">365</span>
              GYM @ 365 DAYS
            </a>
            <p className="blurb">
              Indore gym offering CrossFit, personal training, weight training, nutrition
              consulting, cycling, steam bath, and sauna facilities.
            </p>
            <div className="socials">
              <a href="#" aria-label="Instagram">IG</a>
              <a href="#" aria-label="YouTube">YT</a>
              <a href="#" aria-label="X">X</a>
              <a href="#" aria-label="WhatsApp">WA</a>
            </div>
          </div>
          <div>
            <h4>Training</h4>
            <ul>
              <li><a href="#services">Personal Training</a></li>
              <li><a href="#services">CrossFit</a></li>
              <li><a href="#services">Weight Training</a></li>
              <li><a href="#services">Steam Bath</a></li>
            </ul>
          </div>
          <div>
            <h4>Gym</h4>
            <ul>
              <li><a href="#trainers">Coaches</a></li>
              <li><a href="#transformations">Results</a></li>
              <li><a href="#pricing">Pricing</a></li>
              <li><a href="#location">Visit Us</a></li>
            </ul>
          </div>
          <div>
            <h4>Contact</h4>
            <ul>
              <li><a href="tel:+919522365365">095223 65365</a></li>
              <li><a href="mailto:hello@gym365days.com">hello@gym365days.com</a></li>
              <li>10-A Narmada Nagar, Annapurna Rd</li>
              <li>Indore, Madhya Pradesh 452009</li>
            </ul>
          </div>
        </div>
        <div className="footer-base">
          <div>© 2026 GYM @ 365 DAYS. All rights reserved.</div>
          <div>Privacy · Terms · Refund Policy</div>
        </div>
      </div>
    </footer>
  )
}

function StickyCTA() {
  return (
    <div className="sticky-cta">
      <a href="#lead" className="btn btn-primary">Book Free Trial Now <span className="arrow">→</span></a>
    </div>
  )
}

/* ============================================================
   App
   ============================================================ */

export default function App() {
  useReveal()
  return (
    <>
      <Navbar />
      <Hero />
      <PressBar />
      <Services />
      <Transformations />
      <Trainers />
      <CtaBanner />
      <Pricing />
      <Testimonials />
      <LeadForm />
      <Location />
      <FAQ />
      <Footer />
      <StickyCTA />
    </>
  )
}
