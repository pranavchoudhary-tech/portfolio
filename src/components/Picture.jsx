// AVIF with a JPEG fallback. src has no extension, e.g. /work/spendlens.
// width/height only reserve the aspect ratio so the layout doesn't shift.
export default function Picture({ src, alt, width, height, loading = 'lazy', className = '' }) {
  return (
    <picture>
      <source srcSet={`${src}.avif`} type="image/avif" />
      <img
        src={`${src}.jpg`}
        alt={alt}
        width={width}
        height={height}
        loading={loading}
        decoding="async"
        className={`block h-auto w-full ${className}`}
      />
    </picture>
  )
}
