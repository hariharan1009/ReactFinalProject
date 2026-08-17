import React from "react"
import { Link } from "react-router-dom"

export default function Domestic() {

  return (

    <div className="package-grid">

      <div className="package-card">

        <img
          src="https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=800&q=80" alt="India"/>

        <div>

          <span>
            5 DAYS / 4 NIGHTS
          </span>

          <h3>
            Incredible India
          </h3>

          <p>
            Explore historic cities, beautiful
            landscapes, delicious food, and
            unforgettable cultural experiences.
          </p>

          <h4>
            ₹25,999
          </h4>

          <Link
            to="/booking"
            className="primary-button"
          >
            Book Package
          </Link>

        </div>

      </div>

      <div className="package-card">

        <img
          src="https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=800&q=80"
          alt="Kerala"/>

        <div>

          <span>
            4 DAYS / 3 NIGHTS
          </span>

          <h3>
            Kerala Escape
          </h3>

          <p>
            Experience peaceful backwaters,
            greenery, beaches, local cuisine,
            and relaxing surroundings.
          </p>

          <h4>
            ₹18,999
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