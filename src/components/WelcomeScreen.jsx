import { useNavigate } from 'react-router'

const WelcomeScreen = () => {
  const navigate = useNavigate()

  return (
    <main className='welcome-container'>
        <h1>PolicyTalks</h1>
        <h2>Welcome</h2>
        <button className='btn-config' type='button' onClick={() => navigate('/login')}>Login</button>
        <button className='btn-config' type='button' onClick={() => navigate('/register')}>New User</button>
    </main>
  )
}

export default WelcomeScreen
