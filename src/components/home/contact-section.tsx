import { useTranslations } from "next-intl";
import { MotifField } from "@/components/graphics/motif-field";
import { Heading } from "@/components/ui/heading";
import { Label } from "@/components/ui/label";
import { Lede } from "@/components/ui/lede";
import { Section } from "@/components/ui/section";
import { TextLink } from "@/components/ui/text-link";
import { LEGAL } from "@/lib/pages";
import { EMAIL, LINKS } from "@/lib/site";

export function ContactSection() {
  const t = useTranslations("Home");

  return (
    <Section
      id="contact"
      titleId="contact-title"
      tone={1}
      className="relative isolate grid gap-8 pt-section pb-fluid-lg lg:pb-section"
    >
      <MotifField className="motif motif-side max-lg:-top-[2%]" seed={4} />
      <Heading as="h2" size="section" id="contact-title">
        {t("contact.title")}
      </Heading>
      <Lede className="reveal whitespace-pre-line lg:max-w-[29ch]">
        {t("contact.lead")}
      </Lede>
      <p className="reveal max-w-[46ch] text-balance whitespace-pre-line">
        {t("contact.body")}
      </p>
      <p className="reveal">
        {/* At this size, the usual distance to the line looks too large. */}
        <TextLink
          href={`mailto:${EMAIL}`}
          className="link display pb-0 text-3xl"
        >
          <BreakableEmail />
        </TextLink>
      </p>
      <ul className="reveal flex flex-wrap items-baseline gap-x-8 gap-y-4">
        <li>
          <Label>
            <TextLink href={LINKS.linkedin}>{t("links.linkedin")}</TextLink>
          </Label>
        </li>
        <li>
          <Label>
            <TextLink href={LINKS.github}>{t("links.github")}</TextLink>
          </Label>
        </li>
        <li>
          <Label>
            <TextLink href={LINKS.behance}>{t("links.behance")}</TextLink>
          </Label>
        </li>
        {/* On a phone, on its own line, as far from the links as the links from
            the address. */}
        <li className="max-lg:mt-4 max-lg:basis-full lg:ml-auto">
          <TextLink
            href={LEGAL.path}
            className="text-xs text-muted hover:text-ink hover:underline"
          >
            {t("links.legal")}
          </TextLink>
        </li>
      </ul>
    </Section>
  );
}

// At this size, on a screen narrowed by a large zoom, the address goes onto
// two lines after the @ instead of running past the edge.
function BreakableEmail() {
  const [name, domain] = EMAIL.split("@");
  return (
    <>
      {name}@<wbr />
      {domain}
    </>
  );
}
