import { useState } from 'react'

function Weapon() {
  const [weapon, set_weapon] = useState("")

  const handle_weapon = (event) => {
    event.preventDefault()
    alert(`Weapon has been set: ${weapon}`)
  }

  const handle_weapon_change = (event) => {
    set_weapon(event.target.value)
  }

  return (
    <form onSubmit = {handle_weapon}>
      <div>
        <label>Enter Weapon: </label>
        <input type = "weapon" value = {weapon} onChange = {handle_weapon_change} />
        <button type = "submit">Set weapon</button>
      </div>
    </form>
  )
}

export default Weapon