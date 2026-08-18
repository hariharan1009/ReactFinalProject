import React, {useId,useRef,useState} from "react"
import { useNavigate } from "react-router-dom"
import { useBooking } from "../context/BookingContext"

export default function Booking() {
  const navigate = useNavigate()
  const { addBooking } = useBooking()
  const nameId = useId()
  const emailId = useId()
  const phoneId = useId()
  const destinationId = useId()
  const dateId = useId()
  const travelersId = useId()
  const nameRef = useRef(null)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    destination: "",
    date: "",
    travelers: ""

    
  })
  const [errors, setErrors] = useState({})
  const [success, setSuccess] = useState(false)

  function handleChange(event) {

    const { name, value} = event.target

    setFormData({
      ...formData,
      [name]: value
    })
  }

  function validateForm() {

    const newErrors = {}

    if (!formData.name.trim()) {
      newErrors.name = "Name is required"
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required"
    } else if (
      !/\S+@\S+\.\S+/.test(formData.email)
    ) {
      newErrors.email = "Please enter a valid email"
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required"
    } else if (
      !/^[0-9]{10}$/.test(formData.phone)
    ) {

      newErrors.phone = "Enter a valid 10 digit phone number"
    }

    if (!formData.destination) {
      newErrors.destination = "Please select a destination"
    }

    if (!formData.date) {
      newErrors.date = "Please select a travel date"
    }

    if (!formData.travelers) {
         newErrors.travelers = "Please select number of travelers"
    }

    return newErrors
  }

  function handleSubmit(event) {

    event.preventDefault()

    const validationErrors = validateForm();


    setErrors(validationErrors);

    if (
      Object.keys(validationErrors).length > 0
    ) {

      if (validationErrors.name) {
        nameRef.current.focus();
      }

      return
    }

    addBooking({
      id: Date.now(),
      ...formData
    })

    setSuccess(true)

    setFormData({

      name: "",
      email: "",
      phone: "",
      destination: "",
      date: "",
      travelers: ""

    })

  }

  return (

    <section className="booking-page">

      <div className="booking-header">

        <span>
          PLAN YOUR JOURNEY
        </span>

        <h1>
          Book Your Next Adventure
        </h1>

        <p>
          Fill in the form below and our team
          will help you plan your perfect trip.
        </p>

      </div>

      <div className="booking-container">

        <form
          className="booking-form"
          onSubmit={handleSubmit}>

          <div className="form-group">

            <label htmlFor={nameId}>
              Full Name
            </label>

            <input
              id={nameId}
              ref={nameRef}
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your full name"/>

            {errors.name && (
              <small>
                {errors.name}
              </small>
            )}

          </div>

          <div className="form-group">

            <label htmlFor={emailId}>
              Email Address
            </label>

            <input
              id={emailId}
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"/>

            {errors.email && (
              <small>
                {errors.email}
              </small>
            )}

          </div>

          <div className="form-group">

            <label htmlFor={phoneId}>
              Phone Number
            </label>

            <input
              id={phoneId}
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="10 digit phone number"/>

            {errors.phone && (
              <small>
                {errors.phone}
              </small>
            )}

          </div>

          <div className="form-group">

            <label htmlFor={destinationId}>
              Destination
            </label>

            <select
              id={destinationId}
              name="destination"
              value={formData.destination}
              onChange={handleChange}>

              <option value="">
                Select destination
              </option>
              <option value="India">
                India
              </option>
              <option value="Bali">
                Bali
              </option>
              <option value="Japan">
                Japan
              </option>
              <option value="Thailand">
                Thailand
              </option>
              <option value="Europe">
                Europe
              </option>

            </select>

            {errors.destination && (
              <small>
                {errors.destination}
              </small>
            )}

          </div>

          <div className="form-row">

            <div className="form-group">

              <label htmlFor={dateId}>
                Travel Date
              </label>

              <input
                id={dateId}
                type="date"
                name="date"
                value={formData.date}
                onChange={handleChange}/>

              {errors.date && (
                <small>
                  {errors.date}
                </small>
              )}

            </div>

            <div className="form-group">

              <label htmlFor={travelersId}>
                Travelers
              </label>

              <select
                id={travelersId}
                name="travelers"
                value={formData.travelers}
                onChange={handleChange}>

                <option value="">
                  Select
                </option>
                <option value="1">
                  1 Person
                </option>
                <option value="2">
                  2 People
                </option>
                <option value="3">
                  3 People
                </option>
                <option value="4">
                  4 People
                </option>
                <option value="5+">
                  5+ People
                </option>

              </select>

              {errors.travelers && (
                <small>
                  {errors.travelers}
                </small>
              )}

            </div>

          </div>

          <button
            type="submit"
            className="primary-button form-button">
            Submit Booking
          </button>

          {success && (
            <div className="success-message">

              <h3>
                Booking Request Submitted!
              </h3>

              <p>
                Thank you for choosing TravelNest.
                We will contact you shortly.
              </p>

              <button
                type="button"
                onClick={() => navigate("/")}>
                Back to Home
              </button>

            </div>

          )}

        </form>

      </div>

    </section>
  )
}