"use client";

import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";

interface WriteupContentProps {
  html: string;
}

interface LightboxImage {
  src: string;
  alt: string;
}

const COPY_BUTTON_CLASSES =
  "absolute right-2 top-2 rounded border border-card-border bg-background/85 px-2 py-1 font-mono text-[10px] uppercase tracking-wide text-muted opacity-0 transition-opacity duration-150 hover:text-primary focus-visible:opacity-100 group-hover:opacity-100";

export default function WriteupContent({ html }: WriteupContentProps) {
  const articleRef = useRef<HTMLElement>(null);
  const [lightbox, setLightbox] = useState<LightboxImage | null>(null);

  useEffect(() => {
    const article = articleRef.current;
    if (!article) return;

    const timers = new Set<number>();
    const cleanups: Array<() => void> = [];

    article.querySelectorAll("pre").forEach((pre) => {
      pre.classList.add("group", "relative");

      const button = document.createElement("button");
      button.type = "button";
      button.textContent = "Copy";
      button.className = COPY_BUTTON_CLASSES;
      button.setAttribute("aria-label", "Copy code block");

      const copyCode = async () => {
        const code = pre.querySelector("code")?.textContent ?? pre.textContent ?? "";

        try {
          await navigator.clipboard.writeText(code);
          button.textContent = "Copied";
        } catch {
          button.textContent = "Failed";
        }

        const timer = window.setTimeout(() => {
          button.textContent = "Copy";
          timers.delete(timer);
        }, 1500);
        timers.add(timer);
      };

      button.addEventListener("click", copyCode);
      pre.appendChild(button);

      cleanups.push(() => {
        button.removeEventListener("click", copyCode);
        button.remove();
        pre.classList.remove("group", "relative");
      });
    });

    article.querySelectorAll("img").forEach((img) => {
      const previousTabIndex = img.getAttribute("tabindex");
      const previousRole = img.getAttribute("role");
      const previousLabel = img.getAttribute("aria-label");

      img.classList.add("cursor-zoom-in");
      img.setAttribute("tabindex", "0");
      img.setAttribute("role", "button");
      img.setAttribute("aria-label", img.alt ? `Enlarge: ${img.alt}` : "Enlarge image");

      const openLightbox = () => {
        setLightbox({ src: img.currentSrc || img.src, alt: img.alt });
      };

      const onClick = (event: MouseEvent) => {
        event.preventDefault();
        openLightbox();
      };

      const onKeyDown = (event: KeyboardEvent) => {
        if (event.key !== "Enter" && event.key !== " ") return;
        event.preventDefault();
        openLightbox();
      };

      img.addEventListener("click", onClick);
      img.addEventListener("keydown", onKeyDown);

      cleanups.push(() => {
        img.classList.remove("cursor-zoom-in");
        img.removeEventListener("click", onClick);
        img.removeEventListener("keydown", onKeyDown);

        for (const [attribute, value] of [
          ["tabindex", previousTabIndex],
          ["role", previousRole],
          ["aria-label", previousLabel],
        ] as const) {
          if (value === null) {
            img.removeAttribute(attribute);
          } else {
            img.setAttribute(attribute, value);
          }
        }
      });
    });

    // Mermaid diagram rendering (dynamic, client-side).
    article.querySelectorAll('pre[data-language="mermaid"]').forEach((pre) => {
      const code = pre.querySelector("code")?.textContent ?? pre.textContent ?? "";
      if (!code.trim()) return;

      import("mermaid")
        .then(async ({ default: mermaid }) => {
          mermaid.initialize({
            startOnLoad: false,
            theme: document.documentElement.classList.contains("light") ? "default" : "dark",
          });
          const id = `mermaid-${Math.random().toString(36).slice(2)}`;
          const { svg } = await mermaid.render(id, code);
          const wrapper = document.createElement("div");
          wrapper.className = "mermaid-diagram my-4 overflow-x-auto";
          wrapper.innerHTML = svg;
          pre.replaceWith(wrapper);
        })
        .catch(() => {
          // Keep the code block when rendering fails.
        });
    });

    return () => {
      for (const timer of timers) window.clearTimeout(timer);
      for (const cleanup of cleanups) cleanup();
    };
  }, [html]);

  useEffect(() => {
    if (!lightbox) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setLightbox(null);
    };

    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [lightbox]);

  return (
    <>
      <article
        ref={articleRef}
        className="prose prose-invert max-w-none prose-headings:font-serif prose-headings:font-semibold prose-headings:tracking-tight prose-headings:scroll-mt-24 prose-a:text-primary hover:prose-a:text-accent prose-pre:border prose-pre:border-card-border prose-pre:bg-card prose-code:font-mono prose-code:text-accent prose-code:before:content-none prose-code:after:content-none leading-relaxed text-foreground/90"
        dangerouslySetInnerHTML={{ __html: html }}
      />

      {lightbox && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightbox.alt || "Image preview"}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-background/90 p-4 backdrop-blur-sm"
          onClick={() => setLightbox(null)}
        >
          <button
            type="button"
            onClick={() => setLightbox(null)}
            aria-label="Close preview"
            className="absolute right-4 top-4 rounded border border-card-border bg-card/90 p-2 text-muted transition-colors hover:text-primary"
          >
            <X className="h-5 w-5" />
          </button>

          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={lightbox.src}
            alt={lightbox.alt}
            className="max-h-full max-w-full rounded border border-card-border object-contain"
            onClick={(event) => event.stopPropagation()}
          />
        </div>
      )}
    </>
  );
}
