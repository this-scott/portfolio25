import Image, { type StaticImageData } from "next/image";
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
  media: GalleryMedia;
  links?: GalleryLink[];
};

export function GalleryCard({
  title,
  subtitle,
  text,
  media,
  links = [],
}: GalleryCardProps) {
  const extras = links.map((link, i) =>
    link.prefix ? (
      <span key={i}>
        {link.prefix}
        <LinkText text={link.text} src={link.src} />
      </span>
    ) : (
      <LinkText key={i} text={link.text} src={link.src} />
    )
  );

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
            <div className="w-full aspect-video rounded-sm bg-[#ece7df] flex items-center justify-center px-6 text-center text-[#171717]/60 text-lg">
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
          extra={extras}
        />
      </div>
    </div>
  );
}
