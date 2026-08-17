import React from "react"
import { Link, useParams } from "react-router-dom"
import useFetch from "../hooks/useFetch"
import Loader from "../components/Loader"

export default function DestinationDetails() {

  const { country } = useParams()
  const {data,loading,error } = useFetch("https://countriesnow.space/api/v0.1/countries")
  const countryName = decodeURIComponent(country || "")
  const destination = data?.data?.find( (item) => item.country.toLowerCase() === countryName.toLowerCase() )

  if (loading) {

    return (
      <section className="details-page">
        <Loader />
      </section>
    )

  }

  if (error) {

    return (

      <section className="details-page">

        <div className="error-message">

          <h2>
            Unable to load destination
          </h2>

          <p>
            {error}
          </p>

          <Link
            to="/destinations"
            className="primary-button">
            Back to Destinations
          </Link>

        </div>

      </section>

    )

  }

  if (!destination) {

    return (

      <section className="details-page">

        <div className="no-results">

          <h2>
            Destination Not Found
          </h2>

          <p>
            We could not find information for:
            {" "}
            {countryName}
          </p>

          <Link
            to="/destinations"
            className="primary-button"
          >
            Back to Destinations
          </Link>

        </div>

      </section>

    )

  }

  const cities = destination.cities || []

  return (

    <section className="details-page">

      <div className="details-hero">

        <div className="details-hero-content">

          <span>
            TRAVELNEST DESTINATION
          </span>

          <h1>
            Explore {destination.country}
          </h1>

          <p>
            Discover beautiful cities and
            unforgettable experiences in{" "}
            {destination.country}.
          </p>

        </div>

      </div>

      <div className="details-section">

        <div className="details-content">

          <div className="details-intro">

            <span className="section-label">
              DISCOVER
            </span>

            <h2>
              Welcome to {destination.country}
            </h2>

            <p>
              Plan your next adventure in{" "}
              {destination.country}.
              Explore cities, discover new
              experiences and create memories
              that will last a lifetime.
            </p>

          </div>

          <div className="details-info-grid">

            <div className="details-info-card">
              <span>
                COUNTRY
              </span>
              <h3>
                {destination.country}
              </h3>
            </div>

            <div className="details-info-card">
              <span>
                COUNTRY CODE
              </span>
              <h3>
                {destination.iso2}
              </h3>
            </div>

            <div className="details-info-card">
              <span>
                CITIES
              </span>
              <h3>
                {cities.length}
              </h3>
            </div>
          </div>

          <div className="cities-section">
            <div className="section-heading">
              <span>
                PLACES TO VISIT
              </span>
              <h2>
                Explore Cities
              </h2>
              <p>
                Discover some of the cities you
                can include in your travel plan.
              </p>
            </div>

            <div className="cities-grid">

              {cities.length > 0 ? (

                cities
                  .slice(0, 12)
                  .map((city, index) => (

                    <div
                      className="city-card"
                      key={`${city}-${index}`}
                    >

                      <div className="city-icon">
                        📍
                      </div>

                      <h3>
                        {city}
                      </h3>

                      <p>
                        Discover the attractions,
                        culture and experiences
                        of {city}.
                      </p>

                    </div>

                  ))

              ) : (

                <p>
                  City information is not
                  available for this destination.
                </p>

              )}

            </div>

          </div>

          <div className="booking-cta">

            <div>

              <span>
                READY FOR YOUR JOURNEY?
              </span>

              <h2>
                Plan Your Trip to{" "}
                {destination.country}
              </h2>

              <p>
                Start planning your unforgettable
                journey with TravelNest today.
              </p>

            </div>

            <div className="booking-actions">

              <Link
                to="/booking"
                className="primary-button"
              >
                Book Package
              </Link>

              <Link
                to="/destinations"
                className="secondary-button"
              >
                Back to Destinations
              </Link>

            </div>

          </div>

        </div>

      </div>

    </section>

  )
}