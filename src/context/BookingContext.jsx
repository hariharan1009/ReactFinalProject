import React, {createContext,useContext,useReducer} from "react"

const BookingContext = createContext()

function bookingReducer(state, action) {

  switch (action.type) {

    case "ADD_BOOKING":

      return {
        ...state,
        bookings: [
          ...state.bookings,
          action.payload
        ]
      }

    case "REMOVE_BOOKING":

      return {
        ...state,
        bookings: state.bookings.filter(
          (booking) =>
            booking.id !== action.payload
        )
      }

    default:
      return state
  }
}

export function BookingProvider({ children }) {

  const [state, dispatch] = useReducer(
    bookingReducer,
    {
      bookings: []
    }
  )

  function addBooking(booking) {

    dispatch({
      type: "ADD_BOOKING",
      payload: booking
    })

  }

  function removeBooking(id) {

    dispatch({
      type: "REMOVE_BOOKING",
      payload: id
    })

  }

  return (
    <BookingContext.Provider
      value={{
        bookings: state.bookings,
        addBooking,
        removeBooking
      }}
    >
      {children}
    </BookingContext.Provider>
  )
}

export function useBooking() {

  return useContext(BookingContext)

}