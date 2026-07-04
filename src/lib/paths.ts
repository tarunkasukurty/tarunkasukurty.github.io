export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL || "/";
  const normalizedBase = base.endsWith("/") ? base : `${base}/`;
  const cleanPath = path.replace(/^\/+/, "");

  if (!cleanPath) {
    return normalizedBase;
  }

  if (normalizedBase === "/") {
    return `/${cleanPath}`;
  }

  return `${normalizedBase}${cleanPath}`;
}

export function caseStudySlug(id: string): string {
  return id.replace(/\.mdx?$/, "");
}

export function caseStudyHref(id: string): string {
  return `/case-studies/${caseStudySlug(id)}/`;
}
