import { getPolicyMatch } from '../utils/getPolicyMatch'
import { Link, useParams } from 'react-router'
import styles from './PoliticianCard.module.css'

const PoliticianCard = ({ candidateData, policyChoice }) => {
    const { id } = useParams()
    const candidate = candidateData.find((candidate) => candidate.id === id)

    if (!candidate) {
        return (
            <section>
                <p>Candidate not found.</p>
                <Link to='/politician-list'>Back to Politician List</Link>
            </section>
        )
    }
    
    const activePolicies = policyChoice.filter(Boolean)
    const { percent, matchedPolicies } = getPolicyMatch(
        activePolicies, 
        candidate.policyPriorities
    )

  return (
    <section className={styles.politicianCardContainer}>
        <img 
            className={styles.politicianCardImage}
            src={`${import.meta.env.BASE_URL}${candidate.portraitImage}`} 
            alt={`${candidate.role} ${candidate.name} portrait.`}
        />
        <h3>{candidate.name}</h3>
        
        <h4>Mini Bio:</h4>
        <p>{candidate.miniBio}</p>
        
        <h4>Policies:</h4>
        <ul className={styles.politicianCardPolicyList}>
            {candidate.policyPriorities.map((policy) => (
                <li key={policy}>{policy}</li>
            ))}
        </ul>
        
        <h4>Match Percent:</h4>
        <p>
            The {candidate.role} holds a {percent}% match. {candidate.name} and you have these policies in common: {' '}
            {matchedPolicies.length > 0 ? matchedPolicies.join(', ') : 'None'}
        </p>
        
        <p className={styles.politicianCardPercent}>{percent}%</p>
    </section>
  )
}

export default PoliticianCard
