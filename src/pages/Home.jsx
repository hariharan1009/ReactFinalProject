import React from "react"
import { Link } from "react-router-dom"

export default function Home() {

  return (

    <section className="home-page">

      <div className="home-hero">

        <div className="hero-content">

          <span>
            WELCOME sss TO TRAVELNEST
          </span>

          <h1>
            Discover Places
            <br />
            Worth Exploring
          </h1>

          <p>
            Explore beautiful destinations,
            discover exciting experiences, and
            plan your next unforgettable journey
            with TravelNest.
          </p>

          <div className="hero-buttons">

            <Link
              to="/destinations"
              className="primary-button"
            >
              Explore Destinations
            </Link>

            <Link
              to="/packages"
              className="secondary-button"
            >
              View Packages
            </Link>

          </div>

        </div>

      </div>

      <div className="home-section">

        <div className="section-heading">

          <span>
            WHY TRAVELNEST
          </span>

          <h2>
            Everything You Need
            <br />
            For Your Next Journey
          </h2>

          <p>
            TravelNest makes travel planning
            simple, convenient, and enjoyable.
          </p>

        </div>

        <div className="feature-grid">

          <div className="feature-card">

            <div className="feature-icon">
              🌎
            </div>

            <h3>
              Discover
            </h3>

            <p>
              Find amazing destinations and
              discover new places to explore.
            </p>

          </div>

          <div className="feature-card">

            <div className="feature-icon">
              🧳
            </div>

            <h3>
              Plan
            </h3>

            <p>
              Choose travel packages that
              match your interests and budget.
            </p>

          </div>

          <div className="feature-card">

            <div className="feature-icon">
              ❤️
            </div>

            <h3>
              Experience
            </h3>

            <p>
              Create beautiful memories and
              enjoy every part of your journey.
            </p>

          </div>

        </div>

      </div>

      <div className="home-image-section">

        <div>

          <span>
            YOUR NEXT ADVENTURE
          </span>

          <h2>
            The World Is Waiting
            <br />
            For You
          </h2>

          <p>
            From peaceful beaches to exciting
            mountain adventures, discover a
            destination that inspires you.
          </p>

          <Link
            to="/booking"
            className="primary-button"
          >
            Plan My Trip
          </Link>

        </div>

      </div>

      <div className="about-cta">

        <h2>
          Where Will You Go Next?
        </h2>

        <p>
          Explore new places and start planning
          your next unforgettable journey.
        </p>

        <Link
          to="/destinations"
          className="cta-button"
        >
          Start Exploring
        </Link>

      </div>

    </section>
  )
}