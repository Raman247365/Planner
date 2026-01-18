"use client";

import { newId, nowIso } from "@/lib/ids";
import type { StoredImage } from "@/lib/types";

async function fileToDataUrl(file: File): Promise<string> {
  return await new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error("Failed to read file"));
    reader.readAsDataURL(file);
  });
}

export function ImagePicker(props: {
  label: string;
  multiple?: boolean;
  onAdd: (images: StoredImage[]) => void;
}) {
  return (
    <label className="block">
      <div className="mb-2 text-sm text-white/70">{props.label}</div>
      <input
        type="file"
        accept="image/*"
        multiple={props.multiple}
        className="block w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-white file:mr-3 file:rounded-lg file:border-0 file:bg-white/10 file:px-3 file:py-1.5 file:text-sm file:text-white/90 hover:border-white/20"
        onChange={async (e) => {
          const files = Array.from(e.target.files ?? []);
          if (files.length === 0) return;

          const now = nowIso();
          const images: StoredImage[] = [];
          for (const f of files) {
            const dataUrl = await fileToDataUrl(f);
            images.push({
              id: newId(),
              name: f.name,
              type: f.type,
              dataUrl,
              createdAt: now,
            });
          }

          props.onAdd(images);
          e.currentTarget.value = "";
        }}
      />
    </label>
  );
}
