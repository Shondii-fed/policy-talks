import { getUniquePolicies } from "../utils/policyHelper"
import candidateData from "../data/candidateData.json"
import { useState } from "react"

const PolicyAddressForm = () => {
    const uniquePolicies = getUniquePolicies(candidateData)
    const [policyChoice, setPolicyChoice] = useState(['', '', '', '', ''])
    const [zipcode, setZipcode] = useState('')

    const handlePolicyChange = (i, value) => {
        setPolicyChoice((prev) => 
            prev.map((item, index) => (index === i ? value : item))
        )
    }
    
    return (
    <form>
        <p>Welcome back, User!</p>
        <br />
        <p>What are your top 5 policies that you want addressed?</p>
        <br />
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
        <br />
        <label htmlFor='voter-zip'>
            Enter Zipcode:
        </label>
        <input
            id='voter-zip'
            type='text'
            inputMode='numeric'
            maxLength={5}
            value={zipcode}
            onChange={(e) => setZipcode(e.target.value.replace(/\D/g, ''))}
            placeholder='23601'
            required
        />
    </form>
  )
}

export default PolicyAddressForm
