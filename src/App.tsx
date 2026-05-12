import {
  brandInfo,
  contactInfo,
  customerTypes,
  faqs,
  logisticsInfo,
  packagingGallery,
  packagingInfo,
  productInfo,
  sellingPoints,
  timelineItems,
} from "./data/siteContent";
import BrandOriginSection from "./components/BrandOriginSection";
import ContactSection from "./components/ContactSection";
import CooperationProcess from "./components/CooperationProcess";
import CustomerTypes from "./components/CustomerTypes";
import FAQSection from "./components/FAQSection";
import Footer from "./components/Footer";
import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import LogisticsAfterSales from "./components/LogisticsAfterSales";
import ProductSpecs from "./components/ProductSpecs";
import SectionShell from "./components/SectionShell";
import SellingPoints from "./components/SellingPoints";
import SortingPackaging from "./components/SortingPackaging";
import TimelineSection from "./components/TimelineSection";

export default function App() {
  return (
    <div className="min-h-screen bg-earth-50 text-earth-800">
      <Header brandName={brandInfo.name} navItems={brandInfo.navItems} />
      <main>
        <HeroSection brandInfo={brandInfo} productInfo={productInfo} contactInfo={contactInfo} />
        <BrandOriginSection brandInfo={brandInfo} productInfo={productInfo} />
        <TimelineSection items={timelineItems} />
        <ProductSpecs productInfo={productInfo} />
        <SellingPoints points={sellingPoints} />
        <SortingPackaging info={packagingInfo} gallery={packagingGallery} />
        <LogisticsAfterSales logisticsInfo={logisticsInfo} />
        <CooperationProcess steps={brandInfo.cooperationSteps} />
        <CustomerTypes items={customerTypes} />
        <FAQSection faqs={faqs} />
        <SectionShell id="contact" eyebrow="联系对接" title="联系我们" intro="如需试货、批量供货或一件代发，请先说明规格、数量、渠道和到货城市，便于按当批情况核价。">
          <ContactSection contactInfo={contactInfo} />
        </SectionShell>
      </main>
      <Footer brandInfo={brandInfo} productInfo={productInfo} />
    </div>
  );
}
