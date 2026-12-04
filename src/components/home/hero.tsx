import { useTranslations } from "next-intl";
import { Portrait } from "@/components/home/portrait";
import { LargeBreak } from "@/components/large-break";
import { ActionLink } from "@/components/ui/action-link";
import { Section } from "@/components/ui/section";
import { TextLink } from "@/components/ui/text-link";

export function Hero() {
  const t = useTranslations("Home.hero");

  return (
    <Section
      id="top"
      titleId="hero-title"
      tone={1}
      className="page-grid relative items-end gap-y-10 pt-26 pb-fluid-lg lg:min-h-svh lg:pt-24"
    >
      <div className="relative z-2 col-span-full grid justify-items-start lg:col-span-7">
        <h1
          id="hero-title"
          className="mb-fluid-xs animate-rise font-label text-label uppercase"
        >
          <span className="sr-only">{t("name")}, </span>
          {t("role")}{" "}
          <span className="mx-[0.25em] font-bold text-accent">·</span>{" "}
          {t("roleFront")}
        </h1>
        <p className="animate-rise [animation-delay:var(--stagger)]">
          <span className="display block text-4xl text-balance">
            {t.rich("taglineLead", {
              line: () => <br className="max-lg:hidden" />,
            })}
          </span>{" "}
          <span className="mt-fluid-xs block max-w-[52ch] text-base text-pretty lg:text-balance">
            {t.rich("taglineTail", { line: LargeBreak })}
          </span>
        </p>
        <p className="mt-fluid-sm flex animate-rise flex-wrap items-center gap-x-8 gap-y-4 lg:gap-x-14 font-medium [animation-delay:calc(var(--stagger)*2)]">
          <ActionLink href="#agents" direction="down">
            {t("ctaProjects")}
          </ActionLink>
          <TextLink href="#contact">{t("ctaContact")}</TextLink>
        </p>
      </div>
      <Portrait
        alt={t("portraitAlt")}
        className="col-span-full col-start-3 lg:col-start-8"
      />
    </Section>
  );
}
