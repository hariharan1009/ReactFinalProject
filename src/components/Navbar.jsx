import React from "react"
import { NavLink } from "react-router-dom"

export default function Navbar() {

  return (
    <nav className="navbar">

      <div className="navbar-container">

        <NavLink
          to="/"
          className="logo">
          TravelNest
        </NavLink>


        <div className="nav-links">

          <NavLink to="/">
            Home
          </NavLink>

          <NavLink to="/destinations">
            Destinations
          </NavLink>

          <NavLink to="/packages">
            Packages
          </NavLink>

          <NavLink to="/about">
            About
          </NavLink>

          <NavLink to="/contact">
            Contact
          </NavLink>

          <NavLink
            to="/booking"
            className="nav-button">
            Book Now
          </NavLink>

        </div>

      </div>

    </nav>
  )
}