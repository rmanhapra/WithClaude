import HookGrid from "@/components/HookGrid";
import { getHooks } from "@/lib/hooks";

export default async function Home() {
  const hooks = await getHooks();

  return (
    <div className="flex flex-col flex-1 bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-1 flex-col">
        <div className="max-w-6xl mx-auto w-full px-6 pt-16 pb-4 text-center">
          <h1 className="text-4xl font-semibold tracking-tight">HookHub</h1>
          <p className="mt-2 text-zinc-600 dark:text-zinc-400">
            Discover cool open-source Claude Code hooks, curated from the community.
          </p>
        </div>
        <HookGrid hooks={hooks} />
      </main>
    </div>
  );
}
