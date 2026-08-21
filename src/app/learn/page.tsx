"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TRACKS } from "@/lib/curriculum";
import { getProgress, countDone, type LearnProgress } from "@/lib/learn-progress";

export default function LearnPage() {
  const [progress, setProgress] = useState<LearnProgress>({});

  useEffect(() => {
    setProgress(getProgress());
  }, []);

  const totalModules = TRACKS.reduce((sum, t) => sum + t.modules.length, 0);
  const totalDone = countDone(progress, TRACKS.flatMap((t) => t.modules.map((m) => m.id)));

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-100">Learn</h1>
          <p className="text-sm text-gray-500">
            Mid-level curricula for full-stack .NET, React/TypeScript, system design, and architecture
          </p>
        </div>
        <div className="text-right">
          <div className="text-2xl font-bold text-gray-100">
            {totalDone}<span className="text-gray-500 text-lg">/{totalModules}</span>
          </div>
          <p className="text-xs text-gray-500">modules completed</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {TRACKS.map((track) => {
          const ids = track.modules.map((m) => m.id);
          const done = countDone(progress, ids);
          const pct = ids.length ? Math.round((done / ids.length) * 100) : 0;
          return (
            <Link key={track.id} href={`/learn/${track.id}`}>
              <Card className="h-full hover:border-gray-700 transition-colors cursor-pointer">
                <CardContent className="p-5 flex flex-col h-full">
                  <div className="flex items-start justify-between mb-2">
                    <h2 className="text-lg font-semibold text-gray-100">{track.title}</h2>
                    <Badge className={`border text-xs shrink-0 ml-2 ${track.accent}`}>{track.level}</Badge>
                  </div>
                  <p className="text-sm text-gray-400 flex-1">{track.tagline}</p>
                  <div className="mt-4 space-y-1.5">
                    <div className="flex justify-between text-xs text-gray-500">
                      <span>{track.modules.length} modules</span>
                      <span>{done}/{ids.length} done{pct > 0 ? ` · ${pct}%` : ""}</span>
                    </div>
                    <div className="h-1.5 bg-gray-800 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-green-500 rounded-full transition-all"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          );
        })}
      </div>

      <Card>
        <CardContent className="p-5 text-sm text-gray-400 space-y-2">
          <p className="text-gray-300 font-medium">How to use these tracks</p>
          <p>
            Each module has key concepts to understand, common pitfalls to watch for, and one hands-on
            exercise. The exercises are the point — reading alone will not make anything stick.
          </p>
          <p>
            Use <span className="text-gray-300">Queue exercise</span> on any module to push its exercise into
            your <Link href="/queue" className="text-blue-400 hover:underline">Experiment Queue</Link>, run it
            as an experiment (ideally with an AI coding tool so you also grow that skill), score it, and mark
            the module done here.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
