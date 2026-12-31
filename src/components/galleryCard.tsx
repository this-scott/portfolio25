import Image, { type StaticImageData } from "next/image";
import Markdown from "react-markdown";
import { InfoCard, LinkText } from "./infoCard";

export type GalleryLink = {
  text: string;
  src: string;
  prefix?: string;
};

export type GalleryImage = {
  src: StaticImageData;
  alt: string;
  wrapperClassName?: string;
  className?: string;
};

export type GalleryMedia =
  | { type: "iframe"; src: string; title?: string }
  | { type: "images"; images: GalleryImage[] }
  | { type: "placeholder"; label?: string };

export type GalleryCardProps = {
  title: string;
  subtitle: string;
  text: string[];
  media?: GalleryMedia;
  links?: GalleryLink[];
};

function renderLink(link: GalleryLink, i: number) {
  return link.prefix ? (
    <span key={i}>
      {link.prefix}
      <LinkText text={link.text} src={link.src} />
    </span>
  ) : (
    <LinkText key={i} text={link.text} src={link.src} />
  );
}

export function GalleryCard({
  title,
  subtitle,
  text,
  media,
  links = [],
}: GalleryCardProps) {
  if (!media) {
    return (
      <ProjectIndexItem
        title={title}
        subtitle={subtitle}
        text={text}
        links={links}
      />
    );
  }

  return (
    <div className="flex flex-wrap flex-row w-full h-auto items-start">
      <div className="w-full lg:w-3/5">
        {media.type === "iframe" && (
          <iframe
            className="w-full aspect-video rounded-sm"
            src={media.src}
            title={media.title ?? `${title} preview`}
            allowFullScreen
          />
        )}
        {media.type === "images" && (
          <div className="rounded-lg p-2 bg-[#faf8f4] shadow-[0_8px_24px_rgba(110,51,32,0.15)] flex flex-row gap-2 items-center">
            {media.images.map((image, i) => (
              <div
                key={i}
                className={image.wrapperClassName ?? "flex-1"}
              >
                <Image
                  className={
                    image.className ?? "w-full h-auto object-contain rounded-sm"
                  }
                  src={image.src}
                  alt={image.alt}
                />
              </div>
            ))}
          </div>
        )}
        {media.type === "placeholder" && (
          <div className="rounded-lg p-2 bg-[#faf8f4] shadow-[0_8px_24px_rgba(110,51,32,0.15)]">
            <div className="w-full aspect-video rounded-sm bg-[#ece7df] flex items-center justify-center px-6 text-center text-[#171717] text-lg">
              {media.label ?? "Project media coming soon"}
            </div>
          </div>
        )}
      </div>
      <div className="w-full lg:w-2/5 md:pl-5 pt-6">
        <InfoCard
          title={title}
          subtitle={subtitle}
          text={text}
          extra={[]}
        />
        {links.length > 0 && (
          <div className="ml-6 pt-3 flex flex-wrap gap-x-5 gap-y-1 text-lg">
            {links.map(renderLink)}
          </div>
        )}
      </div>
    </div>
  );
}

export function ProjectIndexItem({
  title,
  subtitle,
  text,
  links = [],
  className = "",
}: Omit<GalleryCardProps, "media"> & { className?: string }) {
  return (
    <article
      className={`border-t border-[#171717]/15 pt-6 flex flex-col gap-1 ${className}`}
    >
      <h3 className="font-bold text-2xl sm:text-3xl text-[#171717]">{title}</h3>
      <p className="font-bold text-xl text-[#171717] whitespace-pre-line">
        {subtitle}
      </p>
      {text.length > 0 && (
        <ul className="list-disc ml-6 text-lg pt-1 space-y-1">
          {text.map((item, i) => (
            <li key={i}>
              <Markdown components={{ p: "span" }}>{item}</Markdown>
            </li>
          ))}
        </ul>
      )}
      {links.length > 0 && (
        <div className="ml-6 flex flex-wrap gap-x-5 gap-y-1 pt-3 text-lg">
          {links.map(renderLink)}
        </div>
      )}
    </article>
  );
}
