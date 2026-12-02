import { NavLink } from "react-router"

const NavBar = () => {
  return (
    <nav className='nav-container'>
        <NavLink to="/">Home</NavLink>
        <NavLink to="/policy">Policy Choices</NavLink>
        <NavLink to="/politician-list">Politician List</NavLink>
    </nav>
  )
}

export default NavBar
