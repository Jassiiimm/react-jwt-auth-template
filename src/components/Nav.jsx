// src/components/Nav.jsx
import { Link } from "react-router"
const Nav = () => {
  return (
    <nav>
      <ul>
        <li><Link to='/sign-up'>Sign Up</Link></li>
      </ul>
    </nav>
  )
}

export default Nav