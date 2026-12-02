import { getPolicyMatch } from '../utils/getPolicyMatch'

const PoliticianCard = ({ candidateData, policyChoice }) => {
    const { percent, matchedPolicies } = getPolicyMatch(
        policyChoice, 
        candidateData.policyPriorities
    )

  return (
    <section>
        <img 
            src={candidateData.portraitImage} 
            alt={`${candidateData.role} ${candidateData.name} portrait.`}
        />
        <h3>{candidateData.name}</h3>
        
        <h4>Mini Bio:</h4>
        <p>{candidateData.miniBio}</p>
        
        <h4>Policies:</h4>
        <ul>
            {candidateData.policyPriorities.map((policy) => (
                <li key={policy}>{policy}</li>
            ))}
        </ul>
        
        <h4>Match Percent:</h4>
        <p>
            The {candidateData.role} holds a {percent}. {candidateData.name} and you have these policies in common: {matchedPolicies.join(", ")}</p>
        
        <p>{percent}</p>
    </section>
  )
}

export default PoliticianCard
