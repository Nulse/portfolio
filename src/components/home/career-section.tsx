import { useTranslations } from "next-intl";
import { ActionLink } from "@/components/ui/action-link";
import { Heading } from "@/components/ui/heading";
import { DetailList } from "@/components/ui/rows";
import { Section } from "@/components/ui/section";
import { EMAIL } from "@/lib/site";

type CareerItem = {
  label: string;
  lead: string;
  name: string;
  detail: string;
};

export function CareerSection() {
  const t = useTranslations("Home");
  const subject = encodeURIComponent(t("career.cvSubject"));

  return (
    <Section
      titleId="career-title"
      tone={1}
      className="grid gap-fluid-md pt-section"
    >
      <Heading as="h2" size="title" id="career-title" className="reveal">
        {t("career.title")}
      </Heading>
      <DetailList rows={t.raw("career.items") as CareerItem[]} />
      <p className="page-grid">
        <ActionLink
          href={`mailto:${EMAIL}?subject=${subject}`}
          className="col-span-full justify-self-start lg:col-start-4"
        >
          {t("career.cv")}
        </ActionLink>
      </p>
    </Section>
  );
}
