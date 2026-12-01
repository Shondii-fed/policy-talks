import { useState } from 'react'

const LoginScreen = () => {
    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')

  return (
    <div className='login-container'>
        <h2>Login</h2>
        <form>
            <label htmlFor='username'>
                Username:
                <input
                    id='username'
                    text='text'
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                />
            </label>
            <br />
            <label htmlFor='password'>
                Password:
                <input
                    id='password'
                    type='password'
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />
            </label>
            <br />
            <nav><p>New User?</p></nav>
        </form>
    </div>
  )
}

export default LoginScreen
