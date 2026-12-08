import { useNavigate } from 'react-router'
import mainPolicyLogo from '../assets/Policy Main Logo.png'

const WelcomeScreen = () => {
  const navigate = useNavigate()

  return (
    <main className='welcome-container'>
        <img className='policy-logo' src={mainPolicyLogo} alt='Policy Talks Logo' width='400px' />
        <h1>Welcome</h1>
        <button className='btn-config' type='button' onClick={() => navigate('/login')}>Login</button>
        <button className='btn-config' type='button' onClick={() => navigate('/register')}>New User</button>
    </main>
  )
}

export default WelcomeScreen
