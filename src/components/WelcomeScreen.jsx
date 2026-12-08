import { useNavigate } from 'react-router'
import mainPolicyLogo from '../assets/Policy Main Logo.png'
import styles from './WelcomeScreen.module.css'

const WelcomeScreen = () => {
  const navigate = useNavigate()

  return (
    <main className={styles.welcomeContainer}>
        <img className={styles.policyLogo} src={mainPolicyLogo} alt='Policy Talks Logo' width='400px' />
        <h1>Welcome</h1>
        <div className={styles.btnGroup}>
          <button className={styles.btnConfig} type='button' onClick={() => navigate('/login')}>Login</button>
          <button className={styles.btnConfig} type='button' onClick={() => navigate('/register')}>New User</button>
        </div>
    </main>
  )
}

export default WelcomeScreen
