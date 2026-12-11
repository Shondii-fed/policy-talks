import { Link } from 'react-router'
import styles from './About.module.css'

const About = () => {
  return (
    <section className={styles.aboutContainer}>
        <h2>About PolicyTALKS</h2>
        <p className={styles.lead}>
            Modern politics often feels like a team sport, locking voters into partisan corners even when broad majorities agree on practical solutions to our most pressing issues.

            PolicyTALKS shifts the focus back to substance. By stripping away party labels and matching your top policy priorities directly to the candidates running in your district, it helps you vote for the policies and change you want to see.        
        </p>

        <div className={styles.cardGrid}>
            <div className={styles.infoCard}>
                <h3>1. Localize Your Ballot</h3>
                <p>
                    Enter your <strong>zipcode</strong> to immediately identify your electoral district and assigned polling station.
                </p>
            </div>

            <div className={styles.infoCard}>
                <h3>2. Prioritize What Matters</h3>
                <p>
                    Select up to five core issues from healthcare and housing to education and infrastructure without partisan noise.
                </p>
            </div>

            <div className={styles.infoCard}>
                <h3>3. Compare Side by Side</h3>
                <p>
                    Review challengers and incumbents ranked by policy alignment, then open candidate cards for a deeper breakdown.
                </p>
            </div>
        </div>

        <p className={styles.disclaimer}>
            <strong>Note:</strong> PolicyTALKS is an independent civic-tech project built to make candidate research accessible and transparent. Current district lookups and candidate profiles use sample datasets for demonstration purposes.
        </p>

        <Link to='/policy-address-form'>
            <button type='button'>Find Your Matches</button>
        </Link>
    </section>
  ) 
}

export default About
