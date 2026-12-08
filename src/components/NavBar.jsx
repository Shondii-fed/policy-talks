import { NavLink } from "react-router"

const NavBar = ({ handleLogout }) => {
  return (
    <nav className='nav-container'>
        <NavLink to="/dashboard" className='link'>Voter Dashboard</NavLink>
        <NavLink to="/policy-address-form" className='link'>Policy Address Form</NavLink>
        <NavLink to="/politician-list" className='link'>Politician List</NavLink>
        <NavLink to="/login" onClick={handleLogout} className='link'>Logout</NavLink>
    </nav>
  )
}

export default NavBar
