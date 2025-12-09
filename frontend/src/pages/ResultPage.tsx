import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import ProductGrid from "../components/Products/ProductGrid";
import SkinMetricsChart from "../components/Dashboard/SkinMetricsChart";

const ResultPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const result = location.state?.result;

  if (!result) {
    navigate("/dashboard");
    return null;
  }

  return (
    <div className="p-6 text-white">
      <h1 className="text-2xl font-bold capitalize">{result.skin_type} Skin</h1>

      <SkinMetricsChart result={result} />

      <h2 className="mt-6 text-xl font-semibold">Recommended Products</h2>

      <ProductGrid products={result.recommended_products} />
    </div>
  );
};

export default ResultPage;
