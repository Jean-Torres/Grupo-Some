import React, { useRef } from "react";
import FinanceHero from "../sections/finanzas/FinanceHero";
import FinancialPhilosophy from "../sections/finanzas/FinancialPhilosophy";
import DistributionModel from "../sections/finanzas/DistributionModel";
import ReinvestmentSection from "../sections/finanzas/ReinvestmentSection";
import EconomicCycle from "../sections/finanzas/EconomicCycle";
import TransparencySection from "../sections/finanzas/TransparencySection";
import FundsSection from "../sections/finanzas/FundsSection";
import FinancialSimulator from "../sections/finanzas/FinancialSimulator";
import FinancialVision from "../sections/finanzas/FinancialVision";
import FinanceCallToAction from "../sections/finanzas/FinanceCallToAction";
import "./FinancePage.css";

const FinancePage = () => {
  const modelRef = useRef(null);

  const handleScrollToModel = () => {
    if (modelRef.current) {
      modelRef.current.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="finance-page">
      <main>
        <FinanceHero onExploreClick={handleScrollToModel} />

        <FinancialPhilosophy />

        <div ref={modelRef}>
          <DistributionModel />
        </div>

        <ReinvestmentSection />

        <EconomicCycle />

        <TransparencySection />

        <FundsSection />

        <FinancialSimulator />

        <FinancialVision />

        <FinanceCallToAction />
      </main>
    </div>
  );
};

export default FinancePage;
