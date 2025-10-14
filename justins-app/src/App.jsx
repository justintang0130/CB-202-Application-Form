import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import EmailRegistration from './EmailRegistration'
import NameRegistration from './NameRegistration'
import Superpower from './Superpower'
import Training from './Training'
import Weapon from './Weapon'

function App() {
  return (
    <div>
      <NameRegistration />
      <EmailRegistration />
      <Superpower />
      <Training />
      <Weapon />
    </div>
  )
}

export default App
