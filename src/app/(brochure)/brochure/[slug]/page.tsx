import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PdfViewer from "@/components/PdfViewerClient";
import { BROCHURES, brochureSlugs } from "@/lib/brochures";

// Next 16: params is a Promise
type Params = Promise<{ slug: string }>;

export const dynamicParams = false;

export function generateStaticParams() {
  return brochureSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { slug } = await params;
  const data = BROCHURES[slug];
  if (!data) return {};
  return {
    title: data.title,
    description: data.description ?? `${data.title} — PDF`,
    robots: { index: true, follow: true },
  };
}

export default async function Page({ params }: { params: Params }) {
  const { slug } = await params;
  const data = BROCHURES[slug];
  if (!data) notFound();

  return (
    <main className="mx-auto flex max-w-6xl flex-col gap-3 p-2 sm:p-3 md:p-6">
      <header className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border bg-white p-3 dark:bg-neutral-900">
        <h1 className="text-lg font-semibold md:text-xl">{data.title}</h1>
        <nav className="flex items-center gap-2">
          <a
            href={data.src}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center rounded-xl border px-3 py-2 text-sm hover:bg-neutral-50 dark:hover:bg-neutral-800"
          >
            Open
          </a>
          <a
            href={data.src}
            download={data.downloadFilename ?? undefined}
            className="inline-flex items-center rounded-xl border px-3 py-2 text-sm hover:bg-neutral-50 dark:hover:bg-neutral-800"
          >
            Download
          </a>
        </nav>
      </header>

      <div className="h-[calc(100vh-12rem)] min-h-[60vh]">
        <PdfViewer src={data.src} title={data.title} />
      </div>

      <p className="text-xs text-neutral-500">
        On some mobile browsers (iOS), if the preview doesn’t load, use{" "}
        <span className="font-medium">Open</span> or{" "}
        <span className="font-medium">Download</span>.
      </p>
    </main>
  );
}
