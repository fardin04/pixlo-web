"use client";
import { useState } from "react";
import { CldUploadWidget } from "next-cloudinary";
import { img } from "@/lib/work";

// Media URLs, one per line. "Upload" sends files to Cloudinary (signed by the admin-only `sign` route) and adds their URLs;
// pasting any https link works too.
export default function MediaField({ name, label, hint, value, sign, multiple = false, video = false }: {
  name: string; label: string; hint?: string; value: string[]; sign: string; multiple?: boolean; video?: boolean;
}) {
  const [text, setText] = useState(value.join("\n"));
  const urls = text.split("\n").map((s) => s.trim()).filter(Boolean);
  const add = (u: string) => setText((t) => (multiple ? [...t.split("\n").filter((s) => s.trim()), u].join("\n") : u));

  return (
    <div className="adm-field full">
      <span>{label} {hint && <small>{hint}</small>}</span>
      {urls.length > 0 && (
        <div className="adm-media">
          {urls.map((u) => (
            <figure key={u}>
              {video ? <video src={u} muted playsInline preload="metadata" /> : <img src={img(u, 240)} alt="" />}
              <button type="button" onClick={() => setText(urls.filter((x) => x !== u).join("\n"))} aria-label="Remove">×</button>
            </figure>
          ))}
        </div>
      )}
      <textarea name={name} rows={multiple ? 3 : 1} value={text} onChange={(e) => setText(e.target.value)} placeholder="Upload, or paste a link" aria-label={label} />
      <CldUploadWidget
        signatureEndpoint={sign}
        options={{
          multiple, maxFiles: multiple ? 20 : 1, folder: "pixlo/works", sources: ["local", "url"],
          resourceType: video ? "video" : "image",
          clientAllowedFormats: video ? ["mp4", "mov", "webm"] : ["jpg", "jpeg", "png", "webp", "avif"],
          maxFileSize: video ? 100_000_000 : 10_000_000, // Cloudinary free-plan limits
        }}
        onSuccess={(r) => typeof r.info === "object" && r.info?.secure_url && add(r.info.secure_url)}
      >
        {({ open }) => (
          <button type="button" className="btn btn-ghost btn-sm adm-upload" onClick={() => open()}>
            {video ? "Upload video" : multiple ? "Upload images" : "Upload image"}
          </button>
        )}
      </CldUploadWidget>
    </div>
  );
}
