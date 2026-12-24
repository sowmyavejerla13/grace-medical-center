import { Icon } from "./icons";

const photoLabels = ["Centre exterior", "Reception", "Examination facilities"];

export function PhotoGalleryPlaceholders() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {photoLabels.map((label) => (
        <figure
          className="overflow-hidden rounded-2xl border border-dashed border-[#bcd3c4] bg-white"
          key={label}
        >
          <div
            aria-label={`Illustration of a ${label.toLowerCase()} area`}
            className="soft-grid flex aspect-[4/3] flex-col items-center justify-center bg-[#edf5f0] px-5 text-center"
            role="img"
          >
            <Icon className="h-9 w-9 text-brand" name="location" />
            <span className="display-font mt-3 font-bold text-brand-dark">{label}</span>
            <span className="mt-1 text-xs text-[#66796d]">Illustration</span>
          </div>
          <figcaption className="px-4 py-3 text-xs font-medium text-[#52665b]">
            Illustration · {label}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

export function VideoPlaceholder() {
  return (
    <div
      aria-label="Decorative illustration representing a centre walkthrough"
      className="soft-grid flex aspect-video flex-col items-center justify-center rounded-2xl border border-dashed border-[#bcd3c4] bg-[#edf5f0] px-5 text-center"
      role="img"
    >
      <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-brand">
        <Icon className="h-7 w-7" name="play" />
      </span>
      <p className="display-font mt-4 font-bold text-brand-dark">Centre walkthrough</p>
      <p className="mt-1 text-sm text-[#66796d]">Illustration</p>
    </div>
  );
}
