"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();

  useEffect(() => {
    // Simulate auth check or direct redirect
    router.push("/home");
  }, [router]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-background text-primary">
      <div className="flex flex-col items-center gap-4">
        <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
        <p className="font-orbitron tracking-widest text-sm animate-pulse">
          INITIALIZING CYBERGUARD...
        </p>
      </div>
    </div>
  );
}
