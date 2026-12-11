import { getPolicyMatch } from "./getPolicyMatch";

/* Filters candidates by zipcode and then maps their policies and policies that match to user policyChoice. Finally filters and sort based off policy match score. */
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