import React from "react"
import { Routes, Route } from "react-router-dom"
import Navbar from "./components/Navbar"
import Footer from "./components/Footer"
import Home from "./pages/Home"
import About from "./pages/About"
import Destinations from "./pages/Destinations"
import DestinationDetails from "./pages/DestinationDetails"
import Packages from "./pages/Packages"
import Domestic from "./pages/Domestic"
import International from "./pages/International"
import Adventure from "./pages/Adventure"
import Booking from "./pages/Booking"
import Contact from "./pages/Contact"

export default function App() {
  return (
    <>
      <Navbar />

      <main>
        <Routes>

          <Route
            path="/"
            element={<Home />}/>

          <Route
            path="/about"
            element={<About />}/>

         <Route path="/destinations">
         <Route
         index
         element={<Destinations />}/>
         
         <Route
         path=":country"
         element={<DestinationDetails />}/>
         </Route>

          <Route
            path="/packages"
            element={<Packages />}>
            <Route
              path="domestic"
              element={<Domestic />}/>

            <Route
              path="international"
              element={<International />}/>

            <Route
              path="adventure"
              element={<Adventure />}/>
          </Route>

          <Route
            path="/booking"
            element={<Booking />}/>

          <Route
            path="/contact"
            element={<Contact />}/>

        </Routes>
      </main>

      <Footer />
    </>
  )
}