/* Compares the selectedPolicies chosen by user versus the candidates policy. Creates the percent based off the matched policies length divided by selected policies. */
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