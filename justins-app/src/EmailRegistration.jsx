import { useState } from 'react'

function EmailRegistration() {
  const [email, set_email] = useState("")
  const [errors, setErrors] = useState({})

  const handle_email = (event) => {
    event.preventDefault()
    alert(`Email has been set: ${email}`)
  }

  const validate = () => {
    const newErrors = {}
    if (email === "") {
        alert("Please enter your email.")
        newErrors.email = "No email input"
    }
  }

  const handle_email_change = (event) => {
    console.log(event.target.value)
    set_email(event.target.value)
  }

  return (
    <form onSubmit = {handle_email}>
      <div>
        <label>Enter Email: </label>
        <input type = "email" value = {email} onChange = {handle_email_change} />
        <button type = "submit">Set email</button>
      </div>
    </form>
  )
}

export default EmailRegistration