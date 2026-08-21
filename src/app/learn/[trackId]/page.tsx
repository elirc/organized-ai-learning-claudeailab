"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { getTrack, type LearnModule } from "@/lib/curriculum";
import { getProgress, setModuleDone, countDone, type LearnProgress } from "@/lib/learn-progress";
import { toast } from "sonner";

interface SkillNode {
  id: string;
  name: string;
}

export default function TrackPage({ params }: { params: Promise<{ trackId: string }> }) {
  const { trackId } = React.use(params);
  const track = getTrack(trackId);

  const [progress, setProgress] = useState<LearnProgress>({});
  const [expanded, setExpanded] = useState<string | null>(null);
  const [skills, setSkills] = useState<SkillNode[]>([]);
  const [queueing, setQueueing] = useState<string | null>(null);

  useEffect(() => {
    setProgress(getProgress());
    fetch("/api/skills")
      .then((res) => res.json())
      .then((data) => setSkills(Array.isArray(data) ? data : []))
      .catch(() => setSkills([]));
  }, []);

  if (!track) {
    return (
      <div className="text-center py-12 space-y-3">
        <p className="text-gray-400">Track not found.</p>
        <Link href="/learn" className="text-blue-400 hover:underline text-sm">← Back to Learn</Link>
      </div>
    );
  }

  const moduleIds = track.modules.map((m) => m.id);
  const done = countDone(progress, moduleIds);
  const pct = Math.round((done / moduleIds.length) * 100);

  function toggleDone(moduleId: string) {
    const next = setModuleDone(moduleId, !progress[moduleId]);
    setProgress({ ...next });
  }

  async function queueExercise(mod: LearnModule) {
    setQueueing(mod.id);
    try {
      const skillNode = mod.skill ? skills.find((s) => s.name === mod.skill) : undefined;
      const res = await fetch("/api/queue", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: mod.exercise.title,
          rationale: `${mod.exercise.description}\n\n(From Learn track "${track!.title}" — module "${mod.title}")`,
          skillNodeId: skillNode?.id || null,
          priority: 5,
        }),
      });
      if (!res.ok) throw new Error();
      toast.success("Exercise added to queue!");
    } catch {
      toast.error("Failed to add to queue");
    } finally {
      setQueueing(null);
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <Link href="/learn" className="text-sm text-gray-500 hover:text-gray-300">← Learn</Link>
        <div className="flex items-start justify-between mt-2">
          <div>
            <h1 className="text-2xl font-bold text-gray-100 flex items-center gap-3">
              {track.title}
              <Badge className={`border text-xs ${track.accent}`}>{track.level}</Badge>
            </h1>
            <p className="text-sm text-gray-400 mt-1 max-w-2xl">{track.tagline}</p>
          </div>
          <div className="text-right shrink-0 ml-4">
            <div className="text-xl font-bold text-gray-100">{done}<span className="text-gray-500 text-base">/{moduleIds.length}</span></div>
            <p className="text-xs text-gray-500">done</p>
          </div>
        </div>
        <div className="h-1.5 bg-gray-800 rounded-full overflow-hidden mt-3">
          <div className="h-full bg-green-500 rounded-full transition-all" style={{ width: `${pct}%` }} />
        </div>
      </div>

      <div className="space-y-3">
        {track.modules.map((mod, idx) => {
          const isDone = !!progress[mod.id];
          const isOpen = expanded === mod.id;
          return (
            <Card key={mod.id} className={isDone ? "border-green-900/60" : ""}>
              <CardContent className="p-0">
                <button
                  className="w-full text-left p-4 flex items-center gap-3 cursor-pointer hover:bg-gray-900/50 transition-colors"
                  onClick={() => setExpanded(isOpen ? null : mod.id)}
                >
                  <span
                    className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
                      isDone ? "bg-green-600 text-green-50" : "bg-gray-800 text-gray-400"
                    }`}
                  >
                    {isDone ? "✓" : idx + 1}
                  </span>
                  <div className="flex-1 min-w-0">
                    <h3 className={`font-medium ${isDone ? "text-gray-400" : "text-gray-100"}`}>{mod.title}</h3>
                    {!isOpen && <p className="text-sm text-gray-500 truncate mt-0.5">{mod.summary}</p>}
                  </div>
                  <span className="text-gray-600 shrink-0">{isOpen ? "▾" : "▸"}</span>
                </button>

                {isOpen && (
                  <div className="px-4 pb-4 pl-14 space-y-4">
                    <p className="text-sm text-gray-300">{mod.summary}</p>

                    <div>
                      <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Key concepts</h4>
                      <ul className="space-y-1">
                        {mod.concepts.map((c, i) => (
                          <li key={i} className="text-sm text-gray-300 flex gap-2">
                            <span className="text-blue-400 shrink-0">›</span>{c}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Common pitfalls</h4>
                      <ul className="space-y-1">
                        {mod.pitfalls.map((p, i) => (
                          <li key={i} className="text-sm text-gray-400 flex gap-2">
                            <span className="text-red-400 shrink-0">✕</span>{p}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="rounded-md border border-gray-800 bg-gray-900/50 p-3">
                      <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">
                        Hands-on exercise
                      </h4>
                      <p className="text-sm font-medium text-gray-200">{mod.exercise.title}</p>
                      <p className="text-sm text-gray-400 mt-1">{mod.exercise.description}</p>
                    </div>

                    <div>
                      <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Resources</h4>
                      <div className="flex flex-wrap gap-2">
                        {mod.resources.map((r, i) => (
                          <a
                            key={i}
                            href={r.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-xs text-blue-400 hover:underline border border-gray-800 rounded-full px-3 py-1"
                          >
                            {r.title} ↗
                          </a>
                        ))}
                      </div>
                    </div>

                    <div className="flex items-center gap-2 pt-1">
                      <Button
                        size="sm"
                        onClick={() => queueExercise(mod)}
                        disabled={queueing === mod.id}
                      >
                        {queueing === mod.id ? "Adding..." : "Queue exercise"}
                      </Button>
                      <Button size="sm" variant={isDone ? "secondary" : "outline"} onClick={() => toggleDone(mod.id)}>
                        {isDone ? "Mark as not done" : "Mark as done"}
                      </Button>
                      {mod.skill && <Badge variant="secondary" className="text-xs ml-auto">{mod.skill}</Badge>}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
