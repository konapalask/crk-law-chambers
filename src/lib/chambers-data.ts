import { prisma } from './db';
import {
  FALLBACK_ADVOCATES,
  FALLBACK_ARTICLES,
  FALLBACK_CONFIG,
  FALLBACK_PRACTICE_AREAS,
  FALLBACK_RESOURCES,
} from './fallback-public-data';

function hasDatabaseUrl(): boolean {
  return Boolean(process.env.DATABASE_URL && process.env.DATABASE_URL.trim().length > 0);
}

export async function getPublicChambersData() {
  if (!hasDatabaseUrl()) {
    return {
      config: FALLBACK_CONFIG,
      advocates: FALLBACK_ADVOCATES,
      practiceAreas: FALLBACK_PRACTICE_AREAS,
      articles: FALLBACK_ARTICLES,
      resources: FALLBACK_RESOURCES,
    };
  }

  try {
    const [config, advocates, practiceAreas, articles, resources] = await Promise.all([
      prisma.chambersConfig.findUnique({ where: { id: 'default' } }),
      prisma.advocate.findMany({
        where: { publicationStatus: 'APPROVED' },
        orderBy: [{ isPrimary: 'desc' }, { displayOrder: 'asc' }],
      }),
      prisma.practiceArea.findMany({
        where: { publicationStatus: 'APPROVED', isVerifiedPractice: true },
        orderBy: { displayOrder: 'asc' },
      }),
      prisma.legalArticle.findMany({
        where: { publicationStatus: 'APPROVED' },
        orderBy: [{ isFeatured: 'desc' }, { publishedAt: 'desc' }],
      }),
      prisma.legalResource.findMany({
        where: { publicationStatus: 'APPROVED' },
        orderBy: { displayOrder: 'asc' },
      }),
    ]);

    return {
      config: config ?? FALLBACK_CONFIG,
      advocates: advocates.length > 0 ? advocates : FALLBACK_ADVOCATES,
      practiceAreas: practiceAreas.length > 0 ? practiceAreas : FALLBACK_PRACTICE_AREAS,
      articles,
      resources: resources.length > 0 ? resources : FALLBACK_RESOURCES,
    };
  } catch (err) {
    console.warn('[chambers-data-fallback]', err instanceof Error ? err.message : err);
    return {
      config: FALLBACK_CONFIG,
      advocates: FALLBACK_ADVOCATES,
      practiceAreas: FALLBACK_PRACTICE_AREAS,
      articles: FALLBACK_ARTICLES,
      resources: FALLBACK_RESOURCES,
    };
  }
}

export async function getApprovedAdvocateBySlug(slug: string) {
  if (!hasDatabaseUrl()) {
    return FALLBACK_ADVOCATES.find((a) => a.slug === slug) ?? null;
  }
  try {
    return await prisma.advocate.findFirst({
      where: { slug, publicationStatus: 'APPROVED' },
    });
  } catch {
    return FALLBACK_ADVOCATES.find((a) => a.slug === slug) ?? null;
  }
}

export async function getApprovedPracticeAreaBySlug(slug: string) {
  if (!hasDatabaseUrl()) {
    return FALLBACK_PRACTICE_AREAS.find((p) => p.slug === slug) ?? null;
  }
  try {
    return await prisma.practiceArea.findFirst({
      where: { slug, publicationStatus: 'APPROVED', isVerifiedPractice: true },
    });
  } catch {
    return FALLBACK_PRACTICE_AREAS.find((p) => p.slug === slug) ?? null;
  }
}

export async function getApprovedArticleBySlug(slug: string) {
  if (!hasDatabaseUrl()) {
    return FALLBACK_ARTICLES.find((a) => a.slug === slug) ?? null;
  }
  try {
    return await prisma.legalArticle.findFirst({
      where: { slug, publicationStatus: 'APPROVED' },
    });
  } catch {
    return null;
  }
}

export async function getApprovedResourceBySlug(slug: string) {
  if (!hasDatabaseUrl()) {
    return FALLBACK_RESOURCES.find((r) => r.slug === slug) ?? null;
  }
  try {
    return await prisma.legalResource.findFirst({
      where: { slug, publicationStatus: 'APPROVED' },
    });
  } catch {
    return FALLBACK_RESOURCES.find((r) => r.slug === slug) ?? null;
  }
}
