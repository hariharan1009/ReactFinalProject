import React from "react"
import { Link } from "react-router-dom"

export default function About() {

  return (

    <section className="about-page">

      <div className="about-hero">

        <div>

          <span>
            ABOUT TRAVELNEST
          </span>

          <h1>
            Making Every Journey
            <br />
            Worth Remembering
          </h1>

          <p>
            TravelNest is a travel booking platform
            designed to help travelers discover
            exciting destinations and plan memorable
            journeys with ease.
          </p>

        </div>

      </div>

      <div className="about-section">

        <div className="about-text">

          <span className="section-label">
            OUR STORY
          </span>

          <h2>
            Travel Made Simple
          </h2>

          <p>
            Planning a trip should be exciting,
            not complicated. TravelNest brings
            destinations, travel information, and
            booking options together in one
            convenient application.
          </p>

          <p>
            Whether you are looking for a relaxing
            beach holiday, a mountain adventure,
            or an international experience,
            TravelNest helps you discover
            possibilities and plan your next journey.
          </p>

          <Link
            to="/destinations"
            className="primary-button"
          >
            Explore Destinations
          </Link>

        </div>

        <div className="about-image">

          <img
            src="https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=900&q=80"
            alt="Traveler exploring"
          />

        </div>

      </div>

      <div className="mission-section">

        <div className="section-heading">

          <span>
            OUR MISSION
          </span>

          <h2>
            Making Travel More Accessible
          </h2>

          <p>
            Our goal is to make discovering and
            planning trips simple, enjoyable,
            and accessible.
          </p>

        </div>

        <div className="mission-grid">

          <div className="mission-card">

            <div>🌎</div>

            <h3>
              Explore
            </h3>

            <p>
              Discover destinations and experiences
              that inspire your next adventure.
            </p>

          </div>

          <div className="mission-card">

            <div>🧭</div>

            <h3>
              Plan
            </h3>

            <p>
              Organize your travel plans with a
              simple and user-friendly experience.
            </p>

          </div>

          <div className="mission-card">

            <div>❤️</div>

            <h3>
              Experience
            </h3>

            <p>
              Create meaningful memories and enjoy
              every part of your journey.
            </p>

          </div>

        </div>

      </div>

      <div className="stats-section">

        <div>
          <h2>50+</h2>
          <p>Destinations</p>
        </div>

        <div>
          <h2>10K+</h2>
          <p>Travelers</p>
        </div>

        <div>
          <h2>25+</h2>
          <p>Travel Packages</p>
        </div>

        <div>
          <h2>4.8/5</h2>
          <p>Traveler Rating</p>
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
          to="/booking"
          className="cta-button"
        >
          Plan My Trip
        </Link>

      </div>

    </section>
  )
}