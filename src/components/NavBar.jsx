import { NavLink } from "react-router"

const NavBar = () => {
  return (
    <nav className='nav-container'>
        <NavLink to="/dashboard">Voter Dashboard</NavLink>
        <NavLink to="/policy-address-form">Policy Address Form</NavLink>
        <NavLink to="/politician-list">Politician List</NavLink>
    </nav>
  )
}

export default NavBar
