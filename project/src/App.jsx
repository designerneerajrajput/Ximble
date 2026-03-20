import "./App.css";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import Layout from "./Components/Layout";
import Body from "./Components/body/Body";
import ContactUs from "./Components/contact/ContactUs";
import AboutUs from "./Components/about/About";
import Policy from "./Components/contact/Policy";
import privacyBg from "/images/privacy.png";
import tcBg from "/images/t&c-bg.png";
import refundBg from "/images/refund-bg.png";
import rateCalculatorBg from "/images/rate-calculator.png";
import { policyData } from "./utils/constants";
import { termsAndConditionsData } from "./utils/constants";
import { refundData } from "./utils/constants";
import RateCalculator from "./Components/rate-calculator/RateCalculator";
import SupplyChainOrchestration from "./Components/services/Supplychainorchestration";
import ComplianceManagement from "./Components/services/Compliancemanagement";
import TradeEnablement from "./Components/services/Tradeenablement";
import AggregationPlatform from "./Components/services/Aggregationplatform";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Navigate to="/home" replace />} />
            <Route path="/home" element={<Body />} />
            <Route path="/contact-us" element={<ContactUs />} />
            <Route path="/about" element={<AboutUs />} />
            <Route
              path="/privacy-policy"
              element={
                <Policy
                  backgroundImage={privacyBg}
                  title={policyData.title}
                  subtitle={policyData.subtitle}
                  contentSections={policyData.contentSections}
                />
              }
            />
            <Route
              path="/refund-policy"
              element={
                <Policy
                  backgroundImage={refundBg}
                  title={refundData.title}
                  subtitle={refundData.subtitle}
                  contentSections={refundData.contentSections}
                />
              }
            />
            <Route
              path="/terms-and-conditions"
              element={
                <Policy
                  backgroundImage={tcBg}
                  title={termsAndConditionsData.title}
                  subtitle={termsAndConditionsData.subtitle}
                  contentSections={termsAndConditionsData.contentSections}
                />
              }
            />
            <Route
              path="/rate-calculator"
              element={
                <RateCalculator
                  backgroundImage={rateCalculatorBg}
                  title={"Rate Calculator"}
                  subtitle={"Find the best rates for your shipment."}
                />
              }
            />

            {/* ── Service Pages ── */}
            <Route
              path="/supply-chain-orchestration"
              element={<SupplyChainOrchestration />}
            />
            <Route
              path="/compliance-management"
              element={<ComplianceManagement />}
            />
            <Route
              path="/trade-enablement"
              element={<TradeEnablement />}
            />
            <Route
              path="/aggregation-platform"
              element={<AggregationPlatform />}
            />
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;