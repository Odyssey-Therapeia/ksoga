// app/page.tsx
import Image from "next/image";

export const metadata = {
  title: "QR Hub",
  description: "Quick scan links",
};

const items = [
  { title: "Brochure 1", img: "/qr-brochure1.jpeg", bg: "bg-blue-50" },
  { title: "Brochure 2", img: "/qr-brochure2.jpeg", bg: "bg-blue-100" },
  { title: "Lead Form", img: "/leadformqr.jpeg", bg: "bg-blue-200" },
];

export default function Page() {
  return (
    <main className="mx-auto max-w-6xl p-4 sm:p-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map(({ title, img, bg }) => (
          <div key={title} className={`${bg} rounded-2xl border p-4 sm:p-6`}>
            <div className="relative mx-auto w-full max-w-sm">
              <Image
                src={img}
                alt={`${title} QR code`}
                width={800}
                height={800}
                className="h-auto w-full rounded-xl border bg-white"
                priority
              />
            </div>
            <div className="mt-3 text-center">
              <h2 className="text-base font-semibold text-black">{title}</h2>
              <p className="text-sm text-black">Scan with your camera</p>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
