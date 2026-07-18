export default function Loading() {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-white">
      <div className="w-10 h-10 rounded-full border-2 border-primary-100 border-t-primary animate-spin" />
    </div>
  );
}
