import { Link, useNavigate } from 'react-router'
import styles from './LoginScreen.module.css'
import Modal from './reusable components/Modal'


const LoginScreen = ({ 
    isNewUser = false, 
    username, 
    setUsername, 
    password, 
    setPassword, 
    confirmPassword, 
    setConfirmPassword,
    validationErrors,
    setValidationErrors
}) => {
    const navigate = useNavigate()

    const handleSubmit = (e) => {
        e.preventDefault()

        const errors = []
        /* Regex password validation to a-z A-Z 0-9 and @$!%?& special characters */
        const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z\d\s])\S{8,64}$/

        if (!passwordRegex.test(password)) {
            errors.push('Password must be at least 8 characters and include an uppercase letter, lowercase letter, number, and special character (@$!%*?&).')
        } else if (isNewUser && password !== confirmPassword) {
            errors.push('Passwords do not match')
        }

        if (errors.length > 0) {
            setValidationErrors(errors)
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
                type='text'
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
        <Modal
            isOpen={validationErrors.length > 0}
            onClose={() => setValidationErrors([])}
            title='Please Check Your Login Details'
        >
            <p>Fix the following to {isNewUser ? 'create an account' : 'login:'}</p>
            <ul>
                {validationErrors.map((err, index) => (
                    <li key={index}>{err}</li>
                ))}
            </ul>
        </Modal>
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
