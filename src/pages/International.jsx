import React from "react"
import { Link } from "react-router-dom"

export default function International() {

  return (

    <div className="package-grid">

      <div className="package-card">

        <img
          src="https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=800&q=80" alt="Bali"/>

        <div>

          <span>
            6 DAYS / 5 NIGHTS
          </span>

          <h3>
            Bali Getaway
          </h3>

          <p>
            Discover tropical beaches, temples,
            local culture, and beautiful island
            experiences in Bali.
          </p>

          <h4>
            ₹45,999
          </h4>

          <Link
            to="/booking"
            className="primary-button">
            Book Package
          </Link>

        </div>

      </div>

      <div className="package-card">

        <img
          src="https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=800&q=80" alt="Tokyo"/>

        <div>

          <span>
            7 DAYS / 6 NIGHTS
          </span>

          <h3>
            Tokyo Explorer
          </h3>

          <p>
            Experience modern Japan, traditional
            culture, amazing food, and exciting
            city attractions.
          </p>

          <h4>
            ₹79,999
          </h4>

          <Link
            to="/booking"
            className="primary-button">
            Book Package
          </Link>

        </div>

      </div>

    </div>
  )
}