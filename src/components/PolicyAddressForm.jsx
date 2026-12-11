import { getUniquePolicies } from "../utils/getUniquePolicies"
import { useNavigate } from 'react-router'
import styles from './PolicyAddressForm.module.css'
import { ZIP_LOOKUP } from "../data/districtLookup"
import Modal from "./reusable components/Modal"

const PolicyAddressForm = ({ 
    policyChoice, setPolicyChoice, zipcode, setZipcode, candidateData, username, validationErrors, setValidationErrors }) => {
    
    const uniquePolicies = getUniquePolicies(candidateData)
    const navigate = useNavigate()

    const handlePolicyChange = (i, value) => {
        setPolicyChoice((prev) => 
            prev.map((item, index) => (index === i ? value : item))
        )
    }

    const handleSubmit = (e) => {
        e.preventDefault()

        const errors = []
        const trimmedZip = zipcode.trim()
        const selectedPolicies = policyChoice.filter(Boolean)

        /* Regex for must have 5 digits */
        if (!/^\d{5}$/.test(trimmedZip)) {
            errors.push('Enter a valid 5-digit code.')
        } else if (!ZIP_LOOKUP[trimmedZip]) {
            errors.push(`Zipcode: ${trimmedZip} is not our current district lookup.`)
        }

        if (selectedPolicies.length === 0) {
            errors.push('Please select at least one policy priority.')
        }

        if (errors.length > 0) {
            setValidationErrors(errors)
            return
        }

        navigate('/dashboard')
    }

    const handleReset = () => {
        setPolicyChoice(['', '', '', '', ''])
        setZipcode('')
    }

    return (
        <> 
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
            <Modal
                isOpen={validationErrors.length > 0}
                onClose={() => setValidationErrors([])}
                title='Please Check Your Form Details'
            >
                <p>Fix the following before viewing your matches:</p>
                <ul>
                    {validationErrors.map((err, index) => (
                        <li key={index}>{err}</li>
                    ))}
                </ul>
            </Modal>
        </>
    )
}



export default PolicyAddressForm
