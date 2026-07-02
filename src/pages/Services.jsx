import { Link } from 'react-router-dom'
import './Page.css'
import Seo from '../components/Seo'

const Services = () => {
  return (
    <div className="page-content">
      <Seo title="Our Services" description="Vidya Overseas services: free counselling, choosing universities, application process, education loans, visa assistance, coaching, and pre-departure support." />
      <div className="container">
        <h1 className="page-title">Our Services</h1>
        <div className="page-body">
          <p>At Vidya, we provide comprehensive support throughout your study abroad journey. Our services are designed to make the entire process smooth, transparent, and successful.</p>
          
          <h2>Our Services Include:</h2>
          <div className="services-list">
            <Link to="/services/free-counselling" className="service-link">
              <h3>Free Counselling For Study Abroad</h3>
            </Link>
            <Link to="/services/choosing-universities" className="service-link">
              <h3>Choosing Universities and Courses to Study Abroad</h3>
            </Link>
            <Link to="/services/application-process" className="service-link">
              <h3>Study Abroad Application Process</h3>
            </Link>
            <Link to="/services/education-loan" className="service-link">
              <h3>Education Loan for Abroad Studies</h3>
            </Link>
            <Link to="/services/visa-application-assistance" className="service-link">
              <h3>Student Visa Application Assistance</h3>
            </Link>
            <Link to="/services/pre-departure-support" className="service-link">
              <h3>Get Pre Departure Support</h3>
            </Link>
            <Link to="/services/coaching" className="service-link">
              <h3>Coaching</h3>
            </Link>
            <Link to="/services/visa" className="service-link">
              <h3>Visa Services</h3>
            </Link>
            <Link to="/services/team" className="service-link">
              <h3>Our Team</h3>
            </Link>
            <Link to="/services/testimonial" className="service-link">
              <h3>Testimonials</h3>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Services
