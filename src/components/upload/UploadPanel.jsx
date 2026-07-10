import { useState } from "react";
import { Play, RotateCcw, Loader2 } from "lucide-react";
import ImageDropzone from "./ImageDropzone";
import TestImagePicker from "./TestImagePicker";

export default function UploadPanel({
  plantImage,
  branchImage,
  bugImage,
  onPlantImageSelect,
  onBranchImageSelect,
  onBugImageSelect,
  onAnalyze,
  onReset,
  isProcessing,
  hasResults,
}) {
  const canAnalyze = plantImage && branchImage && !isProcessing;
  const [inputMode, setInputMode] = useState("custom"); // "custom" or "test"

  return (
    <div className="space-y-5">
      <div>
        <h2 className="font-heading text-base text-white">
          Upload Images
        </h2>
        <p className="text-xs text-slate-500 mt-1">
          Plant and branch images are required. Pest image is optional.
        </p>
      </div>

      <div className="flex bg-slate-800/50 p-1 rounded-lg">
        <button
          onClick={() => setInputMode("custom")}
          className={`flex-1 py-1.5 text-xs font-medium rounded-md transition-colors ${inputMode === "custom" ? "bg-primary-600 text-white" : "text-slate-400 hover:text-slate-300"}`}
        >
          Upload Custom
        </button>
        <button
          onClick={() => setInputMode("test")}
          className={`flex-1 py-1.5 text-xs font-medium rounded-md transition-colors ${inputMode === "test" ? "bg-primary-600 text-white" : "text-slate-400 hover:text-slate-300"}`}
        >
          Use Test Data
        </button>
      </div>

      {inputMode === "custom" ? (
        <div className="space-y-4">
        <ImageDropzone
          id="plant-image-upload"
          label="Plant Image"
          description="Wide-angle view of cotton plants"
          currentImage={plantImage}
          onImageSelect={onPlantImageSelect}
        />

        <ImageDropzone
          id="branch-image-upload"
          label="Branch Close-up"
          description="Close-up of branches with leaves and bolls"
          currentImage={branchImage}
          onImageSelect={onBranchImageSelect}
        />

        <ImageDropzone
          id="bug-image-upload"
          label="Pest Close-up"
          description="Close-up of a pest or bug"
          currentImage={bugImage}
          onImageSelect={onBugImageSelect}
        />
      </div>
      ) : (
        <TestImagePicker 
          onPlantImageSelect={onPlantImageSelect}
          onBranchImageSelect={onBranchImageSelect}
          onBugImageSelect={onBugImageSelect}
        />
      )}

      {/* Action Buttons */}
      <div className="space-y-2 pt-1">
        <button
          id="analyze-button"
          onClick={onAnalyze}
          disabled={!canAnalyze}
          className={`w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg font-medium text-sm transition-colors duration-200 ${
            canAnalyze
              ? "bg-primary-600 hover:bg-primary-500 text-white cursor-pointer"
              : "bg-slate-700/50 text-slate-500 cursor-not-allowed"
          }`}
        >
          {isProcessing ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              Analyzing...
            </>
          ) : (
            <>
              <Play className="w-4 h-4" />
              Analyze
            </>
          )}
        </button>

        {(hasResults || isProcessing) && (
          <button
            id="reset-button"
            onClick={onReset}
            className="w-full flex items-center justify-center gap-2 px-4 py-2 rounded-lg font-medium text-sm text-slate-400 hover:text-slate-300 bg-white/5 hover:bg-white/8 border border-white/5 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>
        )}
      </div>
    </div>
  );
}
