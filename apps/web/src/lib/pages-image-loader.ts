// Used only for the GitHub Pages build: next/image doesn't add basePath to local images when
// they aren't optimized, so add it here. Remote URLs pass through unchanged.
export default function pagesImageLoader({ src }: { src: string; width: number; quality?: number }) {
  return src.startsWith("/") ? `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${src}` : src;
}
