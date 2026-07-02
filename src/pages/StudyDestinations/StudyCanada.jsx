import './StudyDestinationPage.css'
import DestinationHero from '../../components/DestinationHero'
import CountryGuide from '../../components/CountryGuide'

const StudyCanada = () => {
  return (
    <div>
      <DestinationHero
        name="Canada"
        image="/images/home/home8.png"
        tagline="World-class education in a welcoming, multicultural environment"
      />
      <div className="page-content">
      <div className="container">
        <div className="page-body">
          <h2>Why Study in Canada?</h2>
          <p>
            Canada is known for its high-quality education, multicultural environment, and excellent quality of life. It offers affordable education and excellent post-graduation work opportunities.
          </p>

          <h3>Key Benefits</h3>
          <ul>
            <li>Affordable tuition fees</li>
            <li>High quality of life</li>
            <li>Multicultural society</li>
            <li>Post-graduation work permit</li>
            <li>Pathway to permanent residency</li>
            <li>Safe and welcoming environment</li>
          </ul>

          <h3>Popular Programs</h3>
          <ul>
            <li>Engineering</li>
            <li>Business Administration</li>
            <li>Information Technology</li>
            <li>Healthcare</li>
            <li>Environmental Science</li>
            <li>Hospitality Management</li>
          </ul>

          <h3>Requirements</h3>
          <ul>
            <li>IELTS/TOEFL scores</li>
            <li>Academic transcripts</li>
            <li>Statement of Purpose</li>
            <li>Financial documentation</li>
            <li>Medical examination</li>
          </ul>
        </div>
      </div>
      </div>
      <CountryGuide countryKey="canada" countryName="Canada" />
    </div>
  )
}

export default StudyCanada
