import React from "react"
import { Link } from "react-router-dom"

export default function Footer() {

  return (
    <footer className="footer">

      <div className="footer-container">

        <div className="footer-about">

          <h2>
            TravelNest
          </h2>

          <p>
            Discover beautiful destinations,
            plan unforgettable journeys, and
            make every trip worth remembering.
          </p>

        </div>

        <div className="footer-links">

          <h3>
            Quick Links
          </h3>

          <Link to="/">
            Home
          </Link>

          <Link to="/destinations">
            Destinations
          </Link>

          <Link to="/packages">
            Packages
          </Link>

          <Link to="/about">
            About
          </Link>

        </div>

        <div className="footer-links">

          <h3>
            Support
          </h3>

          <Link to="/contact">
            Contact Us
          </Link>

          <Link to="/booking">
            Book a Trip
          </Link>

          <span>
            travelnest@example.com
          </span>

          <span>
            +91 98765 43210
          </span>

        </div>

      </div>

      <div className="footer-bottom">

        <p>
          © 2026 TravelNest. All Rights Reserved.
        </p>

      </div>

    </footer>
  )
}