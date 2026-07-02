import './StudyDestinationPage.css'
import DestinationHero from '../../components/DestinationHero'
import CountryGuide from '../../components/CountryGuide'

const StudySingapore = () => {
  return (
    <div>
      <DestinationHero
        name="Singapore"
        image="/images/home/hom13.png"
        tagline="World-class universities in Asia's education capital"
      />
      <div className="page-content">
      <div className="container">
        <div className="page-body">
          <h2>Why Study in Singapore?</h2>
          <p>
            Singapore is a global hub for education, business, and innovation. It offers world-class universities, excellent infrastructure, and a strategic location in Asia.
          </p>

          <h3>Key Benefits</h3>
          <ul>
            <li>World-class universities</li>
            <li>Strategic location in Asia</li>
            <li>Excellent infrastructure</li>
            <li>Multicultural environment</li>
            <li>Strong economy</li>
            <li>Safe and clean city</li>
          </ul>

          <h3>Popular Programs</h3>
          <ul>
            <li>Business Administration</li>
            <li>Engineering</li>
            <li>Information Technology</li>
            <li>Finance and Banking</li>
            <li>Hospitality Management</li>
            <li>Biomedical Sciences</li>
          </ul>

          <h3>Requirements</h3>
          <ul>
            <li>IELTS/TOEFL scores</li>
            <li>Academic qualifications</li>
            <li>Financial proof</li>
            <li>Medical examination</li>
          </ul>
        </div>
      </div>
      </div>
      <CountryGuide countryKey="singapore" countryName="Singapore" />
    </div>
  )
}

export default StudySingapore
