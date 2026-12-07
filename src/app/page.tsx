import { InterestForm } from "@/components/interest-form";
import { SiteHeader } from "@/components/site-header";
import { TeamGallery } from "@/components/team-gallery";
import { approach, site } from "@/content/site";

export default function Home() {
  return (
    <>
      <SiteHeader />

      <main id="inicio" tabIndex={-1}>
        <section className="bg-[#142e24] text-[#f5f7f3]">
          <div className="mx-auto max-w-6xl px-6 py-20 sm:py-28 lg:py-32">
            <h1 className="max-w-4xl text-5xl leading-[0.98] font-bold tracking-[-0.065em] sm:text-7xl lg:text-[5.5rem]">
              Software para <span className="text-[#c8ef9a]">rotinas financeiras.</span>
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-[#d0e0d5] sm:text-xl">
              Criamos ferramentas para equipes que lidam com pagamentos, recebimentos e controles financeiros no dia a dia.
            </p>
            <a href="#produtos" className="mt-8 inline-block rounded-full bg-[#c8ef9a] px-6 py-3.5 font-bold text-[#142e24] hover:bg-[#dbf6ba]">
              Conheça nossos produtos
            </a>
          </div>
        </section>

        <section id="equipe" tabIndex={-1} aria-labelledby="equipe-titulo" className="mx-auto grid max-w-6xl items-center gap-9 px-6 py-16 md:grid-cols-2 md:gap-16 md:py-24">
          <div>
            <h2 id="equipe-titulo" className="text-4xl font-bold tracking-tight sm:text-5xl">Quem somos</h2>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-[#45594d]">
              Somos a FocoTech, uma equipe que desenvolve sistemas com foco inicial em finanças. Queremos transformar tarefas que tomam tempo e geram retrabalho em processos mais fáceis de acompanhar.
            </p>
          </div>
          <TeamGallery />
        </section>

        <section id="processo" tabIndex={-1} aria-labelledby="processo-titulo" className="border-y border-[#d6dfd8] bg-[#eaf0ea]">
          <div className="mx-auto max-w-6xl px-6 py-16 md:py-24">
            <h2 id="processo-titulo" className="text-4xl font-bold tracking-tight sm:text-5xl">Como trabalhamos</h2>
            <ul className="mt-9 grid gap-5 md:grid-cols-3">
              {approach.map((step) => (
                <li key={step.title} className="rounded-2xl border border-[#d6dfd8] bg-[#f5f7f3] p-7">
                  <h3 className="text-xl font-bold">{step.title}</h3>
                  <p className="mt-3 leading-relaxed text-[#45594d]">{step.description}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="produtos" tabIndex={-1} aria-labelledby="produtos-titulo" className="mx-auto grid max-w-6xl items-start gap-9 px-6 py-16 md:grid-cols-2 md:gap-16 md:py-24">
          <div>
            <h2 id="produtos-titulo" className="text-4xl font-bold tracking-tight sm:text-5xl">Produtos</h2>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-[#45594d]">
              Estamos preparando nossas primeiras soluções para rotinas financeiras. Deixe seu contato para conversar com a nossa equipe sobre o que estamos desenvolvendo.
            </p>
          </div>
          <InterestForm />
        </section>
      </main>

      <footer className="border-t border-[#d6dfd8]">
        <div className="mx-auto max-w-6xl px-6 py-7 text-sm font-semibold">{site.name}</div>
      </footer>
    </>
  );
}
