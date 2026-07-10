import { useState, useEffect } from "react";
import { Loader2 } from "lucide-react";

export default function TestImagePicker({ onPlantImageSelect, onBranchImageSelect, onBugImageSelect }) {
  const [images, setImages] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("dslr"); // "dslr" or "bugs"
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("/api/test-images")
      .then(res => res.json())
      .then(data => {
        setImages(data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setError("Failed to load test images");
        setLoading(false);
      });
  }, []);

  const handleSelect = async (category, filename) => {
    try {
      const response = await fetch(`/api/test-images/${category}/${filename}`);
      const blob = await response.blob();
      const file = new File([blob], filename, { type: blob.type });
      const preview = URL.createObjectURL(blob);
      
      const selection = { file, preview };
      
      if (category === "dslr_segmentation") {
        // DSLR is mapped to both plant and branch
        onPlantImageSelect(selection);
        onBranchImageSelect(selection);
      } else {
        // Bug
        onBugImageSelect(selection);
      }
    } catch (err) {
      console.error("Failed to load image", err);
    }
  };

  if (loading) return <div className="p-10 text-center"><Loader2 className="w-6 h-6 animate-spin mx-auto text-primary-400" /></div>;
  if (error) return <div className="p-5 text-center text-danger-400 text-sm">{error}</div>;

  return (
    <div className="space-y-4">
      <div className="flex bg-slate-800/50 p-1 rounded-lg">
        <button
          onClick={() => setActiveTab("dslr")}
          className={`flex-1 py-1.5 text-xs font-medium rounded-md transition-colors ${activeTab === "dslr" ? "bg-primary-600 text-white" : "text-slate-400 hover:text-slate-300"}`}
        >
          DSLR (Plant/Branch)
        </button>
        <button
          onClick={() => setActiveTab("bugs")}
          className={`flex-1 py-1.5 text-xs font-medium rounded-md transition-colors ${activeTab === "bugs" ? "bg-primary-600 text-white" : "text-slate-400 hover:text-slate-300"}`}
        >
          Bugs (Pest)
        </button>
      </div>

      <div className="test-image-grid grid grid-cols-3 gap-2 max-h-[340px] overflow-y-auto pr-1 custom-scrollbar">
        {activeTab === "dslr" && images?.dslr_segmentation?.map(filename => (
          <div
            key={filename}
            className="aspect-square rounded-md overflow-hidden border border-slate-700 hover:border-primary-500 cursor-pointer transition-colors relative group"
            onClick={() => handleSelect("dslr_segmentation", filename)}
          >
            <img src={`/api/test-images/dslr_segmentation/${filename}`} loading="lazy" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />
          </div>
        ))}

        {activeTab === "bugs" && Object.entries(images?.bugs || {}).map(([subfolder, files]) => (
          files.map(filename => (
            <div
              key={`${subfolder}-${filename}`}
              className="aspect-square rounded-md overflow-hidden border border-slate-700 hover:border-primary-500 cursor-pointer transition-colors relative group"
              onClick={() => handleSelect(subfolder, filename)}
            >
              <img src={`/api/test-images/${subfolder}/${filename}`} loading="lazy" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />
            </div>
          ))
        ))}
      </div>
      <p className="text-[10px] text-slate-500 text-center">Selecting a DSLR image will auto-fill both Plant and Branch inputs.</p>
    </div>
  );
}
