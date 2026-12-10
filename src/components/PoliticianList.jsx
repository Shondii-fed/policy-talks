import { Link } from 'react-router'
import { getPolicyMatch } from '../utils/getPolicyMatch'
import styles from './PoliticianList.module.css'


const PoliticianList = ({ policyChoice = [], zipcode = '', candidateData = [] }) => {
  const activePolicies = policyChoice.filter(Boolean)

  const chosenCandidates = candidateData
    .filter((candidate) => candidate.districts.includes(zipcode))
    .map((candidate) => {
      const { percent, matchedPolicies } = getPolicyMatch(
        activePolicies, candidate.policyPriorities)
      
      return { ...candidate, percent, matchedPolicies }
    })
    .filter((candidate) => candidate.percent > 0)
    .sort((a, b) => b.percent - a.percent)

  return (
    <section>
      
      <p>
        <strong>
          Here are the candidates that best align with your chosen policies:
        </strong>
      </p>
      
      {chosenCandidates.length === 0 ? (
        <p>
          No matching candidates found for Zipcode {zipcode || "entered"}. Try adjusting your Zipcode or policy selections.
        </p>  
      ) : (
        <div className={styles.politicianListGrid}>
          {chosenCandidates.map((candidate) => (
              <div className={styles.politicianContainer} key={candidate.id}>
                <img 
                  className={styles.politicianListImage} 
                  src={candidate.portraitImage} 
                  alt={`Portrait of ${candidate.name}.`} 
                />
                <h3 > 
                  <Link 
                    className={styles.linkPoliticianName} 
                    to={`/politician-card/${candidate.id}`}
                  >
                    {candidate.name}
                  </Link>
                </h3>
                <p>{candidate.matchedPolicies[0]}</p>
                <p className={styles.politicianListPercent}>{candidate.percent}%</p>
                <Link className='link' to={`/politician-card/${candidate.id}`}>
                  View Candidate Profile
                </Link>
              </div>
            ))}  
        </div>    
      )}
      
      <p><strong>End of candidate results.</strong></p>
    </section>
  )
}

export default PoliticianList
