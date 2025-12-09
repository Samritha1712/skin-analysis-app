import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import MainLayout from "../components/Layout/MainLayout";
import SkinMetricsChart from "../components/Dashboard/SkinMetricsChart";
import ProductGrid from "../components/Products/ProductGrid";
import type { AnalysisResult } from "../types/analysis.types";

const AnalysisResultPage: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const result = location.state as AnalysisResult | null;

  if (!result) {
    return (
      <MainLayout>
        <div className="text-center text-white mt-10">
          <p>No analysis result found.</p>
          <button
            className="mt-4 px-4 py-2 bg-blue-600 rounded"
            onClick={() => navigate("/dashboard")}
          >
            Go Back
          </button>
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <div className="space-y-6">

        <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
          <p className="text-xs uppercase text-accent-300 font-semibold">
            Your Skin Type
          </p>
          <p className="text-2xl font-bold capitalize text-white">
            {result.skin_type} skin
          </p>
        </div>

        <SkinMetricsChart result={result} />

        <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
          <h3 className="text-white mb-3 font-semibold">Recommended Products</h3>
          <ProductGrid products={result.recommended_products} />
        </div>
      </div>
    </MainLayout>
  );
};

export default AnalysisResultPage;
