"use client";

import { useState } from "react";
import {
  ArrowDownUp,
  ArrowRight,
  Bike,
  CarFront,
  Check,
  ChevronDown,
  Clock3,
  CreditCard,
  LocateFixed,
  MapPin,
  Menu,
  Navigation,
  ShieldCheck,
  Sparkles,
  Star,
  Users,
  X,
  Zap,
} from "lucide-react";

const rideOptions = [
  { id: "bike", name: "Bike", detail: "For quick solo trips", estimate: "From Rs. 100", Icon: Bike, seats: "1 seat" },
  { id: "mini", name: "Mini", detail: "Affordable everyday rides", estimate: "From Rs. 250", Icon: CarFront, seats: "4 seats" },
  { id: "comfort", name: "Comfort", detail: "More space, more comfort", estimate: "From Rs. 450", Icon: CarFront, seats: "4 seats" },
];

const benefits = [
  { Icon: WalletIcon, title: "Your price, your choice", text: "Offer the fare that works for you. Drivers can accept or suggest another price." },
  { Icon: ShieldCheck, title: "Ride with confidence", text: "Driver and vehicle details are shared before your trip begins." },
  { Icon: Zap, title: "Quick driver matching", text: "Your request is shared with available drivers around your pickup point." },
];

function WalletIcon(props) {
  return <CreditCard {...props} />;
}

export default function Home() {
  const [mobileMenu, setMobileMenu] = useState(false);
  const [rideType, setRideType] = useState("mini");
  const [pickup, setPickup] = useState("");
  const [destination, setDestination] = useState("");
  const [fare, setFare] = useState("500");
  const [payment, setPayment] = useState("card");
  const [notice, setNotice] = useState("");

  const selectedRide = rideOptions.find((ride) => ride.id === rideType);

  function swapLocations() {
    setPickup(destination);
    setDestination(pickup);
  }

  function handleSubmit(event) {
    event.preventDefault();
    setNotice("");

    if (!pickup.trim() || !destination.trim()) {
      setNotice("Please enter both pickup and destination.");
      return;
    }

    const amount = Number(fare);
    if (!Number.isFinite(amount) || amount < 50) {
      setNotice("Please enter a valid offer of at least Rs. 50.");
      return;
    }

    // UI preview only. A secure ride API and payment gateway will be connected in a later phase.
    setNotice("Your booking details are ready. Ride requests will be enabled when the backend is connected.");
  }

  return (
    <main>
      <div className="announcement">
        <span className="announcement-dot" />
        Now getting ready for rides across Karachi
        <a href="#how-it-works">Discover how it works <ArrowRight size={13} /></a>
      </div>

      <header className="site-header">
        <a className="brand" href="#home" aria-label="RideNow home">
          <span className="brand-mark"><Navigation size={19} fill="currentColor" /></span>
          <span>Ride<span className="brand-accent">Now</span></span>
        </a>

        <button className="mobile-menu-button" onClick={() => setMobileMenu(!mobileMenu)} aria-label="Toggle menu">
          {mobileMenu ? <X /> : <Menu />}
        </button>

        <nav className={mobileMenu ? "main-nav nav-open" : "main-nav"}>
          <a href="#home" onClick={() => setMobileMenu(false)}>Home</a>
          <a href="#how-it-works" onClick={() => setMobileMenu(false)}>How it works</a>
          <a href="#why-ridenow" onClick={() => setMobileMenu(false)}>Why RideNow</a>
          <a href="#footer" onClick={() => setMobileMenu(false)}>Contact</a>
          <div className="mobile-nav-actions">
            <a href="/login" className="button button-ghost">Log in</a>
            <a href="/register" className="button button-primary">Get started <ArrowRight size={15} /></a>
          </div>
        </nav>

        <div className="header-actions">
          <a href="/login" className="login-link">Log in</a>
          <a href="/register" className="button button-primary header-cta">Get started <ArrowRight size={15} /></a>
        </div>
      </header>

      <section className="hero" id="home">
        <div className="hero-glow" />
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-line" /> A BETTER WAY TO MOVE</div>
          <h1>Your ride.<br /> <span>Your price.</span></h1>
          <p className="hero-description">
            Take control of your journey. Set your fare, meet your driver, and get where you need to be.
          </p>
          <div className="hero-points">
            <span><Check size={15} /> Fair, flexible fares</span>
            <span><Check size={15} /> Your choice of driver</span>
          </div>
          <div className="hero-social-proof">
            <div className="avatar-stack">
              <span>H</span><span>A</span><span>S</span><span>M</span>
            </div>
            <div>
              <div className="stars"><Star size={12} fill="currentColor" /><Star size={12} fill="currentColor" /><Star size={12} fill="currentColor" /><Star size={12} fill="currentColor" /><Star size={12} fill="currentColor" /></div>
              <p>Built around the way you travel</p>
            </div>
          </div>
        </div>

        <div className="booking-column">
          <div className="booking-card">
            <div className="booking-heading">
              <div>
                <div className="card-kicker"><Sparkles size={13} /> RIDE YOUR WAY</div>
                <h2>Where to?</h2>
                <p>Choose your route and offer your fare.</p>
              </div>
              <span className="booking-step">01 <span>/ 03</span></span>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="location-fields">
                <div className="location-rail">
                  <span className="rail-pickup" />
                  <span className="rail-line" />
                  <span className="rail-drop" />
                </div>
                <label className="field-block">
                  <span className="field-label">PICKUP LOCATION</span>
                  <input value={pickup} onChange={(e) => setPickup(e.target.value)} placeholder="Enter pickup point" />
                  <button type="button" className="field-locate" aria-label="Use current location" onClick={() => setPickup("My current location")}><LocateFixed size={17} /></button>
                </label>
                <button type="button" className="swap-button" onClick={swapLocations} aria-label="Swap pickup and destination"><ArrowDownUp size={16} /></button>
                <label className="field-block destination-field">
                  <span className="field-label">YOUR DESTINATION</span>
                  <input value={destination} onChange={(e) => setDestination(e.target.value)} placeholder="Where are you going?" />
                </label>
              </div>

              <div className="form-divider" />
              <div className="section-label-row">
                <span className="field-label">CHOOSE YOUR RIDE</span>
                <span className="muted-small">Select a category</span>
              </div>
              <div className="ride-options">
                {rideOptions.map(({ id, name, detail, estimate, Icon, seats }) => (
                  <button type="button" key={id} onClick={() => setRideType(id)} className={rideType === id ? "ride-option selected" : "ride-option"}>
                    <span className="ride-icon"><Icon size={22} strokeWidth={1.7} /></span>
                    <span className="ride-info"><strong>{name}</strong><small>{seats}</small></span>
                    <span className="ride-radio">{rideType === id && <Check size={11} />}</span>
                  </button>
                ))}
              </div>

              <div className="fare-box">
                <div className="fare-title">
                  <div><span className="field-label">YOUR OFFER</span><small>Suggest a fair price for your ride</small></div>
                  <span className="fare-flex"> <Zap size={12} /> Flexible fare</span>
                </div>
                <div className="fare-input-wrap">
                  <span className="currency">Rs.</span>
                  <input type="number" min="50" step="10" value={fare} onChange={(e) => setFare(e.target.value)} aria-label="Your fare offer" />
                  <span className="fare-unit">PKR</span>
                </div>
                <div className="fare-hint"><span>Driver can accept or counter your offer.</span><span>{selectedRide?.estimate}</span></div>
              </div>

              <div className="payment-row">
                <div className="payment-label"><CreditCard size={16} /><span>Payment method</span></div>
                <button type="button" className="payment-select" onClick={() => setPayment(payment === "card" ? "wallet" : "card")}>
                  {payment === "card" ? "Online payment" : "Digital wallet"} <ChevronDown size={14} />
                </button>
              </div>

              {notice && <div className="form-notice" role="status">{notice}</div>}

              <button className="submit-button" type="submit">
                Find a driver <ArrowRight size={18} />
              </button>
              <p className="secure-note"><ShieldCheck size={13} /> Secure booking · No payment charged in this preview</p>
            </form>
          </div>
          <div className="booking-footnote"><span className="live-dot" /> Drivers will be matched near your pickup point <span className="footnote-arrow">↗</span></div>
        </div>

        <div className="map-preview" aria-label="Illustrative map preview">
          <div className="map-topline"><span><span className="live-dot" /> KARACHI, PAKISTAN</span><span className="map-live"><span /> MAP PREVIEW</span></div>
          <div className="map-grid" />
          <svg className="map-roads" viewBox="0 0 520 470" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <path d="M-30 95 C90 120 130 40 245 90 S390 150 550 75" />
            <path d="M-20 300 C95 250 155 330 260 270 S410 220 550 300" />
            <path d="M105 -20 C145 90 110 160 190 245 S240 350 210 500" />
            <path d="M380 -20 C320 90 400 170 345 250 S370 370 430 500" />
            <path d="M-20 190 L540 190" />
            <path d="M280 -20 L280 500" />
          </svg>
          <div className="map-area-label label-one">GULSHAN-E-IQBAL</div>
          <div className="map-area-label label-two">SHAHRAH-E-FAISAL</div>
          <div className="map-area-label label-three">PECHS</div>
          <div className="map-route"><span className="route-point start-point"><MapPin size={16} fill="currentColor" /></span><span className="route-dash" /><span className="route-point end-point"><Navigation size={15} fill="currentColor" /></span></div>
          <div className="map-car car-one"><CarFront size={17} /></div>
          <div className="map-car car-two"><CarFront size={17} /></div>
          <div className="map-car car-three"><CarFront size={17} /></div>
          <div className="map-distance"><span className="distance-icon"><Navigation size={13} /></span><span><strong>YOUR CITY</strong><small>Explore Karachi with RideNow</small></span></div>
          <div className="map-zoom"><button aria-label="Zoom in">+</button><button aria-label="Zoom out">−</button></div>
          <div className="map-caption">Illustrative map · Live maps coming soon</div>
        </div>
      </section>

      <section className="stats-strip">
        <div><span className="stat-icon"><Users size={18} /></span><p><strong>Made for you</strong><small>Rides on your terms</small></p></div>
        <div><span className="stat-icon"><WalletIcon size={18} /></span><p><strong>Fare freedom</strong><small>You suggest the price</small></p></div>
        <div><span className="stat-icon"><Clock3 size={18} /></span><p><strong>On your time</strong><small>Request when you need</small></p></div>
        <div><span className="stat-icon"><ShieldCheck size={18} /></span><p><strong>Safety first</strong><small>Driver details before pickup</small></p></div>
      </section>

      <section className="how-section" id="how-it-works">
        <div className="section-heading">
          <div className="eyebrow"><span className="eyebrow-line" /> SIMPLE BY DESIGN</div>
          <h2>Three steps.<br /><span>One easy ride.</span></h2>
          <p>No guesswork. No complicated booking. Just a better way to get there.</p>
        </div>
        <div className="steps-grid">
          <article className="step-card"><span className="step-number">01</span><div className="step-icon"><MapPin size={23} /></div><h3>Set your route</h3><p>Tell us where you are and where you want to go. Choose the ride that fits your trip.</p><span className="step-bottom">PICKUP + DESTINATION</span></article>
          <article className="step-card featured-step"><span className="step-number">02</span><div className="step-icon"><WalletIcon size={23} /></div><h3>Name your price</h3><p>Offer a fare that feels right. Drivers can accept or send you a counteroffer.</p><span className="step-bottom">YOU SET THE FARE</span></article>
          <article className="step-card"><span className="step-number">03</span><div className="step-icon"><CarFront size={23} /></div><h3>Choose & go</h3><p>Compare driver offers, choose your driver, pay online and enjoy the journey.</p><span className="step-bottom">YOUR RIDE, YOUR WAY</span></article>
        </div>
      </section>

      <section className="why-section" id="why-ridenow">
        <div className="why-copy">
          <div className="eyebrow"><span className="eyebrow-line" /> THE RIDENOW DIFFERENCE</div>
          <h2>More control.<br /><span>Less compromise.</span></h2>
          <p>Your journey should work for you. RideNow puts more choice in your hands, from the fare you offer to the driver you choose.</p>
          <a className="text-link" href="#home">Plan your first ride <ArrowRight size={16} /></a>
        </div>
        <div className="benefit-list">
          {benefits.map(({ Icon, title, text }, index) => <article className="benefit-item" key={title}><span className="benefit-icon"><Icon size={21} /></span><div><span className="benefit-index">0{index + 1}</span><h3>{title}</h3><p>{text}</p></div><ArrowRight className="benefit-arrow" size={17} /></article>)}
        </div>
      </section>

      <section className="bottom-cta">
        <div className="cta-glow" />
        <div><span className="eyebrow"><span className="eyebrow-line" /> READY WHEN YOU ARE</span><h2>Let's get you<br /><span>moving.</span></h2></div>
        <a href="#home" className="button button-primary cta-button">Book a ride <ArrowRight size={17} /></a>
        <div className="cta-decoration"><Navigation size={82} /></div>
      </section>

      <footer className="footer" id="footer">
        <div className="footer-main">
          <div className="footer-brand"><a className="brand" href="#home"><span className="brand-mark"><Navigation size={18} fill="currentColor" /></span>Ride<span className="brand-accent">Now</span></a><p>Your journey, on your terms.<br />A smarter way to move around your city.</p></div>
          <div className="footer-links"><strong>Explore</strong><a href="#how-it-works">How it works</a><a href="#why-ridenow">Why RideNow</a><a href="#home">Book a ride</a></div>
          <div className="footer-links"><strong>Get started</strong><a href="/login">Passenger login</a><a href="/register">Create an account</a><a href="/driver/register">Become a driver</a></div>
          <div className="footer-location"><span className="footer-location-icon"><MapPin size={17} /></span><strong>Starting in Karachi</strong><p>Built for the city. Ready for the road.</p></div>
        </div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} RideNow. All rights reserved.</span><span>Move freely. Choose confidently.</span></div>
      </footer>
    </main>
  );
}