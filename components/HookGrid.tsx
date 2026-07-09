import HookCard from "@/components/HookCard";
import type { Hook } from "@/lib/types";

export default function HookGrid({ hooks }: { hooks: Hook[] }) {
  if (hooks.length === 0) {
    return (
      <p className="text-center text-zinc-500 dark:text-zinc-400 py-16">No hooks yet.</p>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto p-6">
      {hooks.map((hook) => (
        <HookCard key={hook.slug} hook={hook} />
      ))}
    </div>
  );
}
