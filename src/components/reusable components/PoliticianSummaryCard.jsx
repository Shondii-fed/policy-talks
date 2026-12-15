import { Link } from 'react-router'
import styles from './PoliticianSummaryCard.module.css'

const PoliticianSummaryCard = ({ candidate, showProfileLink = false }) => {
  return (
    <div className={styles.cardContainer}>
        <img
            className={styles.portraitImage}
            src={`${import.meta.env.BASE_URL}${candidate.portraitImage}`}
            alt={`Portrait of ${candidate.name}`}
        />
        <h3>
            <Link className={styles.nameLink} to={`/politician-card/${candidate.id}`}>
                {candidate.name}
            </Link>
        </h3>
        <p>{candidate.matchedPolicies[0]}</p>
        <p className={styles.matchPercent}>{candidate.percent}%</p>

        {showProfileLink && (
            <Link className='link' to={`/politician-card/${candidate.id}`}>
                View Candidate Profile
            </Link>
        )}
    </div>
  )
}

export default PoliticianSummaryCard
