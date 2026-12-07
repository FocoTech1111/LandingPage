import Image from "next/image";
import { teamPhotos } from "@/content/site";

export function TeamGallery() {
  if (teamPhotos.length === 0) {
    return (
      <div className="grid aspect-[4/3] place-content-center rounded-2xl border border-dashed border-[#a0aca4] bg-[#e4ebe5] p-6 text-center text-[#3f5949]">
        <p className="font-semibold">Fotos da equipe em breve</p>
      </div>
    );
  }

  return (
    <div className="grid gap-5">
      {teamPhotos.map((photo) => (
        <figure key={photo.src}>
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-[#e4ebe5]">
            <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 768px) 46vw, 100vw" className="object-cover" />
          </div>
          <figcaption className="mt-2 text-sm text-[#45594d]">{photo.caption}</figcaption>
        </figure>
      ))}
    </div>
  );
}
