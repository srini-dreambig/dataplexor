import Image from "next/image";
import Link from "next/link";
import { Arrow, Container, Label, buttonClasses } from "@/components/ui";
import { getIndustries, getProducts, getSolutions } from "@/lib/sitecontent";
import { photoFor } from "@/lib/photos";
import { PART_COUNT, partFor, storySequence } from "@/lib/story";

/**
 * Closing band on every page: a photograph and a short hand-off to the
 * next page in reading order, so the site can be read front to back.
 */
export async function StoryNext({ path }: { path: string }) {
  const [solutions, products, industries] = await Promise.all([
    getSolutions(),
    getProducts(),
    getIndustries(),
  ]);
  const seq = storySequence(solutions, products, industries);
  const index = seq.findIndex((p) => p.href === path);
  const next = index >= 0 ? seq[index + 1] : undefined;
  if (!next) return null;

  const photo = photoFor(next.href);
  const part = partFor(next.href);
  const button = buttonClasses("primary");

  return (
    <section className="border-t border-rule bg-white">
      <Link href={next.href} className="group block">
        <Container className="grid gap-x-12 gap-y-8 py-14 lg:grid-cols-12 lg:items-center lg:py-16">
          <div className="relative aspect-[16/9] overflow-hidden bg-sand-deep lg:col-span-5">
            <Image
              src={photo.src}
              alt=""
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className={`object-cover transition-transform duration-500 group-hover:scale-[1.03] ${photo.render ? "" : "photo"}`}
            />
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <Label rule={false}>
              Next · Part {String(part.n).padStart(2, "0")} of {String(PART_COUNT).padStart(2, "0")} · {part.name}
            </Label>
            <p className="display display-2 mt-6 group-hover:text-brand">{next.title}</p>
            <p className="mt-5 max-w-xl text-[18px] leading-relaxed text-ink-soft">{next.blurb}</p>
            <span className={`mt-8 ${button.base}`}>
              <span>Continue</span>
              <span className={button.box} aria-hidden>
                <Arrow />
              </span>
            </span>
          </div>
        </Container>
      </Link>
    </section>
  );
}
