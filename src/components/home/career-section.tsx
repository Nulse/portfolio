import { useTranslations } from "next-intl";
import { ActionLink } from "@/components/ui/action-link";
import { Heading } from "@/components/ui/heading";
import { TextList, TextRow } from "@/components/ui/rows";
import { Section } from "@/components/ui/section";

type CareerItem = { years: string; body: string };

export function CareerSection() {
  const t = useTranslations("Home");
  const items = t.raw("career.items") as CareerItem[];
  const subject = encodeURIComponent(t("career.cvSubject"));

  return (
    <Section
      titleId="career-title"
      tone={2}
      className="grid gap-fluid-md pt-section"
    >
      <Heading as="h2" size="title" id="career-title" className="reveal">
        {t("career.title")}
      </Heading>
      <TextList>
        {items.map(({ years, body }) => (
          <TextRow key={body} label={years}>
            {body}
          </TextRow>
        ))}
      </TextList>
      <p className="page-grid">
        <ActionLink
          href={`mailto:${t("contact.email")}?subject=${subject}`}
          className="col-span-full justify-self-start lg:col-start-4"
        >
          {t("career.cv")}
        </ActionLink>
      </p>
    </Section>
  );
}
