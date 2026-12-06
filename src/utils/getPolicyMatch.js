export const getPolicyMatch = (selectedPolicies, candidatePolicies) => {
    const matchedPolicies = selectedPolicies.filter((policy) =>
        candidatePolicies.includes(policy)
    )

    const percent = 
    selectedPolicies.length > 0
        ? Math.round((matchedPolicies.length / selectedPolicies.length) * 100)
        : 0
    
        return { percent, matchedPolicies }
}