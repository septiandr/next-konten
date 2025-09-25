export function LoadingButton() {
  return (
    <button className="px-4 py-2 bg-blue-500 text-white rounded flex items-center space-x-2">
      <div className="h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
      <span>Processing...</span>
    </button>
  );
}
