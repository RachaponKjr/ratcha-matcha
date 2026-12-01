import Image from "next/image";
import { notFound } from "next/navigation";
import { CurtainHero } from "@/components/hero/curtain-hero";
import Navbar from "@/components/layout/navbar";
import { isLocale } from "@/lib/i18n/config";
import { getMessages } from "@/lib/i18n/messages";
import localFont from "next/font/local";
import { cn } from "cn";

const ratchaBrand = localFont({
  src: "../../public/font/SaintAndSocial-MA23P.otf",
  weight: "400",
  style: "normal",
  display: "swap",
});
export default async function Home({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const { matchaRoute, matchaHeadline, matchaDescription, scrollHint } =
    getMessages(locale);

  return (
    <main className="flex-1">
      <CurtainHero
        curtainContent={
          <div className="relative isolate grid h-full w-full place-items-center overflow-hidden px-6 py-16 text-center">
            <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 aspect-square w-[min(100vw,100dvh)] -translate-x-1/2 -translate-y-1/2 opacity-40 md:left-[4%] md:w-[min(76vw,105dvh)] md:translate-x-0">
              <Image
                src="/hero/japan-thailand-sketch.webp"
                alt=""
                fill
                loading="eager"
                sizes="(min-width: 768px) 76vw, 100vw"
                className="object-contain"
              />
              <span className="absolute left-[80%] top-[24%] -translate-x-1/2 text-nowrap text-base italic text-black sm:text-2xl">
                {matchaRoute.japan}
              </span>
              <span className="absolute left-[18%] top-[78%] -translate-x-1/2 text-nowrap text-base italic text-black sm:text-2xl">
                {matchaRoute.thailand}
              </span>
            </div>

            <div className="[text-shadow:0_1px_6px_#f7f5ec,0_0_16px_#f7f5ec]">
              <p className="mb-3 font-sans text-[0.66rem] tracking-[0.22em]">
                {matchaRoute.japan} → {matchaRoute.thailand}
              </p>
              <p
                className={cn(
                  ratchaBrand.className,
                  "text-[clamp(2.6rem,11vw,10rem)] leading-[0.9] uppercase",
                )}
              >
                Ratcha Matcha
              </p>
              <p className="mt-4 text-lg leading-snug md:text-2xl">
                {matchaHeadline}
              </p>
              <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed md:text-base">
                {matchaDescription}
              </p>
            </div>
            <p className="absolute bottom-6 flex items-center gap-2 text-xs md:bottom-8">
              {scrollHint} <span aria-hidden="true">↓</span>
            </p>
          </div>
        }
      >
        <Navbar />
      </CurtainHero>
    </main>
  );
}
