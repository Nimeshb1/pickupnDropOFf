import React from "react";
import { Link } from "react-router-dom";
const Pricing = () => {


    const vehicles = [

  {
    name: "Large SUV",
    description: "Kia Carnival, Audi Q7, Toyota Kluger or similar",
    passengers: "3–4 passengers",
    price: "$59",
    icon: "bi-car-front",
    bags: "Up to 6 standard bags",
    features: ["Flight tracking included", "Tolls & GST included", "Free waiting time"],
  },
  {
    name: "Lux People Mover",
    description: "Toyota Alphard, Kia Carnival, LDV G10 or similar",
    passengers: "4–6 passengers",
    price: "$89",
    icon: "bi-people-fill",
    bags: "Up to 10 standard bags",
    features: ["Great for families", "Flight tracking included", "Luggage trailer available"],
  }
];

const routePrices = [
  { destination: "Sydney CBD", prices: [59, 79, 109, 139, 169] },
  { destination: "Bondi Beach", prices: [69, 89, 119, 149, 179] },
  { destination: "Manly", prices: [119, 139, 169, 199, 229] },
  { destination: "Chatswood", prices: [89, 109, 139, 169, 199] },
  { destination: "Parramatta", prices: [119, 139, 149, 169, 189] },
  { destination: "Liverpool", prices: [109, 119, 129, 149, 169] },
  { destination: "Blacktown", prices: [109, 129, 159, 189, 219] },
  { destination: "Campbelltown", prices: [159, 179, 169, 179, 199] },
  { destination: "Penrith", prices: [159, 169, 179, 199, 219] },
  { destination: "Marsden Park", prices: [159, 169, 179, 189, 199] },
];

const includedFeatures = [
  {
    icon: "bi-cash-stack",
    title: "Fixed Fare",
    description: "Know your fare before booking. No surprise meter charges.",
  },
  {
    icon: "bi-signpost-2",
    title: "Tolls Included",
    description: "Tolls are included in the quoted fare shown on this pricing page.",
  },
  {
    icon: "bi-airplane",
    title: "Flight Tracking",
    description: "Flight tracking helps coordinate airport pickup times.",
  },
  {
    icon: "bi-clock",
    title: "Waiting Time",
    description: "Waiting arrangements can be confirmed when you book.",
  },
  {
    icon: "bi-briefcase",
    title: "Luggage Assistance",
    description: "Assistance with loading and unloading your luggage.",
  },
  {
    icon: "bi-receipt",
    title: "GST Information",
    description: "Check your booking confirmation for fare and tax details.",
  },
];

const faqs = [
  {
    question: "Are the fares fixed?",
    answer:
      "The prices shown are fixed example fares for the listed Sydney Airport routes. Your final fare should be confirmed before you complete your booking.",
  },
  {
    question: "How can I pay?",
    answer:
      "Payment options can be confirmed when you make your booking. Your booking confirmation should show the accepted payment methods.",
  },
  {
    question: "What happens if my flight is delayed?",
    answer:
      "Provide your flight details when booking so pickup arrangements can be coordinated if your flight time changes.",
  },
  {
    question: "Do you charge extra for early morning or late-night pickups?",
    answer:
      "Check the fare shown for your trip before confirming. Any applicable additional charges should be disclosed before booking.",
  },
  {
    question: "Can I change or cancel my booking?",
    answer:
      "Contact the booking team as soon as possible if you need to change or cancel a booking. Cancellation terms should be confirmed at the time of booking.",
  },
  {
    question: "My destination is not listed. Can I still get a transfer?",
    answer:
      "Yes, you can request a custom quote for destinations that are not listed in the route table.",
  },
];

  return (
    <main className="pricing-page">

      {/* HERO */}
      <section className="pricing-hero">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-8">
              <span className="pricing-eyebrow">
                <i className="bi bi-tag-fill"></i> TRANSPARENT PRICING
              </span>

              <h1>
                Fixed Fares.
                <br />
                <span>No Surprises.</span>
              </h1>

              <p className="pricing-hero-text">
                Simple and transparent airport transfer pricing.
                Know your fare before you travel.
              </p>

              <div className="d-flex flex-wrap gap-3 mt-4">
                <Link to="/quote" className="btn pricing-primary-btn">
                  Get a Free Quote <i className="bi bi-arrow-right"></i>
                </Link>

                <a href="#route-prices" className="btn pricing-outline-btn">
                  Browse Route Prices
                </a>
              </div>

              <div className="pricing-stats">
                <div>
                  <strong>From $39</strong>
                  <span>Vehicle fares</span>
                </div>
                <div>
                  <strong>4 Options</strong>
                  <span>Vehicle types</span>
                </div>
                <div>
                  <strong>24/7</strong>
                  <span>Booking enquiries</span>
                </div>
              </div>
            </div>

            <div className="col-lg-4 d-none d-lg-block">
              <div className="hero-price-card">
                <i className="bi bi-car-front-fill"></i>
                <span>Airport transfers from</span>
                <strong>$39</strong>
                <small>Choose a vehicle that suits your journey.</small>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* HOW PRICING WORKS */}
      <section className="pricing-section">
        <div className="container">
          <div className="section-heading text-center">
            <span>HOW IT WORKS</span>
            <h2>Simple, Transparent Pricing</h2>
            <p>Booking your next transfer is easy.</p>
          </div>

          <div className="row g-4">
            {[
              {
                icon: "bi-geo-alt",
                title: "Enter Your Destination",
                text: "Enter your pickup and drop-off locations to find your fare.",
              },
              {
                icon: "bi-calendar-check",
                title: "Confirm Your Booking",
                text: "Choose your vehicle and provide your booking details.",
              },
              {
                icon: "bi-car-front",
                title: "Enjoy Your Ride",
                text: "Your driver will collect you at your selected pickup location.",
              },
            ].map((item, index) => (
              <div className="col-md-4" key={item.title}>
                <div className="pricing-step">
                  <div className="step-number">0{index + 1}</div>
                  <div className="step-icon">
                    <i className={`bi ${item.icon}`}></i>
                  </div>
                  <h4>{item.title}</h4>
                  <p>{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* VEHICLES */}
      <section className="pricing-section vehicle-section">
        <div className="container">
          <div className="section-heading text-center">
            <span>OUR VEHICLES</span>
            <h2>Choose Your Vehicle</h2>
            <p>Options for individuals, families and larger groups.</p>
          </div>

          <div className="row g-4">
            {vehicles.map((vehicle) => (
              <div className="col-md-6 col-lg-3" key={vehicle.name}>
                <div className="vehicle-price-card">
                  {vehicle.popular && (
                    <div className="popular-label">MOST POPULAR</div>
                  )}

                  <div className="vehicle-icon">
                    <i className={`bi ${vehicle.icon}`}></i>
                  </div>

                  <h3>{vehicle.name}</h3>
                  <p className="vehicle-description">
                    {vehicle.description}
                  </p>

                  <div className="passenger-count">
                    <i className="bi bi-people"></i> {vehicle.passengers}
                  </div>

                  <div className="vehicle-price">
                    <small>Fares from</small>
                    <strong>{vehicle.price}</strong>
                  </div>

                  <ul className="vehicle-features">
                    <li>
                      <i className="bi bi-check-circle-fill"></i>
                      {vehicle.bags}
                    </li>
                    {vehicle.features.map((feature) => (
                      <li key={feature}>
                        <i className="bi bi-check-circle-fill"></i>
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <Link to="/" className="vehicle-quote-btn">
                    Get a Quote <i className="bi bi-arrow-right"></i>
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <p className="text-center mt-4 text-muted">
            Travelling with 12 or more passengers?{" "}
            <Link to="/">Request a custom quote.</Link>
          </p>
        </div>
      </section>

      {/* ROUTE PRICES */}
      <section className="pricing-section route-section" id="route-prices">
        <div className="container">
          <div className="section-heading text-center">
            <span>POPULAR ROUTES</span>
            <h2>Sydney Airport Transfer Prices</h2>
            <p>Example one-way fares from Sydney Airport.</p>
          </div>

          <div className="route-table-wrapper">
            <div className="table-responsive">
              <table className="table route-table align-middle">
                <thead>
                  <tr>
                    <th>Destination</th>
                    <th>1–2 pax</th>
                    <th>3–4 pax</th>
                    <th>5–6 pax</th>
                    <th>7–8 pax</th>
                    <th>9–11 pax</th>
                  </tr>
                </thead>

                <tbody>
                  {routePrices.map((route) => (
                    <tr key={route.destination}>
                      <td className="destination-name">
                        <i className="bi bi-geo-alt-fill"></i>
                        {route.destination}
                      </td>

                      {route.prices.map((price, index) => (
                        <td key={index}>${price}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="route-table-footer">
              <span>
                <i className="bi bi-info-circle"></i>
                All fares shown are one-way example prices.
              </span>
              <Link to="/quote">
                Get a custom quote <i className="bi bi-arrow-right"></i>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* INCLUDED */}
      <section className="pricing-section">
        <div className="container">
          <div className="section-heading text-center">
            <span>THE SERVICE</span>
            <h2>What's Included?</h2>
            <p>Important details about your transfer.</p>
          </div>

          <div className="row g-4">
            {includedFeatures.map((item) => (
              <div className="col-md-6 col-lg-4" key={item.title}>
                <div className="included-card">
                  <div className="included-icon">
                    <i className={`bi ${item.icon}`}></i>
                  </div>
                  <div>
                    <h4>{item.title}</h4>
                    <p>{item.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
     

      {/* CTA */}
      <section className="pricing-cta">
        <div className="container text-center">
          <span>READY TO TRAVEL?</span>
          <h2>Get Your Transfer Quote Today</h2>
          <p>
            Enter your journey details and get started with your booking.
          </p>

          <Link to="/quote" className="btn pricing-primary-btn">
            Calculate Your Fare <i className="bi bi-arrow-right"></i>
          </Link>
        </div>
      </section>
      </main>
  )
}

export default Pricing