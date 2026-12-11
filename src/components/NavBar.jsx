import { NavLink } from "react-router"

const NavBar = ({ handleLogout }) => {
  return (
    <nav>
        <NavLink to='/about' className='link'>About</NavLink>
        <NavLink to="/dashboard" className='link'>Dashboard</NavLink>
        <NavLink to="/policy-address-form" className='link'>Policy Form</NavLink>
        <NavLink to="/politician-list" className='link'>Politician List</NavLink>
        <NavLink to="/login" onClick={handleLogout} className='link'>Logout</NavLink>
    </nav>
  )
}

export default NavBar
