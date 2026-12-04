import { useTranslations } from "next-intl";
import { Label } from "@/components/ui/label";
import { TextLink } from "@/components/ui/text-link";
import { EMAIL, LINKS } from "@/lib/site";

// The foot of the menu on small screens: how to reach me, from any page.
export function MenuLinks() {
  const t = useTranslations("Home");

  return (
    <div className="grid gap-4">
      <p>
        <TextLink
          href={`mailto:${EMAIL}`}
          className="link display pb-0 text-xl"
        >
          {EMAIL}
        </TextLink>
      </p>
      <ul className="flex flex-wrap gap-x-8 gap-y-3">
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
      </ul>
    </div>
  );
}
