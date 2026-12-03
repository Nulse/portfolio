import { useTranslations } from "next-intl";
import centreSudVideo from "@/assets/others/centre-sud.mp4";
import centreSud from "@/assets/others/centre-sud.webp";
import centreSudAv1 from "@/assets/others/centre-sud-av1.mp4";
import inandfi from "@/assets/others/inandfi.webp";
import lusset from "@/assets/others/lusset.webp";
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

// Each project with the steps it covers, and a page to see it when it is
// still online.
const PROJECTS: {
  key: "inandfi" | "villa" | "lusset" | "centreSud";
  steps: ("design" | "build")[];
  link?: { href: ExternalLink; label: "others.inandfi.link" };
  // A screen of the project, or a loop of it in use.
  image?: {
    media: Media;
    alt:
      | "others.inandfi.alt"
      | "others.villa.alt"
      | "others.lusset.alt"
      | "others.centreSud.alt";
  };
}[] = [
  {
    key: "inandfi",
    steps: ["design", "build"],
    link: { href: LINKS.inandfi, label: "others.inandfi.link" },
    image: { media: inandfi, alt: "others.inandfi.alt" },
  },
  {
    key: "villa",
    steps: ["design", "build"],
    image: {
      media: { ...villa, video: villaVideo, av1: villaAv1 },
      alt: "others.villa.alt",
    },
  },
  {
    key: "lusset",
    steps: ["design", "build"],
    image: { media: lusset, alt: "others.lusset.alt" },
  },
  {
    key: "centreSud",
    steps: ["build"],
    image: {
      media: { ...centreSud, video: centreSudVideo, av1: centreSudAv1 },
      alt: "others.centreSud.alt",
    },
  },
];

export function OthersSection() {
  const t = useTranslations("Home");
  const media = useTranslations("Media");
  const projects: OtherProject[] = PROJECTS.map(
    ({ key, steps, link, image }) => ({
      id: key,
      label: steps.map((step) => t(`steps.${step}.label`)).join(" · "),
      project: t(`others.${key}.project`),
      meta: t(`others.${key}.meta`),
      body: t(`others.${key}.body`),
      link: link && <TextLink href={link.href}>{t(link.label)}</TextLink>,
      image: image && { media: image.media, alt: t(image.alt) },
    }),
  );

  return (
    <Section
      id="others"
      titleId="others-title"
      tone={2}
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
