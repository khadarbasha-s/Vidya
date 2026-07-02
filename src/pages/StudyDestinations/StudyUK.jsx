import './StudyDestinationPage.css'
import DestinationHero from '../../components/DestinationHero'
import CountryGuide from '../../components/CountryGuide'

const StudyUK = () => {
  return (
    <div>
      <DestinationHero
        name="UK"
        image="/images/home/home7.png"
        tagline="Experience rich academic heritage at prestigious British universities"
      />
      <div className="page-content">
      <div className="container">
        <div className="page-body">
          <h2>Why Study in UK?</h2>
          <p>
            The United Kingdom is renowned for its prestigious universities, rich history, and high-quality education system. UK degrees are recognized worldwide and offer excellent career opportunities.
          </p>

          <h3>Key Benefits</h3>
          <ul>
            <li>World-renowned universities (Oxford, Cambridge, etc.)</li>
            <li>Shorter degree programs (3 years for Bachelor's, 1 year for Master's)</li>
            <li>Strong research opportunities</li>
            <li>Rich cultural heritage</li>
            <li>Post-study work opportunities</li>
            <li>English-speaking environment</li>
          </ul>

          <h3>Popular Programs</h3>
          <ul>
            <li>Business and Management</li>
            <li>Engineering</li>
            <li>Law</li>
            <li>Medicine</li>
            <li>Arts and Design</li>
            <li>Computer Science</li>
          </ul>

          <h3>Requirements</h3>
          <ul>
            <li>IELTS/TOEFL scores</li>
            <li>Academic qualifications</li>
            <li>Personal Statement</li>
            <li>References</li>
            <li>Financial proof</li>
          </ul>
        </div>
      </div>
      </div>
      <CountryGuide countryKey="uk" countryName="UK" />
    </div>
  )
}

export default StudyUK
