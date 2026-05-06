export default function Loading() {
  return (
    <div className="fixed inset-0 z-[10000] bg-background flex flex-col items-center justify-center gap-6">
      <div className="relative w-20 h-20">
        {/* outer ring */}
        <div className="absolute inset-0 rounded-full border-2 border-primary/20"></div>
        {/* spinning ring */}
        <div className="absolute inset-0 rounded-full border-t-2 border-primary animate-spin"></div>
        {/* center dot */}
        <div className="absolute inset-[30%] rounded-full bg-primary/20 animate-pulse"></div>
      </div>
      
      <div className="flex flex-col items-center gap-2">
        <h2 className="text-xl font-bold font-outfit text-gradient animate-pulse">Loading Experience</h2>
        <div className="flex gap-1">
          <span className="w-1.5 h-1.5 rounded-full bg-primary animate-bounce [animation-delay:-0.3s]"></span>
          <span className="w-1.5 h-1.5 rounded-full bg-primary animate-bounce [animation-delay:-0.15s]"></span>
          <span className="w-1.5 h-1.5 rounded-full bg-primary animate-bounce"></span>
        </div>
      </div>
      
      {/* Background ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[30vw] h-[30vw] bg-primary/10 blur-[120px] rounded-full pointer-events-none"></div>
    </div>
  );
}
