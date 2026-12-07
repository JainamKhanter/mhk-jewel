

export default function ImagePlaceholder({
  label = "MHK",
  className = "",
}: {
  label?: string;
  className?: string;
}) {
  return (
    <div
      className={`flex items-center justify-center bg-[#e8e4dc] ${className}`}
    >
      <div className="text-center">
        <div className="font-serif text-4xl italic text-black/15">
          {label}
        </div>

        <p className="mt-2 text-[10px] uppercase tracking-[0.3em] text-black/30">
          Image coming soon
        </p>
      </div>
    </div>
  );
}