export function ProgressBar() {
  return (
    <div className="w-full bg-gray-200 h-2 rounded">
      <div className="h-2 bg-blue-500 rounded animate-[progress_2s_infinite]" />
      <style jsx>{`
        @keyframes progress {
          0% { width: 0%; }
          50% { width: 70%; }
          100% { width: 100%; }
        }
      `}</style>
    </div>
  );
}
