import { SafariPlaceholderFrame } from "@/features/works-preview/components/works-preview-placeholders";
import { WorksPreviewMeta } from "@/features/works-preview/components/works-preview-meta";
import type { WorksPreviewFeature } from "@/features/works-preview/data";
import { cn } from "@/utils/cn";

export function WorksPreviewMediaFirstRow({
  feature,
}: {
  feature: WorksPreviewFeature;
}) {
  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,1.78fr)_minmax(320px,0.9fr)] lg:items-center lg:gap-16">
      <SafariPlaceholderFrame
        href={feature.meta.primaryLink.href}
        titleId={feature.meta.primaryLink.href}
        imageSrc={feature.previewImageSrc}
        url={feature.url}
      />

      <div className={cn("lg:self-center", feature.metaClassName)}>
        <WorksPreviewMeta {...feature.meta} />
      </div>
    </div>
  );
}

export function WorksPreviewMetaFirstRow({
  feature,
}: {
  feature: WorksPreviewFeature;
}) {
  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(320px,0.85fr)_minmax(0,1.45fr)] lg:items-center lg:gap-16">
      <div className={feature.metaClassName}>
        <WorksPreviewMeta {...feature.meta} />
      </div>

      <SafariPlaceholderFrame
        className={feature.mediaClassName}
        href={feature.meta.primaryLink.href}
        titleId={feature.meta.primaryLink.href}
        imageSrc={feature.previewImageSrc}
        url={feature.url}
      />
    </div>
  );
}

export function WorksPreviewStackedColumnFeature({
  feature,
  className,
}: {
  feature: WorksPreviewFeature;
  className?: string;
}) {
  return (
    <div className={cn("grid content-start gap-7", className)}>
      <SafariPlaceholderFrame
        className={feature.mediaClassName}
        href={feature.meta.primaryLink.href}
        titleId={feature.meta.primaryLink.href}
        imageSrc={feature.previewImageSrc}
        url={feature.url}
      />

      <div className={feature.metaClassName}>
        <WorksPreviewMeta {...feature.meta} />
      </div>
    </div>
  );
}
