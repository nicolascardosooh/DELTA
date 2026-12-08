import { site } from "@/lib/site";

type GoogleMapsProps = {
  className?: string;
  heightClass?: string;
};

export default function GoogleMaps({ className = "", heightClass = "h-64" }: GoogleMapsProps) {
  return (
    <div className={`hairline w-full overflow-hidden rounded-3xl bg-night-2 ${heightClass} ${className}`}>
      <iframe
        title={`Mapa — ${site.address.full}`}
        src={site.address.mapsEmbed}
        className="h-full w-full border-0"
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </div>
  );
}
