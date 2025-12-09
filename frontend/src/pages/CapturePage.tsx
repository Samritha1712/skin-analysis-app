import React from "react";
import CameraCapture from "../components/Dashboard/CameraCapture";

const CapturePage = () => {
  const handleResult = (result: any) => {
    localStorage.setItem("analysis_result", JSON.stringify(result));
    window.location.href = "/result";
  };

  return <CameraCapture onResult={handleResult} />;
};

export default CapturePage;
