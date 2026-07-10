import { Leaf } from "lucide-react";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-surface-900/80 backdrop-blur-sm border-b border-white/5">
      <div className="max-w-[1920px] mx-auto px-4 sm:px-6 py-3 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2.5">
          <Leaf className="w-6 h-6 text-primary-400" />
          <div>
            <h1 className="text-lg font-heading text-white">
              CottonAI
            </h1>
            <p className="text-[10px] text-slate-500 font-medium">
              Crop Monitor
            </p>
          </div>
        </div>

        {/* Right */}
        <div className="flex items-center gap-3">
          <span className="hidden sm:block text-xs text-slate-600">
            v1.0
          </span>
        </div>
      </div>
    </header>
  );
}
