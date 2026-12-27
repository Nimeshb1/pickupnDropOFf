
import React from "react";
import { Link } from "react-router-dom";
import "../Services.css"

const Service = () => {



const Services = [
  {
    icon: "bi-airplane",
    title: "Airport Transfers",
    description:
      "Enjoy convenient door-to-door airport transportation. We make airport pickups and drop-offs simple and stress-free."
  },
  {
    icon: "bi-suitcase-lg-fill",
    title: "Cruise Terminal Transfers",
    description:
      "Reliable transfers to and from cruise terminals, helping you start and finish your holiday comfortably."
  },
  {
    icon: "bi-briefcase",
    title: "Corporate Transfers",
    description:
      "Professional transport for business meetings, corporate events and executive travel."
  },
  {
    icon: "bi-people",
    title: "Group Transfers",
    description:
      "Convenient transport for families, friends and groups travelling together."
  },
  {
    icon: "bi-building",
    title: "Hotel Transfers",
    description:
      "Travel between hotels, airports and destinations with comfortable door-to-door service."
  },
  {
    icon: "bi-geo-alt",
    title: "Point-to-Point Transfers",
    description:
      "Need to get somewhere? Book a direct transfer from your pickup location to your destination."
  },
  {
    icon: "bi-moon-stars",
    title: "Early Morning & Late Night",
    description:
      "Plan your journey around your schedule with pre-arranged transport at convenient times."
  },
  {
    icon: "bi-car-front",
    title: "Private Transfers",
    description:
      "Enjoy a private ride without sharing your journey with other passengers."
  }
];
return (
    <div className="services-page">

      {/* HERO */}
      <section className="services-hero">
        <div className="container">
          <span>OUR SERVICES</span>
          <h1>Transport made simple.</h1>
          <p>
            Reliable pickup and drop-off services for your everyday
            travel, airport transfers and special journeys.
          </p>

          <Link to="/quote" className="btn services-hero-btn">
            Get a free quote
            <i className="bi bi-arrow-right ms-2"></i>
          </Link>
        </div>
      </section>

      {/* SERVICES */}
      <section className="services-list-section">
        <div className="container">

          <div className="text-center services-section-heading">
            <span>WHAT WE OFFER</span>
            <h2>Explore our services</h2>
            <p>
              Whether you're travelling alone or with a group,
              we've got your journey covered.
            </p>
          </div>

          <div className="row g-4">
            {Services.map((service, index) => (
              <div className="col-md-6 col-lg-3" key={index}>
                <div className="service-detail-card h-100">

                  <div className="detail-icon">
                    <i className={`bi ${service.icon}`}></i>
                  </div>

                  <h5>{service.title}</h5>

                  <p>{service.description}</p>

                  <Link to="/" className="service-link">
                    Get a quote
                    <i className="bi bi-arrow-right ms-2"></i>
                  </Link>

                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="why-us-section">
        <div className="container">
          <div className="row align-items-center g-5">

            <div className="col-lg-6">
              <span>WHY CHOOSE US</span>
              <h2>Your journey matters to us.</h2>
              <p>
                We aim to make every journey convenient,
                comfortable and straightforward.
              </p>
            </div>

            <div className="col-lg-6">
              <div className="row g-4">

                <div className="col-6">
                  <i className="bi bi-cash-coin"></i>
                  <h6>Upfront pricing</h6>
                  <p>Know your fare before booking.</p>
                </div>

                <div className="col-6">
                  <i className="bi bi-clock"></i>
                  <h6>Flexible scheduling</h6>
                  <p>Arrange a pickup that suits you.</p>
                </div>

                <div className="col-6">
                  <i className="bi bi-car-front"></i>
                  <h6>Private transport</h6>
                  <p>Travel comfortably to your destination.</p>
                </div>

                <div className="col-6">
                  <i className="bi bi-calendar-check"></i>
                  <h6>Easy booking</h6>
                  <p>Request your quote online.</p>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* CALL TO ACTION */}
      <section className="services-cta">
        <div className="container text-center">
          <h2>Ready to plan your next journey?</h2>
          <p>Tell us where you're going and get a free quote.</p>
          <Link to="/" className="btn services-hero-btn">
            Book your transfer
            <i className="bi bi-arrow-right ms-2"></i>
          </Link>
        </div>
      </section>

    </div>
  );
}

export default Service;
