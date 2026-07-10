/**
 * Health Calculator Utilities
 * Computes all dashboard metrics from classification results.
 */

/**
 * Calculate the overall plant health score (0–100).
 * Weighted: 40% leaf health, 30% boll health, 30% pest impact.
 */
export function calculateOverallHealth(results) {
  const leafScore = getLeafHealthIndex(results);
  const bollScore = getBollHealthIndex(results);
  const pestImpact = 100 - getPestDensity(results);

  const score = Math.round(leafScore * 0.4 + bollScore * 0.3 + pestImpact * 0.3);
  return Math.max(0, Math.min(100, score));
}

/**
 * Get disease severity level based on diseased leaf ratio.
 */
export function getDiseaseSeverity(results) {
  const { leaves } = results;
  if (!leaves || leaves.total === 0) return { level: "None", color: "green" };

  const ratio = leaves.diseased / leaves.total;
  if (ratio === 0) return { level: "None", color: "green" };
  if (ratio <= 0.2) return { level: "Low", color: "green" };
  if (ratio <= 0.5) return { level: "Medium", color: "yellow" };
  return { level: "High", color: "red" };
}

/**
 * Get pest severity based on pest count.
 */
export function getPestSeverity(results) {
  const { pests } = results;
  if (!pests) return { level: "None", color: "green" };

  const totalPests = Object.values(pests.species || {}).reduce((a, b) => a + b, 0);
  if (totalPests === 0) return { level: "None", color: "green" };
  if (totalPests <= 2) return { level: "Low", color: "green" };
  if (totalPests <= 5) return { level: "Medium", color: "yellow" };
  return { level: "High", color: "red" };
}

/**
 * Boll Health Index: healthy / total bolls as a percentage.
 */
export function getBollHealthIndex(results) {
  const { bolls } = results;
  if (!bolls || bolls.total === 0) return 100;
  return Math.round((bolls.healthy / bolls.total) * 100);
}

/**
 * Leaf Health Index: healthy / total leaves as a percentage.
 */
export function getLeafHealthIndex(results) {
  const { leaves } = results;
  if (!leaves || leaves.total === 0) return 100;
  return Math.round((leaves.healthy / leaves.total) * 100);
}

/**
 * Pest Density: pests / total detected objects as a percentage.
 */
export function getPestDensity(results) {
  const { pests, leaves, bolls } = results;
  const totalPests = pests
    ? Object.values(pests.species || {}).reduce((a, b) => a + b, 0)
    : 0;
  const totalObjects =
    (leaves?.total || 0) + (bolls?.total || 0) + totalPests;
  if (totalObjects === 0) return 0;
  return Math.round((totalPests / totalObjects) * 100);
}

/**
 * Yield category from YOLO boll count.
 */
export function getYieldCategory(bollCount) {
  if (bollCount >= 30) return { category: "High", color: "green" };
  if (bollCount >= 15) return { category: "Medium", color: "yellow" };
  return { category: "Low", color: "red" };
}

/**
 * Get health score color for gauges.
 */
export function getHealthColor(score) {
  if (score >= 80) return { text: "#34d399", bg: "rgba(16,185,129,0.15)" };
  if (score >= 60) return { text: "#fbbf24", bg: "rgba(245,158,11,0.15)" };
  return { text: "#f87171", bg: "rgba(239,68,68,0.15)" };
}

/**
 * Generate recommendations based on detected issues.
 */
export function generateRecommendations(results) {
  const recs = [];

  // Leaf disease recommendations
  if (results.leaves?.diseaseTypes) {
    const types = results.leaves.diseaseTypes;
    if (types["Leaf Spot Bacterial Blight"]) {
      recs.push({
        icon: "🍂",
        title: "Leaf Spot / Bacterial Blight Detected",
        severity: "warning",
        actions: [
          "Monitor infected leaves closely for spread.",
          "Remove and destroy severely infected leaves.",
          "Consider appropriate bactericide application.",
          "Ensure proper spacing between plants for air circulation.",
        ],
      });
    }
    if (types["Leaf Reddening"]) {
      recs.push({
        icon: "🔴",
        title: "Leaf Reddening Detected",
        severity: "info",
        actions: [
          "Check soil nutrient levels, especially magnesium and nitrogen.",
          "Evaluate irrigation schedule — water stress may be a factor.",
          "Monitor temperature fluctuations in the field.",
        ],
      });
    }
    if (types["Yellowish Leaf"]) {
      recs.push({
        icon: "💛",
        title: "Yellowish Leaves Detected",
        severity: "warning",
        actions: [
          "Test soil for nitrogen deficiency.",
          "Check for root-related issues or waterlogging.",
          "Consider foliar nutrient spray application.",
        ],
      });
    }
  }

  // Boll recommendations
  if (results.bolls?.damaged > 0 || results.bolls?.rotten > 0) {
    recs.push({
      icon: "🌾",
      title: "Damaged / Rotten Bolls Detected",
      severity: "warning",
      actions: [
        "Inspect bolls for boll weevil or bollworm activity.",
        "Remove rotten bolls to prevent disease spread.",
        "Monitor remaining bolls for progressive damage.",
        "Consider targeted pest management if damage is widespread.",
      ],
    });
  }

  // Pest recommendations
  if (results.pests?.species) {
    const species = results.pests.species;
    if (species["Mealy Bug"]) {
      recs.push({
        icon: "🐛",
        title: "Mealy Bug Infestation Detected",
        severity: "critical",
        actions: [
          "Inspect nearby plants for spread of mealy bug colonies.",
          "Apply recommended integrated pest management (IPM) practices.",
          "Introduce natural predators like ladybugs if available.",
          "Consider neem-based or approved insecticide treatment.",
        ],
      });
    }
    if (species["Red Cotton Bug"]) {
      recs.push({
        icon: "🪲",
        title: "Red Cotton Bug Detected",
        severity: "critical",
        actions: [
          "These bugs damage cotton lint quality — prioritize control.",
          "Handpick visible bugs in early infestation stages.",
          "Apply recommended pest management practices.",
          "Monitor field borders and adjacent crops.",
        ],
      });
    }
  }

  // General good health
  if (recs.length === 0) {
    recs.push({
      icon: "✅",
      title: "Crop Appears Healthy",
      severity: "good",
      actions: [
        "Continue regular monitoring schedule.",
        "Maintain current irrigation and nutrient management.",
        "Scout for early signs of pest or disease periodically.",
      ],
    });
  }

  return recs;
}
