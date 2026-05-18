import Image from "next/image";
import { MapPin, Clock } from "lucide-react";
import { projects } from "@/data";
import { Reveal } from "@/components/ui/Reveal";

export function ProjectsSection() {
  return (
    <section
      id="projekty"
      aria-labelledby="projects-heading"
      className="bg-sand-100 section-py"
    >
      <div className="container-site">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between mb-12">
          <div>
            <Reveal>
              <p className="eyebrow mb-3">Realizované projekty</p>
            </Reveal>
            <Reveal delay={80}>
              <h2
                id="projects-heading"
                className="font-serif text-display-lg text-ink"
              >
                Naše{" "}
                <em className="text-accent not-italic">práce mluví</em>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={120}>
            <p className="text-ink-muted max-w-sm">
              Fotodokumentace z dokončených projektů. Rádi sdílíme reference pro konkrétní typ práce.
            </p>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <Reveal key={project.id} delay={i * 80}>
              <article className="card-hover overflow-hidden group">
                {/* Image */}
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={project.imageUrl}
                    alt={`${project.title} — ${project.location}`}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3">
                    <span className="inline-block px-3 py-1 bg-ink/80 backdrop-blur-sm text-white text-xs font-semibold rounded-full">
                      {project.category}
                    </span>
                  </div>
                  <div className="absolute top-3 right-3">
                    <span className="inline-block px-3 py-1 bg-accent text-white text-xs font-semibold rounded-full">
                      {project.year}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5">
                  <h3 className="font-semibold text-ink mb-2">{project.title}</h3>
                  <p className="text-sm text-ink-muted mb-4 leading-relaxed">
                    {project.description}
                  </p>
                  <div className="flex items-center gap-4 text-xs text-ink-subtle">
                    <span className="flex items-center gap-1.5">
                      <MapPin size={13} aria-hidden="true" />
                      {project.location}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Clock size={13} aria-hidden="true" />
                      {project.duration}
                    </span>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
