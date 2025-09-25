export function DotsLoader() {
  return (
    <div className="flex space-x-2 justify-center items-center">
      <div className="h-3 w-3 bg-blue-500 rounded-full animate-bounce"></div>
      <div className="h-3 w-3 bg-blue-500 rounded-full animate-bounce delay-150"></div>
      <div className="h-3 w-3 bg-blue-500 rounded-full animate-bounce delay-300"></div>
    </div>
  );
}
