export default function PageLoading() {
  return (
    <div className="min-h-screen bg-black" aria-busy="true">
      <div
        role="status"
        className="pt-24 md:pt-32 text-center eyebrow animate-pulse motion-reduce:animate-none"
      >
        Loading
      </div>
    </div>
  );
}
