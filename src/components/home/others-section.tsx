import { useTranslations } from "next-intl";
import centreSudVideo from "@/assets/others/centre-sud.mp4";
import centreSud from "@/assets/others/centre-sud.webp";
import centreSudAv1 from "@/assets/others/centre-sud-av1.mp4";
import centreSudRoute from "@/assets/others/centre-sud-route.webp";
import centreSudWelcome from "@/assets/others/centre-sud-welcome.webp";
import inandfi from "@/assets/others/inandfi.webp";
import inandfiCalculator from "@/assets/others/inandfi-calculator.webp";
import inandfiForm from "@/assets/others/inandfi-form.webp";
import lusset from "@/assets/others/lusset.webp";
import lussetRenewals from "@/assets/others/lusset-renewals.webp";
import lussetSearch from "@/assets/others/lusset-search.webp";
import villaVideo from "@/assets/others/villa.mp4";
import villa from "@/assets/others/villa.webp";
import villaAv1 from "@/assets/others/villa-av1.mp4";
import {
  type OtherProject,
  OtherProjects,
} from "@/components/home/other-projects";
import type { Media } from "@/components/media/types";
import { Heading } from "@/components/ui/heading";
import { Section } from "@/components/ui/section";
import { TextLink } from "@/components/ui/text-link";
import { type ExternalLink, LINKS } from "@/lib/site";

type ProjectSpec = {
  key: "inandfi" | "villa" | "lusset" | "centreSud";
  steps: readonly ("design" | "build")[];
  link?: { href: ExternalLink; label: "others.inandfi.link" };
  // Screens of the project, or a loop of it in use, with their alternative
  // texts.
  images: readonly { media: Media; alt: `others.${string}` }[];
};

// Each project with the steps it covers, and a page to see it when it is
// still online.
const PROJECTS = [
  {
    key: "inandfi",
    steps: ["design", "build"],
    link: { href: LINKS.inandfi, label: "others.inandfi.link" },
    images: [
      { media: inandfi, alt: "others.inandfi.alt" },
      { media: inandfiForm, alt: "others.inandfi.altForm" },
      { media: inandfiCalculator, alt: "others.inandfi.altCalculator" },
    ],
  },
  {
    key: "villa",
    steps: ["design", "build"],
    images: [
      {
        media: { ...villa, video: villaVideo, av1: villaAv1 },
        alt: "others.villa.alt",
      },
    ],
  },
  {
    key: "lusset",
    steps: ["design", "build"],
    images: [
      { media: lusset, alt: "others.lusset.alt" },
      { media: lussetRenewals, alt: "others.lusset.altRenewals" },
      { media: lussetSearch, alt: "others.lusset.altSearch" },
    ],
  },
  {
    key: "centreSud",
    steps: ["build"],
    images: [
      {
        media: { ...centreSud, video: centreSudVideo, av1: centreSudAv1 },
        alt: "others.centreSud.alt",
      },
      { media: centreSudWelcome, alt: "others.centreSud.altWelcome" },
      { media: centreSudRoute, alt: "others.centreSud.altRoute" },
    ],
  },
] as const satisfies readonly ProjectSpec[];

export function OthersSection() {
  const t = useTranslations("Home");
  const media = useTranslations("Media");
  const projects: OtherProject[] = PROJECTS.map(
    ({ key, steps, images, ...rest }) => ({
      id: key,
      label: steps.map((step) => t(`steps.${step}.label`)).join(" · "),
      project: t(`others.${key}.project`),
      meta: t(`others.${key}.meta`),
      body: t(`others.${key}.body`),
      link: "link" in rest && (
        <TextLink href={rest.link.href}>{t(rest.link.label)}</TextLink>
      ),
      // The number of screens under the first one: the others are seen
      // enlarged.
      images: images.map((image, index) => ({
        media: image.media,
        alt: t(image.alt),
        caption:
          index === 0 && images.length > 1
            ? media("count", { count: images.length })
            : undefined,
      })),
    }),
  );

  return (
    <Section
      id="others"
      titleId="others-title"
      tone={1}
      className="grid gap-fluid-md py-section"
    >
      <Heading as="h2" size="section" id="others-title">
        {t("others.title")}
      </Heading>
      <OtherProjects
        projects={projects}
        placeholder={t("steps.placeholder")}
        labels={{
          open: media("open"),
          close: media("close"),
          previous: media("previous"),
          next: media("next"),
          play: media("play"),
          pause: media("pause"),
        }}
      />
    </Section>
  );
}
