import { getUniquePolicies } from "../utils/getUniquePolicies"
import { useNavigate } from 'react-router'
import styles from './PolicyAddressForm.module.css'

const PolicyAddressForm = ({ 
    policyChoice, setPolicyChoice, zipcode, setZipcode, candidateData, username }) => {
    
    const uniquePolicies = getUniquePolicies(candidateData)
    const navigate = useNavigate()

    const handlePolicyChange = (i, value) => {
        setPolicyChoice((prev) => 
            prev.map((item, index) => (index === i ? value : item))
        )
    }

    const handleSubmit = (e) => {
        e.preventDefault()

        if (!policyChoice.some(Boolean)) {
            alert('Please select at least one policy priority.')
            return
        }

        if (zipcode.length !== 5) {
            alert('Please enter a valid 5-digit zipcode.')
            return
        }

        navigate('/dashboard')
    }

    const handleReset = () => {
        setPolicyChoice(['', '', '', '', ''])
        setZipcode('')
    }

    return (
    <form className={styles.policyFormContainer} onSubmit={handleSubmit} onReset={handleReset}>
        <h3>Welcome back, {username?.trim() || 'User'}!</h3>
        <p className={styles.policyFormQuestion}>What are your top 5 policies that you want addressed?</p>
        {policyChoice.map((selectedPolicy, i) => (
            <div key={i}>
                <label htmlFor={`policy-${i}`}>Policy {i + 1}</label>
                <select
                    id={`policy-${i}`}
                    value={selectedPolicy}
                    onChange={(e) => handlePolicyChange(i, e.target.value)}
                >
                    <option value=''>Select a policy...</option>
                    {uniquePolicies.map((policy) => (
                        <option
                            key={policy}
                            value={policy}
                            disabled={policyChoice.includes(policy) && selectedPolicy !== policy}
                        >
                            {policy}
                        </option>
                    ))}
                </select>
            </div>
        ))}
        <label htmlFor='voter-zip'>
            Enter Zipcode:
        </label>
        <input
            className={styles.policyFormZipcode}
            id='voter-zip'
            type='text'
            inputMode='numeric'
            maxLength={5}
            value={zipcode}
            onChange={(e) => setZipcode(e.target.value.replace(/\D/g, ''))}
            placeholder='23601'
            required
        />
        <div className={styles.policyFormBtnContainer}>
            <button type='submit'>Find My Politicians</button>
            <button type='reset'>Reset</button>
        </div>
    </form>
  )
}

export default PolicyAddressForm
