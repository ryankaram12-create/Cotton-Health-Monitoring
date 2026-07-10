export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-surface-900/60">
      <div className="max-w-[1920px] mx-auto px-4 sm:px-6 py-5">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-sm text-slate-400">
            <span className="font-heading text-primary-400">CottonAI</span>
            {" "}&mdash; Cotton Crop Health Monitoring
          </p>
          <p className="text-xs text-slate-600">
            Prototype &middot; Not for production agricultural advice
          </p>
        </div>
      </div>
    </footer>
  );
}
