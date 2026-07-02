import './StudyDestinationPage.css'
import DestinationHero from '../../components/DestinationHero'
import CountryGuide from '../../components/CountryGuide'

const StudyUSA = () => {
  return (
    <div>
      <DestinationHero
        name="USA"
        image="/images/home/home6.png"
        tagline="Study in the land of opportunities with world-renowned universities"
      />
      <div className="page-content">
      <div className="container">
        <div className="page-body">
          <h2>Why Study in USA?</h2>
          <p>
            The United States is home to some of the world's most prestigious universities and offers a diverse range of programs. With over 4,000 accredited institutions, the USA provides excellent opportunities for international students.
          </p>

          <h3>Key Benefits</h3>
          <ul>
            <li>World-class education system</li>
            <li>Diverse range of programs and specializations</li>
            <li>Excellent research opportunities</li>
            <li>Strong career prospects</li>
            <li>Cultural diversity and global exposure</li>
            <li>Flexible education system</li>
          </ul>

          <h3>Popular Programs</h3>
          <ul>
            <li>Engineering and Technology</li>
            <li>Business Administration (MBA)</li>
            <li>Computer Science</li>
            <li>Medicine and Healthcare</li>
            <li>Arts and Humanities</li>
            <li>Natural Sciences</li>
          </ul>

          <h3>Requirements</h3>
          <ul>
            <li>English proficiency test (TOEFL/IELTS)</li>
            <li>Standardized tests (SAT/GRE/GMAT)</li>
            <li>Academic transcripts</li>
            <li>Statement of Purpose</li>
            <li>Letters of Recommendation</li>
            <li>Financial documentation</li>
          </ul>

          <h3>Visa Information</h3>
          <p>
            International students need an F-1 visa to study in the USA. Our visa experts will guide you through the entire application process, including documentation, interview preparation, and submission.
          </p>
        </div>
      </div>
      </div>
      <CountryGuide countryKey="usa" countryName="USA" />
    </div>
  )
}

export default StudyUSA
