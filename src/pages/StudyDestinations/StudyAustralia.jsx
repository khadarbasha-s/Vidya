import './StudyDestinationPage.css'
import DestinationHero from '../../components/DestinationHero'
import CountryGuide from '../../components/CountryGuide'

const StudyAustralia = () => {
  return (
    <div>
      <DestinationHero
        name="Australia"
        image="/images/home/home9.png"
        tagline="Top-ranked universities with excellent post-study work opportunities"
      />
      <div className="page-content">
      <div className="container">
        <div className="page-body">
          <h2>Why Study in Australia?</h2>
          <p>
            Australia offers world-class education, beautiful landscapes, and excellent career opportunities. It's home to many top-ranked universities and provides a high quality of life for international students.
          </p>

          <h3>Key Benefits</h3>
          <ul>
            <li>Top-ranked universities</li>
            <li>Excellent research facilities</li>
            <li>Post-study work rights</li>
            <li>Beautiful natural environment</li>
            <li>Multicultural society</li>
            <li>Strong economy</li>
          </ul>

          <h3>Popular Programs</h3>
          <ul>
            <li>Engineering</li>
            <li>Business and Commerce</li>
            <li>Information Technology</li>
            <li>Healthcare and Medicine</li>
            <li>Hospitality and Tourism</li>
            <li>Environmental Science</li>
          </ul>

          <h3>Requirements</h3>
          <ul>
            <li>IELTS/TOEFL/PTE scores</li>
            <li>Academic qualifications</li>
            <li>Statement of Purpose</li>
            <li>Financial proof</li>
            <li>Health insurance (OSHC)</li>
          </ul>
        </div>
      </div>
      </div>
      <CountryGuide countryKey="australia" countryName="Australia" />
    </div>
  )
}

export default StudyAustralia
