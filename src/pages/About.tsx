import Layout from "@/components/Layout";

import { ArrowRight } from "lucide-react";

const About = () => {
  return (
    <Layout>
      <section className="border-b border-border bg-[#fbfbf8]">
        <div className="container mx-auto max-w-6xl px-6 pb-20 pt-36">
          <p className="mb-5 font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
            About
          </p>
          <h1 className="max-w-5xl text-5xl font-semibold leading-[0.98] tracking-tight text-[#053f31] md:text-7xl">
            Technology grounded in the real world.
          </h1>
          <p className="mt-7 max-w-2xl text-xl leading-relaxed text-muted-foreground">
            Silken Reason is an independent technology company exploring the relationship between intelligence, experience and reality.
          </p>
          <p className="mt-6 max-w-2xl text-xl leading-relaxed text-muted-foreground">We believe experience is both how intelligence learns and what technology should enrich.</p>
          <p className="mt-6 max-w-2xl text-xl leading-relaxed text-muted-foreground">Our work spans applied research, intelligent systems and emerging technologies that help us understand, interact with and experience the world in new ways.
          </p>
        </div>
      </section>

      <section className="border-b border-border">
        <div className="container mx-auto max-w-6xl px-6 py-20">
          <div className="grid border-y border-border md:grid-cols-3">
          <article className="border-b border-border p-6 md:border-b-0 md:border-r">
            <p className="mb-16 font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">Research</p>
            <h2 className="text-2xl font-semibold leading-tight tracking-tight text-foreground">
              <a href="https://akiln.silkenreason.com/">Akiln explores how robots and AI agents learn from real experiments. ↗</a>
            </h2>
          </article>
          <article className="border-b border-border p-6 md:border-b-0 md:border-r">
            <p className="mb-16 font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">Products</p>
            <h2 className="text-2xl font-semibold leading-tight tracking-tight text-foreground">
              <a href="/veyra">Veyra helps engineers investigate unexpected machine behavior. ↗</a>
            </h2>
          </article>
          <article className="p-6">
            <p className="mb-16 font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">Conversations</p>
            <h2 className="text-2xl font-semibold leading-tight tracking-tight text-foreground">
              Conversations with people working where intelligence, uncertainty and action meet.
            </h2>
          </article>
          </div>
        </div>
      </section>

      <section>
        <div className="container mx-auto flex max-w-6xl flex-col gap-8 px-6 py-20 md:flex-row md:items-end md:justify-between">
          <p className="max-w-3xl text-2xl font-semibold leading-tight tracking-tight text-foreground md:text-4xl">
            Our projects may evolve. Our starting point remains the same: the real world.
          </p>
          <a
            href="https://akiln.silkenreason.com/"
            className="inline-flex w-fit items-center gap-1.5 rounded-full bg-foreground px-5 py-3 text-[13px] font-medium text-background transition-colors hover:bg-foreground/90"
          >
            Explore Akiln <ArrowRight size={14} />
          </a>
        </div>
      </section>
    </Layout>
  );
};

export default About;
