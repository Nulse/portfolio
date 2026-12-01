import { useTranslations } from "next-intl";
import { MotifField } from "@/components/graphics/motif-field";
import { Heading } from "@/components/ui/heading";
import { Label } from "@/components/ui/label";
import { Lede } from "@/components/ui/lede";
import { Section } from "@/components/ui/section";
import { TextLink } from "@/components/ui/text-link";
import { BEHANCE_URL, LINKEDIN_URL } from "@/lib/site";

export function ContactSection() {
  const t = useTranslations("Home");
  const email = t("contact.email");

  return (
    <Section
      id="contact"
      titleId="contact-title"
      tone={1}
      className="relative isolate grid gap-8 py-section"
    >
      <MotifField className="motif motif-contact" seed={4} />
      <Heading as="h2" size="section" id="contact-title" className="reveal">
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
          href={`mailto:${email}`}
          className="link display pb-0 text-2xl lg:text-3xl"
        >
          {email}
        </TextLink>
      </p>
      <ul className="reveal flex gap-8">
        <li>
          <Label>
            <TextLink href={LINKEDIN_URL}>{t("links.linkedin")}</TextLink>
          </Label>
        </li>
        <li>
          <Label>
            <TextLink href={BEHANCE_URL}>{t("links.behance")}</TextLink>
          </Label>
        </li>
      </ul>
    </Section>
  );
}
