import { useEffect, useState } from "react"

export default function useFetch(url) {

  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  useEffect(() => {

    setLoading(true)
    setError("")

    fetch(url)

      .then((response) => {

        if (!response.ok) {
          throw new Error(
            `HTTP Error: ${response.status}`
          )
        }
        return response.json()
      })

      .then((result) => {
        console.log(
          "API DATA:",
          result
        )

        setData(result)
        setLoading(false)

      })

      .catch((err) => {
        console.error(
          "API ERROR:",
          err
        )

        setError(err.message)
        setLoading(false)

      })

  }, [url])

  return {
    data,
    loading,
    error
  }
}