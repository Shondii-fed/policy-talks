import { getPolicyMatch } from "./getPolicyMatch";

export const getMatchedCandidates = (candidateData = [],  zipcode = '', policyChoice = []) => {
    const activePolicies = policyChoice.filter(Boolean)

    return candidateData
        .filter((candidate) => candidate.districts.includes(zipcode))
        .map((candidate) => {
            const { percent, matchedPolicies } = getPolicyMatch(
                activePolicies,
                candidate.policyPriorities
            )

            return { ...candidate, percent, matchedPolicies }
        })
        .filter(candidate => candidate.percent > 0)
        .sort((a, b) => b.percent - a.percent)
}