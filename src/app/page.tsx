import { ArrowUpRight, Database, Mail, Monitor, Server, Wrench } from "lucide-react";
import { siteConfig } from "@/config/site";
import { projects, skillGroups, type SkillGroup } from "@/data/portfolio";
import { Section } from "@/components/section";
import { GithubIcon, LinkedinIcon } from "@/components/icons";
import { TechIcon } from "@/components/tech-icon";

const skillIcons: Record<SkillGroup["icon"], typeof Monitor> = {
  frontend: Monitor,
  backend: Server,
  database: Database,
  tools: Wrench,
};

export default function Home() {
  return (
    <>
      {/* Hero: el único <h1> de la página (importante para SEO) */}
      <section className="relative isolate overflow-hidden border-b border-border/60">
        {/* Fondo decorativo según el tema: --hero-bg se define en globals.css
            (public/hero-bg-light.svg y public/hero-bg.svg) */}
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-20 bg-(image:--hero-bg) bg-cover bg-center"
        />
        {/* Degradado para asegurar contraste del texto y fundir con el resto de la página */}
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-linear-to-b from-background/20 via-background/40 to-background"
        />
        <div className="mx-auto flex min-h-[calc(85svh-4rem)] max-w-5xl flex-col justify-center gap-6 px-6 py-24">
          <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
            {siteConfig.name}
          </h1>
          <p className="text-2xl text-muted sm:text-3xl">{siteConfig.role}</p>
          <p className="max-w-2xl text-lg leading-relaxed text-muted">
            Construyo aplicaciones web completas, desde la interfaz hasta la API y la base de
            datos, con foco en rendimiento, accesibilidad y SEO.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href="#proyectos"
              className="rounded-md bg-accent px-5 py-2.5 text-sm font-medium text-background transition-opacity hover:opacity-90"
            >
              Ver proyectos
            </a>
            <a
              href="#contacto"
              className="rounded-md border border-border bg-background/40 px-5 py-2.5 text-sm font-medium backdrop-blur transition-colors hover:border-accent hover:text-accent"
            >
              Contactar
            </a>
          </div>
        </div>
      </section>

      <Section id="sobre-mi" eyebrow="01" title="Sobre mí">
        {/* TODO: escribe tu historia, experiencia y qué tipo de proyectos buscas */}
        <div className="max-w-3xl space-y-4 text-lg leading-relaxed text-muted">
          <p>
            Soy desarrollador Full Stack con experiencia en TypeScript, React, Next.js y
            Node.js. Me gusta transformar ideas en productos rápidos, mantenibles y fáciles de
            encontrar en buscadores.
          </p>
          <p>
            Actualmente busco nuevas oportunidades donde aportar tanto en frontend como en
            backend.
          </p>
        </div>
      </Section>

      <Section id="habilidades" eyebrow="02" title="Habilidades">
        <div className="grid gap-4 sm:grid-cols-2">
          {skillGroups.map((group) => {
            const Icon = skillIcons[group.icon];
            return (
              <div key={group.title} className="rounded-lg border border-border bg-surface p-6">
                <h3 className="mb-4 flex items-center gap-2 font-semibold">
                  <Icon className="size-5 text-accent" aria-hidden="true" />
                  {group.title}
                </h3>
                <ul className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-3 py-1.5 font-mono text-xs text-muted transition-colors hover:border-accent/60 hover:text-foreground"
                    >
                      <TechIcon name={item} />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </Section>

      <Section id="proyectos" eyebrow="03" title="Proyectos">
        <ul className="grid gap-4 md:grid-cols-2">
          {projects.map((project) => (
            <li key={project.title}>
              <article className="flex h-full flex-col rounded-lg border border-border bg-surface p-6 transition-colors hover:border-accent/60">
                <h3 className="mb-2 text-lg font-semibold">{project.title}</h3>
                <p className="mb-4 flex-1 text-muted">{project.description}</p>
                <ul className="mb-4 flex flex-wrap gap-x-4 gap-y-2" aria-label="Tecnologías">
                  {project.tags.map((tag) => (
                    <li key={tag} className="inline-flex items-center gap-1.5 font-mono text-xs text-accent">
                      <TechIcon name={tag} className="size-3.5" />
                      {tag}
                    </li>
                  ))}
                </ul>
                <div className="flex gap-4 text-sm">
                  {project.repo && (
                    <a
                      href={project.repo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-muted transition-colors hover:text-foreground"
                    >
                      <GithubIcon className="size-4" />
                      Código
                      <span className="sr-only"> de {project.title}</span>
                    </a>
                  )}
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-muted transition-colors hover:text-foreground"
                    >
                      Demo
                      <span className="sr-only"> de {project.title}</span>
                      <ArrowUpRight className="size-4" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </article>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="contacto" eyebrow="04" title="Contacto">
        <p className="mb-8 max-w-2xl text-lg text-muted">
          ¿Tienes un proyecto o una oportunidad laboral? Escríbeme y te respondo lo antes
          posible.
        </p>
        <div className="flex flex-wrap gap-3">
          <a
            href={`mailto:${siteConfig.links.email}`}
            className="inline-flex items-center gap-2 rounded-md bg-accent px-5 py-2.5 text-sm font-medium text-background transition-opacity hover:opacity-90"
          >
            <Mail className="size-4" aria-hidden="true" />
            Enviar email
          </a>
          <a
            href={siteConfig.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-md border border-border px-5 py-2.5 text-sm font-medium transition-colors hover:border-accent hover:text-accent"
          >
            <LinkedinIcon className="size-4" />
            LinkedIn
          </a>
          <a
            href={siteConfig.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-md border border-border px-5 py-2.5 text-sm font-medium transition-colors hover:border-accent hover:text-accent"
          >
            <GithubIcon className="size-4" />
            GitHub
          </a>
        </div>
      </Section>
    </>
  );
}
