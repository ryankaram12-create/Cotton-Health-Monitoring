import { useState, useCallback } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Sprout, Play } from "lucide-react";

import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import UploadPanel from "./components/upload/UploadPanel";
import PipelineTracker from "./components/pipeline/PipelineTracker";
import YoloDetection from "./components/results/YoloDetection";
import SegmentationView from "./components/results/SegmentationView";
import CroppedObjects from "./components/results/CroppedObjects";
import HealthDashboard from "./components/report/HealthDashboard";
import usePipeline from "./hooks/usePipeline";
import {
  generatePlantImage,
  generateBranchImage,
  dataUrlToImageData,
} from "./data/demoData";

export default function App() {
  const [plantImage, setPlantImage] = useState(null);
  const [branchImage, setBranchImage] = useState(null);
  const [bugImage, setBugImage] = useState(null);

  const {
    currentStage,
    stageStatuses,
    results,
    isProcessing,
    error,
    startPipeline,
    reset,
    stages,
  } = usePipeline();

  const handleAnalyze = useCallback(() => {
    if (plantImage && branchImage) {
      startPipeline(plantImage.file, branchImage.file, bugImage?.file ?? null);
    }
  }, [plantImage, branchImage, bugImage, startPipeline]);

  const handleDemo = useCallback(() => {
    const plant = dataUrlToImageData(generatePlantImage(), "demo_plant.png");
    const branch = dataUrlToImageData(generateBranchImage(), "demo_branch.png");
    const bug = dataUrlToImageData(generateBranchImage(), "demo_bug.png");
    setPlantImage(plant);
    setBranchImage(branch);
    setBugImage(bug);
    setTimeout(() => {
      startPipeline(plant.file, branch.file, bug.file);
    }, 300);
  }, [startPipeline]);

  const handleReset = useCallback(() => {
    reset();
    setPlantImage(null);
    setBranchImage(null);
    setBugImage(null);
  }, [reset]);

  const hasResults = results !== null;
  const showResults = hasResults || isProcessing;

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 max-w-[1920px] mx-auto w-full px-3 sm:px-4 lg:px-6 py-4 lg:py-6">
        {/* Hero section when idle */}
        <AnimatePresence>
          {!showResults && !currentStage && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              className="text-center mb-8 lg:mb-10"
            >
              <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl text-white mb-3">
                Cotton Crop Health Monitor
              </h2>
              <p className="text-sm text-slate-400 max-w-lg mx-auto leading-relaxed">
                Upload a plant image and a branch close-up to analyze crop
                health, detect diseases, and estimate yield.
              </p>
              <button
                id="demo-button"
                onClick={handleDemo}
                className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 rounded-lg font-medium text-sm border border-primary-500/30 text-primary-400 hover:bg-primary-500/10 transition-colors duration-200 cursor-pointer"
              >
                <Play className="w-4 h-4" />
                Try Demo
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Three-panel layout */}
        <div className={`grid gap-4 lg:gap-5 ${
          showResults
            ? "grid-cols-1 lg:grid-cols-[280px_1fr_320px]"
            : "grid-cols-1 max-w-lg mx-auto"
        }`}>
          {/* ═══ LEFT PANEL ═══ */}
          <div className={`space-y-5 ${showResults ? "" : "card p-5"}`}>
            {showResults && (
              <div className="card p-5">
                <UploadPanel
                  plantImage={plantImage}
                  branchImage={branchImage}
                  bugImage={bugImage}
                  onPlantImageSelect={setPlantImage}
                  onBranchImageSelect={setBranchImage}
                  onBugImageSelect={setBugImage}
                  onAnalyze={handleAnalyze}
                  onReset={handleReset}
                  isProcessing={isProcessing}
                  hasResults={hasResults}
                />
              </div>
            )}
            {!showResults && (
              <UploadPanel
                plantImage={plantImage}
                branchImage={branchImage}
                bugImage={bugImage}
                onPlantImageSelect={setPlantImage}
                onBranchImageSelect={setBranchImage}
                onBugImageSelect={setBugImage}
                onAnalyze={handleAnalyze}
                onReset={handleReset}
                isProcessing={isProcessing}
                hasResults={hasResults}
              />
            )}

            {/* Pipeline Tracker */}
            {showResults && (
              <div className="card p-5">
                <PipelineTracker
                  stages={stages}
                  stageStatuses={stageStatuses}
                  currentStage={currentStage}
                />
              </div>
            )}
          </div>

          {/* ═══ CENTER PANEL ═══ */}
          {showResults && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-4 min-w-0"
            >
              {/* Error */}
              {error && (
                <div className="card p-5 border-danger-500/30 bg-danger-500/5">
                  <p className="text-sm text-danger-400 font-medium">
                    Error: {error}
                  </p>
                </div>
              )}

              {/* Processing placeholder removed, using full-screen overlay instead */}

              {/* YOLO Results */}
              {results?.yolo && (
                <YoloDetection
                  yoloResults={results.yolo}
                  plantImage={plantImage}
                />
              )}

              {/* Segmentation Results */}
              {results?.segmentation && (
                <SegmentationView
                  segmentationResults={results.segmentation}
                  branchImage={branchImage}
                />
              )}

              {/* Cropped Objects & Classifications */}
              {results?.classifications && results?.segmentation && (
                <CroppedObjects
                  classifications={results.classifications}
                  segmentationObjects={results.segmentation.objects}
                />
              )}
            </motion.div>
          )}

          {/* ═══ RIGHT PANEL ═══ */}
          {hasResults && results?.aggregation && (
            <HealthDashboard results={results} />
          )}
        </div>
      </main>

      <Footer />

      {/* Full-screen Processing Overlay */}
      <AnimatePresence>
        {isProcessing && !results && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-sm"
          >
            <div className="card max-w-md w-full p-6 shadow-2xl shadow-primary-900/20 border-primary-500/20">
              <div className="text-center mb-6">
                <div className="w-16 h-16 rounded-full bg-primary-500/10 flex items-center justify-center mx-auto mb-4">
                  <Sprout className="w-8 h-8 text-primary-400 animate-pulse" />
                </div>
                <h2 className="text-xl font-heading text-white mb-2">Analyzing Crops</h2>
                <p className="text-sm text-slate-400">
                  Please wait while our AI pipeline processes your images...
                </p>
              </div>

              <div className="bg-slate-800/50 rounded-lg p-4 border border-slate-700/50">
                <PipelineTracker
                  stages={stages}
                  stageStatuses={stageStatuses}
                  currentStage={currentStage}
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}