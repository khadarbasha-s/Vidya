import React from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import WhatsAppButton from "./components/WhatsAppButton";
import EnquiryFab from "./components/EnquiryFab";
import { Toaster } from "./components/ui/toaster";
import Home from "./pages/Home";
import Finder from "./pages/Finder";
import CostCalculator from "./pages/CostCalculator";
import Scholarships from "./pages/Scholarships";
import Blog from "./pages/Blog";
import About from "./pages/About";
import Services from "./pages/Services/Services";
import Country from "./pages/Country";
import CountryDetail from "./pages/Country/CountryDetail";
import FAQ from "./pages/FAQ";
import Contact from "./pages/Contact";
import Gallery from "./pages/Gallery";
import Partner from "./pages/PartnerWithUs";
import StudyDestination from "./pages/StudyDestination";
import StudentsFAQs from "./pages/StudentsFAQs";
import FreeCounselling from "./pages/Services/FreeCounselling";
import ChoosingUniversities from "./pages/Services/ChoosingUniversities";
import ApplicationProcess from "./pages/Services/ApplicationProcess";
import EducationLoan from "./pages/Services/EducationLoan";
import VisaApplicationAssistance from "./pages/Services/VisaApplicationAssistance";
import PreDepartureSupport from "./pages/Services/PreDepartureSupport";
import Coaching from "./pages/Services/Coaching";
import CoachingDetails from "./pages/Services/CoachingDetails";
import Visa from "./pages/Services/Visa";
import VisaDetails from "./pages/Services/VisaDetails";
import Team from "./pages/Services/Team";
import TeamDetails from "./pages/Services/TeamDetails";
import Testimonials from "./pages/Services/Testimonials";
import StudyAustralia from "./pages/StudyDestinations/StudyAustralia";
import StudyCanada from "./pages/StudyDestinations/StudyCanada";
import StudyDubai from "./pages/StudyDestinations/StudyDubai";
import StudyIreland from "./pages/StudyDestinations/StudyIreland";
import StudyNewZealand from "./pages/StudyDestinations/StudyNewZealand";
import StudySingapore from "./pages/StudyDestinations/StudySingapore";
import StudyUK from "./pages/StudyDestinations/StudyUK";
import StudyUSA from "./pages/StudyDestinations/StudyUSA";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/services/free-counselling" element={<FreeCounselling />} />
            <Route path="/services/choosing-universities" element={<ChoosingUniversities />} />
            <Route path="/services/application-process" element={<ApplicationProcess />} />
            <Route path="/services/education-loan" element={<EducationLoan />} />
            <Route path="/services/visa-application-assistance" element={<VisaApplicationAssistance />} />
            <Route path="/services/pre-departure-support" element={<PreDepartureSupport />} />
            <Route path="/services/coaching" element={<Coaching />} />
            <Route path="/services/visa" element={<Visa />} />
            <Route path="/services/visa/details" element={<VisaDetails />} />
            <Route path="/services/team" element={<Team />} />
            <Route path="/services/team/details" element={<TeamDetails />} />
            <Route path="/services/testimonial" element={<Testimonials />} />
            <Route path="/services/coaching/details" element={<CoachingDetails />} />
            <Route path="/country" element={<Country />} />
            <Route path="/country/:id" element={<CountryDetail />} />
            <Route path="/study-destination" element={<StudyDestination />} />
            <Route path="/study-destination/australia" element={<StudyAustralia />} />
            <Route path="/study-destination/canada" element={<StudyCanada />} />
            <Route path="/study-destination/dubai" element={<StudyDubai />} />
            <Route path="/study-destination/ireland" element={<StudyIreland />} />
            <Route path="/study-destination/new-zealand" element={<StudyNewZealand />} />
            <Route path="/study-destination/singapore" element={<StudySingapore />} />
            <Route path="/study-destination/uk" element={<StudyUK />} />
            <Route path="/study-destination/usa" element={<StudyUSA />} />
            <Route path="/finder" element={<Finder />} />
            <Route path="/cost-calculator" element={<CostCalculator />} />
            <Route path="/scholarships" element={<Scholarships />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/faq" element={<FAQ />} />
            <Route path="/students-faqs" element={<StudentsFAQs />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/partner" element={<Partner />} />
          </Routes>
        </main>
        <Footer />
        <WhatsAppButton />
        <EnquiryFab />
        <Toaster />
      </BrowserRouter>
    </div>
  );
}

export default App;
