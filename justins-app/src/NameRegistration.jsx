import { useState } from 'react'

function NameRegistration() {
  const [name, set_name] = useState("")

  const handle_name = (event) => {
    event.preventDefault()
    alert(`Name has been set: ${name}`)
  }

  const handle_name_change = (event) => {
    set_name(event.target.value)
  }

  return (
    <form onSubmit = {handle_name}>
      <div>
        <label>Enter Name: </label>
        <input type = "text" value = {name} onChange = {handle_name_change} />
        <button type = "submit">Set name</button>
      </div>
    </form>
  )
}

export default NameRegistration