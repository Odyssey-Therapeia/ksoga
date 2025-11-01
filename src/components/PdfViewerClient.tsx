"use client";

import dynamic from "next/dynamic";

type Props = { src: string; title?: string };

const Inner = dynamic(() => import("./PdfViewer"), {
  ssr: false,
  loading: () => (
    <div className="grid h-full place-items-center rounded-xl border">
      <span className="text-sm text-neutral-500">Loading PDF…</span>
    </div>
  ),
});

export default function PdfViewerClient(props: Props) {
  return <Inner {...props} />;
}
