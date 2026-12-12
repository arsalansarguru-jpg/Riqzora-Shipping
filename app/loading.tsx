export default function Loading() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#091827]">
      <div className="flex flex-col items-center gap-4">
        <div className="h-10 w-10 animate-spin rounded-full border-2 border-[#17334A] border-t-[#C7A66B]" />
        <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#C7A66B]">
          RIQZORA SHIPPING
        </p>
      </div>
    </div>
  );
}
