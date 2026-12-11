import { ZIP_LOOKUP } from "../data/districtLookup"
import { Link } from "react-router"
import PoliticianSummaryCard from "./reusable components/PoliticianSummaryCard"
import styles from './VoterDashboard.module.css'
import { getMatchedCandidates } from "../utils/getMatchedCandidates"

const VoterDashboard = ({ policyChoice = [], zipcode = '', candidateData = [] }) => {
    const voterDistrict = ZIP_LOOKUP[zipcode]?.district || "District not found."
    const voterPollingStation = ZIP_LOOKUP[zipcode]?.pollingStation || 
        "Enter a valid ZIP code to view your polling station."
    
    const chosenCandidates = getMatchedCandidates(candidateData, zipcode, policyChoice)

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
                    <PoliticianSummaryCard key={candidate.id} candidate={candidate} />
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
