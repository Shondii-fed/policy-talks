import { getMatchedCandidates } from '../utils/getMatchedCandidates'
import styles from './PoliticianList.module.css'
import PoliticianSummaryCard from './reusable components/PoliticianSummaryCard'


const PoliticianList = ({ policyChoice = [], zipcode = '', candidateData = [] }) => {
  const chosenCandidates = getMatchedCandidates(candidateData, zipcode, policyChoice)
  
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
              <PoliticianSummaryCard
                key={candidate.id}
                candidate={candidate}
                showProfileLink={true} 
              />
            ))}  
        </div>    
      )}
      
      <p><strong>End of candidate results.</strong></p>
    </section>
  )
}

export default PoliticianList
