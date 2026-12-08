import policyTextLogo from '../assets/Policy Text Logo.png'

const Header = () => {
  return (
    <header className='header-container'>
        <img className='text-logo' src={policyTextLogo} alt="Policy Talks Text Logo" width='400px'/>
    </header>
  )
}

export default Header
