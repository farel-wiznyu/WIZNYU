import Image from "next/image";
import { ArrowUpRight } from "@/components/icons";
import type { Project } from "@/lib/projects";

type ProjectCardProps = {
  project: Project;
};

export function ProjectCard({ project }: ProjectCardProps) {
  const gallery = project.gallery ?? [];
  const detailImages = gallery.slice(0, 2);
  const processImages = gallery.slice(2);
  const processNote = processImages[0]?.caption;

  return (
    <article className="group border-t border-line py-10 first:border-t-0 md:py-14">
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
        <p className="label label-bone">{project.record}</p>
        <span aria-hidden="true" className="hidden h-px w-8 bg-line sm:block" />
        <p className="label">{project.year ?? "YEAR / PENDING"}</p>
        <span aria-hidden="true" className="hidden h-px w-8 bg-line sm:block" />
        <p className="label">{project.category ?? "CATEGORY / PENDING"}</p>
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-12 md:items-end">
        <h3 className="display text-[clamp(2.75rem,6vw,6rem)] leading-[0.92] tracking-[-0.04em] md:col-span-8">
          {project.title}
        </h3>
        {project.href ? (
          <div className="md:col-span-4 md:justify-self-end">
            <a
              className="text-link"
              href={project.href}
              rel="noopener noreferrer"
              target="_blank"
            >
              OPEN RECORD <ArrowUpRight className="h-3 w-3" />
            </a>
          </div>
        ) : null}
      </div>

      <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-10">
        <div className="min-w-0 lg:col-span-7 lg:flex lg:flex-col lg:justify-between">
          <dl className="border-t border-line">
            <div className="grid grid-cols-12 items-baseline gap-4 border-b border-line py-4">
              <dt className="label col-span-5 md:col-span-4">01 / ROLE</dt>
              <dd className="col-span-7 text-sm leading-relaxed text-bone md:col-span-8">
                {project.role ?? "PENDING"}
              </dd>
            </div>
            <div className="grid grid-cols-12 items-baseline gap-4 border-b border-line py-4">
              <dt className="label col-span-5 md:col-span-4">02 / STACK</dt>
              <dd className="col-span-7 text-sm leading-relaxed text-bone md:col-span-8">
                {project.stack.length > 0
                  ? project.stack.join(" / ")
                  : "PENDING"}
              </dd>
            </div>
          </dl>

          <div className="mt-8 lg:mt-0">
            <p className="label label-bone">SUMMARY</p>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ash">
              {project.summary}
            </p>
          </div>

          {processNote ? (
            <div className="mt-8 lg:mt-0">
              <p className="label label-bone">PROCESS / NOTE</p>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ash">
                {processNote}
              </p>
            </div>
          ) : null}

          {project.outcome ? (
            <div className="mt-8 border border-line bg-surface/40 p-5 lg:mt-0">
              <p className="label label-bone">STATUS / PROTOTYPE</p>
              <p className="mt-3 text-sm leading-relaxed text-ash">
                {project.outcome}
              </p>
            </div>
          ) : null}
        </div>

        <div className="min-w-0 lg:col-span-5">
          {gallery.length > 0 ? (
            <div>
              <div
                className={`grid grid-cols-1 gap-4 ${
                  detailImages.length > 1 ? "sm:grid-cols-2" : ""
                }`}
              >
                {detailImages.map((image) => (
                  <figure key={image.src}>
                    <div className="img-frame relative aspect-[4/3] overflow-hidden">
                      <Image
                        alt={image.alt}
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.008]"
                        fill
                        sizes="(min-width: 1024px) 22vw, (min-width: 640px) 45vw, 100vw"
                        src={image.src}
                      />
                    </div>
                    <figcaption className="mt-2">
                      <span className="label label-bone">{image.label}</span>
                      {image.caption ? (
                        <span className="mt-1 block text-xs leading-relaxed text-ash">
                          {image.caption}
                        </span>
                      ) : null}
                    </figcaption>
                  </figure>
                ))}
              </div>

              {processImages.map((image) => (
                <figure className="mt-5" key={image.src}>
                  <div className="img-frame relative aspect-[16/9] overflow-hidden">
                    <Image
                      alt={image.alt}
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.008]"
                      fill
                      sizes="(min-width: 1024px) 40vw, 100vw"
                      src={image.src}
                    />
                  </div>
                  <figcaption className="mt-2">
                    <span className="label label-bone">{image.label}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          ) : project.cover ? (
            <div className="img-frame relative aspect-[16/9] overflow-hidden">
              <Image
                alt={project.coverAlt ?? project.title}
                className="object-cover"
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                src={project.cover}
              />
            </div>
          ) : null}
        </div>
      </div>
    </article>
  );
}
