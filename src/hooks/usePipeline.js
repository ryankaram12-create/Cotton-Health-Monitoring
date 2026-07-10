import { useState, useCallback, useRef } from "react";
import { runFullPipeline } from "../api/mockPipeline";
import { PIPELINE_STAGES } from "../data/mockResults";

/**
 * Custom hook that manages the entire AI pipeline state.
 * Tracks stages, results, and processing status.
 */
export default function usePipeline() {
  const [currentStage, setCurrentStage] = useState(null);
  const [stageStatuses, setStageStatuses] = useState(() =>
    Object.fromEntries(PIPELINE_STAGES.map((s) => [s.id, "pending"]))
  );
  const [results, setResults] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState(null);
  const abortRef = useRef(false);

  const handleStageUpdate = useCallback((stageId, status) => {
    if (abortRef.current) return;
    setStageStatuses((prev) => ({ ...prev, [stageId]: status }));
    if (status === "active") {
      setCurrentStage(stageId);
    }
  }, []);

  const startPipeline = useCallback(
    async (plantImage, branchImage, bugImage) => {
      abortRef.current = false;
      setIsProcessing(true);
      setError(null);
      setResults(null);
      setCurrentStage("upload");

      // Reset all stages
      setStageStatuses(
        Object.fromEntries(PIPELINE_STAGES.map((s) => [s.id, "pending"]))
      );

      try {
        const pipelineResults = await runFullPipeline(
          plantImage,
          branchImage,
          bugImage,
          handleStageUpdate
        );

        if (!abortRef.current) {
          setResults(pipelineResults);
          setCurrentStage("complete");
        }
      } catch (err) {
        if (!abortRef.current) {
          setError(err.message || "Pipeline failed");
          setCurrentStage("error");
        }
      } finally {
        if (!abortRef.current) {
          setIsProcessing(false);
        }
      }
    },
    [handleStageUpdate]
  );

  const reset = useCallback(() => {
    abortRef.current = true;
    setCurrentStage(null);
    setStageStatuses(
      Object.fromEntries(PIPELINE_STAGES.map((s) => [s.id, "pending"]))
    );
    setResults(null);
    setIsProcessing(false);
    setError(null);
  }, []);

  return {
    currentStage,
    stageStatuses,
    results,
    isProcessing,
    error,
    startPipeline,
    reset,
    stages: PIPELINE_STAGES,
  };
}
