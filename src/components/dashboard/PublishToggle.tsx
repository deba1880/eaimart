"use client";

import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

interface Props {
  courseId: string;
  published: boolean;
}

export default function PublishToggle({ courseId, published: initialPublished }: Props) {
  const [published, setPublished] = useState(initialPublished);
  const [loading, setLoading] = useState(false);

  const toggle = async () => {
    setLoading(true);
    try {
      await fetch(`/api/courses/${courseId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ published: !published }),
      });
      setPublished(!published);
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      onClick={toggle}
      disabled={loading}
      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold transition-all ${
        published
          ? "bg-emerald-500/15 text-emerald-400 hover:bg-emerald-500/25"
          : "bg-white/5 text-white/30 hover:bg-white/10"
      }`}
    >
      {published ? <Eye size={11} /> : <EyeOff size={11} />}
      {published ? "Published" : "Draft"}
    </button>
  );
}
