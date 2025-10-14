import { useState } from 'react'

function Superpower() {
  const [power, set_power] = useState("")

  const handle_power = (event) => {
    event.preventDefault()
    alert(`Your power is: ${power}`)
  }

  const handle_power_change = (event) => {
    set_power(event.target.value)
  }

  return (
    <form onSubmit = {handle_power}>
      <div>
        <label>Enter Power: </label>
        <input type = "text" value = {power} onChange = {handle_power_change} />
        <button type = "submit">Set power</button>
      </div>
    </form>
  )
}

export default Superpower