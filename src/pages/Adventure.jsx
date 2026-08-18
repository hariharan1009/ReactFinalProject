import React from "react"
import { Link } from "react-router-dom"

export default function Adventure() {

  return (

    <div className="package-grid">

      <div className="package-card">

        <img
          src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80"
          alt="Mountain adventure"/>

        <div>

          <span>
            5 DAYS / 4 NIGHTS
          </span>

          <h3>



            
            Himalayan Adventure
          </h3>

          <p>
            Enjoy mountain landscapes, outdoor
            activities, scenic trails, and
            unforgettable views.
          </p>

          <h4>
            ₹32,999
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
          src="https://images.unsplash.com/photo-1521336575822-6da63fb45455?auto=format&fit=crop&w=800&q=80"
          alt="Adventure travel"/>

        <div>

          <span>
            4 DAYS / 3 NIGHTS
          </span>

          <h3>
            Goa Adventure
          </h3>

          <p>
            Enjoy beaches, outdoor activities,
            scenic locations, and exciting
            experiences.
          </p>

          <h4>
            ₹21,999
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