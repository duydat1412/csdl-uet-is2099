interface StudyHubBrandProps {
  compactInDock?: boolean;
}

export function StudyHubBrand({ compactInDock = false }: StudyHubBrandProps) {
  const assetBase = `${import.meta.env.BASE_URL}branding/`;

  return (
    <picture className={compactInDock ? 'studyhub-brand studyhub-brand--dock' : 'studyhub-brand'}>
      {compactInDock && (
        <source media="(max-width: 1279px)" srcSet={`${assetBase}studyhub-favicon.png`} />
      )}
      <img src={`${assetBase}studyhub-logo.webp`} width={488} height={93} alt="STUDYHUB" />
    </picture>
  );
}
