import { BanterLoader } from "@/components/ui/banter-loader";

export default function Loading() {
  return (
    <div className="flex min-h-[60dvh] items-center justify-center">
      <BanterLoader />
    </div>
  );
}
