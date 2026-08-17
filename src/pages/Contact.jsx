import React, {useState} from "react"

export default function Contact() {

  const [formData, setFormData] = useState({name: "",email: "",message: ""})
  const [submitted, setSubmitted] = useState(false)


  function handleChange(event) {

    setFormData({
      ...formData,
      [event.target.name]:
        event.target.value
    })

  }

  function handleSubmit(event) {

    event.preventDefault()

    setSubmitted(true)

    setFormData({
      name: "",
      email: "",
      message: ""
    })

  }

  return (

    <section className="contact-page">

      <div className="contact-header">
        <span>
          GET IN TOUCH
        </span>
        <h1>
          We'd Love To Hear From You
        </h1>
        <p>
          Have a question about a destination
          or package? Send us a message.
        </p>

      </div>

      <div className="contact-container">

        <div className="contact-info">
          <h2>
            Contact TravelNest
          </h2>
          <p>
            Our team is here to help you with
            your travel plans and questions.
          </p>

          <div className="contact-item">
            <strong>
              📧 Email
            </strong>
            <p>
              travelnest@example.com
            </p>
          </div>

          <div className="contact-item">
            <strong>
              📞 Phone
            </strong>
            <p>
              +91 98765 43210
            </p>
          </div>

          <div className="contact-item">
            <strong>
              📍 Address
            </strong>
            <p>
              Chennai, Tamil Nadu, India
            </p>
          </div>

        </div>

        <form
          className="contact-form"
          onSubmit={handleSubmit} >

          <div className="form-group">

            <label>
              Name
            </label>

            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Your name"
              required />

          </div>

          <div className="form-group">

            <label>
              Email
            </label>

            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Your email"
              required/>

          </div>

          <div className="form-group">

            <label>
              Message
            </label>

            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Write your message..."
              rows="6"
              required />

          </div>

          <button
            type="submit"
            className="primary-button">
            Send Message
          </button>

          {submitted && (

            <div className="success-message">
              Thank you! Your message has
              been submitted successfully.
            </div>

          )}

        </form>

      </div>

    </section>
  )
}