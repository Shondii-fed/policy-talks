/* Flattens the array of policies removes any duplicates. */
export const getUniquePolicies = (candidates) => {
    const allPolicies = candidates.flatMap((candidates) => candidates.policyPriorities)

    const uniquePolicies = [...new Set(allPolicies)].sort()

    return uniquePolicies
}