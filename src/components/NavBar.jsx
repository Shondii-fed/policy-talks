import { NavLink } from "react-router"

const NavBar = ({ handleLogout }) => {
  return (
    <nav className='nav-container'>
        <NavLink to="/dashboard">Voter Dashboard</NavLink>
        <NavLink to="/policy-address-form">Policy Address Form</NavLink>
        <NavLink to="/politician-list">Politician List</NavLink>
        <NavLink to="/login" onClick={handleLogout}>Logout</NavLink>
    </nav>
  )
}

export default NavBar
