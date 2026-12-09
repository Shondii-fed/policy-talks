import { getPolicyMatch } from "../utils/getPolicyMatch"
import { ZIP_LOOKUP } from "../data/districtLookup"
import { Link } from "react-router"
import styles from './VoterDashboard.module.css'

const VoterDashboard = ({ policyChoice = [], zipcode = '', candidateData = [] }) => {
    const activePolicies = policyChoice.filter(Boolean)
    const voterDistrict = ZIP_LOOKUP[zipcode]?.district || "District not found."
    const voterPollingStation = ZIP_LOOKUP[zipcode]?.pollingStation || 
        "Enter a valid ZIP code to view your polling station."
    
    const chosenCandidates = candidateData
      .filter((candidate) => candidate.districts.includes(zipcode))
      .map((candidate) => {
        const { percent, matchedPolicies } = getPolicyMatch(
          activePolicies, candidate.policyPriorities)
        
        return { ...candidate, percent, matchedPolicies }
      })
      .filter((candidate) => candidate.percent > 0)
      .sort((a, b) => b.percent - a.percent)
    
    const challengers = chosenCandidates.filter((candidate) => 
        candidate.role.toLowerCase() === "challenger")
    const incumbents = chosenCandidates.filter((candidate) => 
        candidate.role.toLowerCase() === "incumbent")
    
    const chosenCandidatesList = (list, limit) => {
        if (list.length === 0) {
            return <p>No matching candidates found.</p>
        }
            
        return (
            <div className={styles.dashboardGrid}>
                {list.slice(0, limit).map((candidate) => (
                    <div className={styles.dashboardPoliticianContainer} key={candidate.id}>
                        <img
                            className={styles.dashboardPoliticianImage} 
                            src={candidate.portraitImage} 
                            alt={`Portrait of ${candidate.name}.`} />
                        <h3>
                            <Link
                                className={styles.dashboardPoliticianNameLink} 
                                to={`/politician-card/${candidate.id}`}
                            >
                                {candidate.name}
                            </Link>
                        </h3>
                        <p>{candidate.matchedPolicies[0]}</p>
                        <p className={styles.dashboardPoliticianPercent}>{candidate.percent}%</p>
                    </div>
                ))}
            </div>
        )
    }
    
    return (
    <section className='voter-dashboard-container'>
        <p>
            <strong>Here is your Electoral District:</strong>
        </p>
        <p>{voterDistrict}</p>
        
        <p>
            <strong>Here is your Polling Station:</strong>
        </p>
        <p>{voterPollingStation}</p>

        <p>
            <strong>
                Here {challengers.length === 1 ? "is the candidate" : "are the candidates"} that best align with your chosen policies:
            </strong>
        </p>

        {chosenCandidatesList(challengers, 3)}
        {challengers.length > 3 && (
            <Link className={`${styles.dashboardLink} link`} to='/politician-list'>
                ...more
            </Link>
        )}

        <p>
            <strong>
                Here {incumbents.length === 1 ? "is the incumbent" : "are the incumbents"} that best align with your chosen policies:
            </strong>
        </p>
        {chosenCandidatesList(incumbents, 3)}
        {incumbents.length > 3 && (
            <Link className={`${styles.dashboardLink} link`} to='/politician-list'>
                ...more
            </Link>
        )} 
        
    </section>
  )
}

export default VoterDashboard
