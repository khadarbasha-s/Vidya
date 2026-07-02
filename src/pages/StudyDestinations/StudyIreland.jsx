import './StudyDestinationPage.css'
import DestinationHero from '../../components/DestinationHero'
import CountryGuide from '../../components/CountryGuide'

const StudyIreland = () => {
  return (
    <div>
      <DestinationHero
        name="Ireland"
        image="/images/home/home11.png"
        tagline="Friendly atmosphere and strong educational institutions"
      />
      <div className="page-content">
      <div className="container">
        <div className="page-body">
          <h2>Why Study in Ireland?</h2>
          <p>
            Ireland is known for its excellent education system, rich culture, and friendly people. It offers high-quality programs and excellent career opportunities, especially in technology and business sectors.
          </p>

          <h3>Key Benefits</h3>
          <ul>
            <li>High-quality education</li>
            <li>English-speaking country</li>
            <li>Strong technology sector</li>
            <li>Post-study work opportunities</li>
            <li>Rich cultural heritage</li>
            <li>Safe and welcoming environment</li>
          </ul>

          <h3>Popular Programs</h3>
          <ul>
            <li>Information Technology</li>
            <li>Business and Finance</li>
            <li>Pharmaceutical Sciences</li>
            <li>Engineering</li>
            <li>Arts and Humanities</li>
            <li>Medicine</li>
          </ul>

          <h3>Requirements</h3>
          <ul>
            <li>IELTS/TOEFL scores</li>
            <li>Academic qualifications</li>
            <li>Financial proof</li>
            <li>Health insurance</li>
          </ul>
        </div>
      </div>
      </div>
      <CountryGuide countryKey="ireland" countryName="Ireland" />
    </div>
  )
}

export default StudyIreland
