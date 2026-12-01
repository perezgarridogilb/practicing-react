import { useState } from 'react'
// import heroImg from './assets/hero.png'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
import { Button, Col } from 'react-bootstrap'
import NavbarMenu from '../components/NavbarMenu.jsx'
import Introduction from '../components/introduction/introduction.jsx'
import Services from '../components/Services/Services.jsx'
import { DynamicForm } from '../components/index.js'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
<NavbarMenu/>
<Introduction/>
<Services/>
<DynamicForm/>
    </>
  )
}

export default App
