import { useState } from 'react'

function Training() {
  const [time, set_time] = useState("")

  const handle_time = (event) => {
    event.preventDefault()
    alert(`You have been training for: ${time}`)
  }

  const handle_time_change = (event) => {
    set_time(event.target.value)
  }

  return (
    <form onSubmit = {handle_time}>
      <div>
        <label>Enter Your Experience: </label>
        <input type = "text" value = {time} onChange = {handle_time_change} />
        <button type = "submit">Set time</button>
      </div>
    </form>
  )
}

export default Training