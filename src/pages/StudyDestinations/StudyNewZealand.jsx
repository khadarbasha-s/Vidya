import './StudyDestinationPage.css'
import DestinationHero from '../../components/DestinationHero'
import CountryGuide from '../../components/CountryGuide'

const StudyNewZealand = () => {
  return (
    <div>
      <DestinationHero
        name="New Zealand"
        image="/images/home/home10.png"
        tagline="Quality education in stunning natural landscapes"
      />
      <div className="page-content">
      <div className="container">
        <div className="page-body">
          <h2>Why Study in New Zealand?</h2>
          <p>
            New Zealand offers high-quality education, stunning natural beauty, and a safe, welcoming environment. It's an excellent choice for students seeking quality education in a peaceful setting.
          </p>

          <h3>Key Benefits</h3>
          <ul>
            <li>High-quality education system</li>
            <li>Safe and peaceful environment</li>
            <li>Beautiful natural landscapes</li>
            <li>Post-study work opportunities</li>
            <li>Affordable living costs</li>
            <li>Friendly and welcoming culture</li>
          </ul>

          <h3>Popular Programs</h3>
          <ul>
            <li>Agriculture and Forestry</li>
            <li>Tourism and Hospitality</li>
            <li>Engineering</li>
            <li>Business Studies</li>
            <li>Environmental Science</li>
            <li>Information Technology</li>
          </ul>

          <h3>Requirements</h3>
          <ul>
            <li>IELTS/TOEFL scores</li>
            <li>Academic qualifications</li>
            <li>Financial documentation</li>
            <li>Health and character certificates</li>
          </ul>
        </div>
      </div>
      </div>
      <CountryGuide countryKey="new-zealand" countryName="New Zealand" />
    </div>
  )
}

export default StudyNewZealand
