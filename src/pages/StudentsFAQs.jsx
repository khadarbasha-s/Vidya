import './Page.css'

const StudentsFAQs = () => {
  return (
    <div className="page-content">
      <div className="container">
        <h1 className="page-title">Students FAQs</h1>
        <div className="faq-list">
          <div className="faq-item">
            <h3>What are the language requirements for studying abroad?</h3>
            <p>Language requirements vary by country and university. Most English-speaking countries require IELTS, TOEFL, or PTE scores. Some universities may offer exemptions if you've completed previous education in English-medium institutions. Check with the universities you're interested in to see their specific requirements.</p>
          </div>

          <div className="faq-item">
            <h3>How do I select the right university or college?</h3>
            <p>Selecting the right university involves considering factors like academic reputation, program offerings, location, campus culture, class sizes, cost, and career opportunities. Our expert consultants will help you evaluate these factors based on your profile, budget, and career goals to make the best decision.</p>
          </div>

          <div className="faq-item">
            <h3>What are the costs involved in studying abroad?</h3>
            <p>Studying abroad involves various costs including tuition fees, living expenses, travel expenses, visa fees, health insurance, books and supplies, and miscellaneous expenses. Costs vary significantly by country and city. Our consultants will provide detailed cost breakdowns for your chosen destination.</p>
          </div>

          <div className="faq-item">
            <h3>Do I need to take language proficiency tests?</h3>
            <p>Yes, most universities in English-speaking countries require proof of English proficiency through tests like IELTS, TOEFL, or PTE. Some universities may offer exemptions based on your educational background. Our team can help you prepare for these tests and guide you on exemptions.</p>
          </div>

          <div className="faq-item">
            <h3>How long does the visa application process take?</h3>
            <p>Visa processing times vary by country. Typically, it can take anywhere from 2-8 weeks. Our visa experts will guide you through the entire process, help prepare your documents, and conduct mock interviews to ensure a smooth application.</p>
          </div>

          <div className="faq-item">
            <h3>Can I work while studying abroad?</h3>
            <p>Many countries allow international students to work part-time during their studies. Work permit regulations vary by country. Our consultants can provide detailed information about work opportunities in your chosen destination.</p>
          </div>

          <div className="faq-item">
            <h3>What support do you provide after I arrive in the destination country?</h3>
            <p>We provide post-arrival support to help you settle in your new country. This includes guidance on accommodation, local rules and regulations, banking, healthcare, and general orientation. We stay in touch to ensure you have a smooth transition.</p>
          </div>
        </div>
        <div className="page-body" style={{marginTop: '3rem'}}>
          <p>
            <a href="/faq" style={{color: '#0066cc', fontWeight: 'bold'}}>To know more</a>
          </p>
        </div>
      </div>
    </div>
  )
}

export default StudentsFAQs
