import { useState } from 'react'
import { Link, useNavigate } from 'react-router'
import styles from './LoginScreen.module.css'

const LoginScreen = ({ isNewUser = false }) => {
    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')
    const [confirmPassword, setConfirmPassword] = useState('')
    const navigate = useNavigate()

    const handleSubmit = (e) => {
        e.preventDefault()

        if (isNewUser && password !== confirmPassword) {
            alert('Passwords do not match')
            return
        }
        navigate(isNewUser ? '/policy-address-form' : '/dashboard')
    }

  return (
    <main className={styles.loginContainer}>
        <h2>{isNewUser ? 'Create Account' : 'Welcome Back'}</h2>
        <form onSubmit={handleSubmit}>
            <label htmlFor='username'>
                {isNewUser ? 'New Username' : 'Username'}
            </label>
            <input
                id='username'
                text='text'
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
            />
            <br />
            <label htmlFor='password'>
                {isNewUser ? 'New Password' : 'Password'}
            </label>
            <input
                id='password'
                type='password'
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
            />
            <br />
            {isNewUser && (
            <>
                <label htmlFor='confirm-password'>
                    Confirm New Password
                </label>
                <input
                    id='confirm-password'
                    type='password'
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    required
                />                
            </>
            )}
            <div className={styles.loginBtnContainer}>
                <button type='submit'>
                    {isNewUser ? 'Create Account' : 'Login'}
                </button>
            </div>
        </form>

        <p>
            {isNewUser ? (
                <>Already have an account? <Link to='/login' className='link'>Login</Link></>
            ) : (
                <>First time here? <Link to='/register' className='link'>Create an account</Link></>
            )}
        </p>
    </main>
  )
}

export default LoginScreen
