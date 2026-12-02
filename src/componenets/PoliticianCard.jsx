import candidateData from '../data/candidateData.json'

const PoliticianCard = () => {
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
            The {candidateData.role} holds a {/*matchPercent*/}. {candidateData.name} and you have these policies in common:</p>
        
        <p>{/*matchPercent*/}</p>
    </section>
  )
}

export default PoliticianCard
