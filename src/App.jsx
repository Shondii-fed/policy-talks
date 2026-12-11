import './App.css'
import candidateData from './data/candidateData.json'
import { useState } from 'react'
import { Routes, Route, useLocation } from 'react-router'
import Header from './components/Header'
import NavBar from './components/NavBar'
import WelcomeScreen from './components/WelcomeScreen'
import LoginScreen from './components/LoginScreen'
import PolicyAddressForm from './components/PolicyAddressForm'
import VoterDashboard from './components/VoterDashboard'
import PoliticianCard from './components/PoliticianCard'
import PoliticianList from './components/PoliticianList'
import About from './components/About'
import Footer from './components/Footer'

function App() {
  const [policyChoice, setPolicyChoice] = useState(['', '', '', '', ''])
  const [zipcode, setZipcode] = useState('')
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [validationErrors, setValidationErrors] = useState([])
  
  const handleLogout = () => {
    setPolicyChoice(['', '', '', '', ''])
    setZipcode('')
    setUsername('')
    setPassword('')
    setConfirmPassword('')
  }

  const location = useLocation()
  const showHeaderAndNav = location.pathname !== '/'

  return (
    
    <>
      {showHeaderAndNav && (
        <div className='sticky-top'>
          <Header />
          <NavBar handleLogout={handleLogout}/>
        </div>
      )}
      <main className='main-content'>
        <Routes>
          <Route path="/" element={<WelcomeScreen />} />
          <Route path="/login" element={
            <LoginScreen 
              isNewUser={false} 
              username={username}
              setUsername={setUsername}
              password={password}
              setPassword={setPassword}
              confirmPassword={confirmPassword}
              setConfirmPassword={setConfirmPassword}
              validationErrors={validationErrors}
              setValidationErrors={setValidationErrors}               
            />} 
          />
          <Route path="/register" element={
            <LoginScreen 
              isNewUser={true}
              username={username}
              setUsername={setUsername}
              password={password}
              setPassword={setPassword}
              confirmPassword={confirmPassword}
              setConfirmPassword={setConfirmPassword}
              validationErrors={validationErrors}
              setValidationErrors={setValidationErrors}            
            />} 
          />
          <Route path="/policy-address-form" element={
            <PolicyAddressForm
              policyChoice={policyChoice}
              setPolicyChoice={setPolicyChoice}
              zipcode={zipcode}
              setZipcode={setZipcode}
              candidateData={candidateData}
              username={username}
              validationErrors={validationErrors}
              setValidationErrors={setValidationErrors}
            />} 
          />
          <Route path="/dashboard" element={<VoterDashboard 
            policyChoice={policyChoice}
            zipcode={zipcode}
            candidateData={candidateData}
          />} />
          <Route path="/politician-list" element={<PoliticianList 
            policyChoice={policyChoice}
            zipcode={zipcode}
            candidateData={candidateData}/>} 
          />
          <Route path="/politician-card/:id" element={<PoliticianCard 
            policyChoice={policyChoice}
            candidateData={candidateData}/>} 
          />
          <Route path='/about' element={<About />} />
        </Routes>  
      </main>
      <Footer />
    </>
  )
}

export default App
