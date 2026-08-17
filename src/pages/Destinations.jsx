import React from "react"
import { Link, useSearchParams } from "react-router-dom"
import useFetch from "../hooks/useFetch"
import Loader from "../components/Loader"

export default function Destinations() {

  const [searchParams, setSearchParams] = useSearchParams()
  const search = searchParams.get("search") || ""
  const { data,loading,error} = useFetch("https://countriesnow.space/api/v0.1/countries")
  const countries =data?.data ? data.data.filter((country) =>
            country.country
              .toLowerCase()
              .includes(search.toLowerCase())
          )
          .slice(0, 20): []

  function handleSearch(event) {

    const value = event.target.value

    if (value.trim()) {
      setSearchParams({
        search: value
      })
    } else {
      setSearchParams({})
    }
  }

  return (

    <section className="destinations-page">

      <div className="destinations-hero">

        <div>

          <span>
            EXPLORE THE WORLD
          </span>

          <h1>
            Discover Your
            <br />
            Next Destination
          </h1>

          <p>
            Explore beautiful countries and discover
            exciting places for your next journey.
          </p>

        </div>

      </div>

      <div className="destinations-section">

        <div className="section-heading">

          <span>
            DESTINATIONS
          </span>

          <h2>
            Places Worth Exploring
          </h2>

          <p>
            Discover countries, cities and places
            that could become part of your next adventure.
          </p>

        </div>

        <div className="search-box">

          <input
            type="text"
            placeholder="Search countries..."
            value={search}
            onChange={handleSearch}
          />

        </div>

        {loading && (
          <Loader />
        )}

        {error && (

          <div className="error-message">

            <h3>
              Something went wrong
            </h3>

            <p>
              We couldn't load the destinations.
            </p>

            <small>
              {error}
            </small>

          </div>

        )}

        {!loading &&
          !error &&
          countries.length === 0 && (

            <div className="no-results">

              <h3>
                No destinations found
              </h3>

              <p>
                Try searching for another country.
              </p>

            </div>

          )}


        {!loading &&
          !error &&
          countries.length > 0 && (

            <div className="destination-grid">

              {countries.map((country) => (

                <div
                  className="destination-card"
                  key={country.iso2}>

                  <div className="destination-image">

                    <div className="destination-placeholder">
                      🌍
                    </div>

                  </div>

                  <div className="destination-content">

                    <span className="card-label">
                      DESTINATION
                    </span>

                    <h3>
                      {country.country}
                    </h3>

                    <p>
                      Explore the beautiful cities
                      and experiences available in{" "}
                      {country.country}.
                    </p>

                    <div className="destination-info">

                      <div>

                        <span>
                          COUNTRY CODE
                        </span>

                        <strong>
                          {country.iso2}
                        </strong>

                      </div>

                      <div>

                        <span>
                          CITIES
                        </span>

                        <strong>
                          {country.cities?.length || 0}
                        </strong>

                      </div>

                    </div>

                    <Link
                      to={`/destinations/${encodeURIComponent(
                        country.country
                      )}`}
                      className="primary-button"
                    >
                      Explore Destination
                    </Link>

                  </div>

                </div>

              ))}

            </div>

          )}

      </div>

    </section>

  )
}