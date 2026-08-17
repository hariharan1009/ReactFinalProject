import React from "react"
import {NavLink,Outlet} from "react-router-dom"

export default function Packages() {

  return (

    <section className="packages-page">

      <div className="packages-hero">

        <span>
          TRAVEL PACKAGES
        </span>

        <h1>
          Choose Your
          <br />
          Perfect Experience
        </h1>

        <p>
          Find a package that matches your
          travel style and interests.
        </p>

      </div>

      <div className="packages-section">

        <div className="package-tabs">

          <NavLink to="domestic">
            Domestic
          </NavLink>

          <NavLink to="international">
            International
          </NavLink>

          <NavLink to="adventure">
            Adventure
          </NavLink>

        </div>

        <div className="package-content">

          <Outlet />

        </div>

      </div>

    </section>
  )
}