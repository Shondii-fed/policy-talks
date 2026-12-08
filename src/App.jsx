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
import Footer from './components/Footer'

function App() {
  const [policyChoice, setPolicyChoice] = useState(['', '', '', '', ''])
  const [zipcode, setZipcode] = useState('')

  const handleLogout = () => {
    setPolicyChoice(['', '', '', '', ''])
    setZipcode('')
  }

  const location = useLocation()
  const showHeaderAndNav = location.pathname !== '/'

  return (
    <>
      {showHeaderAndNav && (
        <>
          <Header />
          <NavBar handleLogout={handleLogout}/>
        </>
      )}
      <Routes>
        <Route path="/" element={<WelcomeScreen />} />
        <Route path="/login" element={<LoginScreen isNewUser={false} />} />
        <Route path="/register" element={<LoginScreen isNewUser={true} />} />
        <Route path="/policy-address-form" element={<PolicyAddressForm 
          policyChoice={policyChoice}
          setPolicyChoice={setPolicyChoice}
          zipcode={zipcode}
          setZipcode={setZipcode}
          candidateData={candidateData}/>} 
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
      </Routes>
      
      <Footer />
    </>
  )
}

export default App
