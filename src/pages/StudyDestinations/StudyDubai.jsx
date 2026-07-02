import './StudyDestinationPage.css'
import DestinationHero from '../../components/DestinationHero'
import CountryGuide from '../../components/CountryGuide'

const StudyDubai = () => {
  return (
    <div>
      <DestinationHero
        name="Dubai"
        image="/images/home/home12.png"
        tagline="Modern education hub with global career opportunities"
      />
      <div className="page-content">
      <div className="container">
        <div className="page-body">
          <h2>Why Study in Dubai?</h2>
          <p>
            Dubai offers a unique blend of modern education, cultural diversity, and excellent career opportunities. It's a global business hub with world-class universities and a vibrant lifestyle.
          </p>

          <h3>Key Benefits</h3>
          <ul>
            <li>Modern education system</li>
            <li>Global business hub</li>
            <li>Multicultural environment</li>
            <li>Excellent career opportunities</li>
            <li>Tax-free income</li>
            <li>World-class infrastructure</li>
          </ul>

          <h3>Popular Programs</h3>
          <ul>
            <li>Business Administration</li>
            <li>Engineering</li>
            <li>Hospitality and Tourism</li>
            <li>Finance and Banking</li>
            <li>Information Technology</li>
            <li>Architecture</li>
          </ul>

          <h3>Requirements</h3>
          <ul>
            <li>IELTS/TOEFL scores</li>
            <li>Academic qualifications</li>
            <li>Financial proof</li>
            <li>Medical examination</li>
            <li>Sponsorship (for some programs)</li>
          </ul>
        </div>
      </div>
      </div>
      <CountryGuide countryKey="dubai" countryName="Dubai" />
    </div>
  )
}

export default StudyDubai
