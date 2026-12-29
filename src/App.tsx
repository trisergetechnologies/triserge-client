import { Routes, Route } from "react-router-dom";
import Layout from "./layouts/Layout";
import About from "./headerpage/About";
import Services from "./headerpage/Services";
import Careers from "./headerpage/Careers";
import SellProject from "./headerpage/SellProject";
import Contact from "./headerpage/Contact";
import Home from "./pages/Home";
import Team from "./headerpage/Team";
import CustomSoftwareDevelopment from "./pages/services/CustomSoftwareDevelopment";
import WebApplicationDevelopment from "./pages/services/WebApplicationDevelopment";
import MobileAppDevelopment from "./pages/services/MobileAppDevelopment";
import SaasDevelopment from "./pages/services/SaasDevelopment";
import EcommerceDevelopment from "./pages/services/EcommerceDevelopment";
import AiPoweredSolutions from "./pages/services/AiPoweredSolutions";
import { serviceRoutes } from "./pages/services/serviceRoutes";
import EducationEdTech from "./pages/industries/EducationEdTech";
import EcommerceRetail from "./pages/industries/EcommerceRetail";
import OnDemandServices from "./pages/industries/OnDemandServices";
import StartupsSaas from "./pages/industries/StartupsSaas";
import ProfessionalServices from "./pages/industries/ProfessionalServices";
import GrowingBusinessesEnterprises from "./pages/industries/GrowingBusinessesEnterprises";
import { industryRoutes } from "./pages/industries/industryRoutes";
import { Toaster } from "react-hot-toast";
import ScrollToTop from "./components/scroll/ScrollToTop";



export default function App() {
  return (
    <>
      <Toaster position="top-center" />
      <ScrollToTop />

      <Routes>
        <Route element={<Layout />}>

          <Route path="/" element={<Home />} />

          {/* BLOG ROUTES ✅ */}
         
          {/* OTHER PAGES */}
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path={serviceRoutes.customSoftware.path} element={<CustomSoftwareDevelopment />} />
          <Route path={serviceRoutes.webApplication.path} element={<WebApplicationDevelopment />} />
          <Route path={serviceRoutes.mobileApp.path} element={<MobileAppDevelopment />} />
          <Route path={serviceRoutes.saas.path} element={<SaasDevelopment />} />
          <Route path={serviceRoutes.ecommerce.path} element={<EcommerceDevelopment />} />
          <Route path={serviceRoutes.aiSolutions.path} element={<AiPoweredSolutions />} />
          <Route path={industryRoutes.education.path} element={<EducationEdTech />} />
          <Route path={industryRoutes.retail.path} element={<EcommerceRetail />} />
          <Route path={industryRoutes.onDemand.path} element={<OnDemandServices />} />
          <Route path={industryRoutes.startups.path} element={<StartupsSaas />} />
          <Route path={industryRoutes.professional.path} element={<ProfessionalServices />} />
          <Route path={industryRoutes.enterprise.path} element={<GrowingBusinessesEnterprises />} />
          <Route path="/careers" element={<Careers />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/sellproject" element={<SellProject />} />
          <Route path="/team" element={<Team />} />

        </Route>
      </Routes>
    </>
  );
}