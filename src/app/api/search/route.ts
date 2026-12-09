import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import {
  FALLBACK_PRACTICE_AREAS,
  FALLBACK_RESOURCES,
} from '@/lib/fallback-public-data';

export async function GET(req: NextRequest) {
  const q = req.nextUrl.searchParams.get('q')?.trim() || '';
  if (!q || q.length < 2) {
    return NextResponse.json({ results: [] });
  }

  const lower = q.toLowerCase();
  const fallbackSearch = () => ({
    practiceAreas: FALLBACK_PRACTICE_AREAS.filter(
      (p) =>
        p.titleEn.toLowerCase().includes(lower) ||
        p.titleTe.toLowerCase().includes(lower) ||
        p.summaryEn.toLowerCase().includes(lower)
    )
      .slice(0, 6)
      .map((p) => ({
        slug: p.slug,
        titleEn: p.titleEn,
        titleTe: p.titleTe,
        summaryEn: p.summaryEn,
      })),
    resources: FALLBACK_RESOURCES.filter(
      (r) =>
        r.titleEn.toLowerCase().includes(lower) ||
        r.titleTe.toLowerCase().includes(lower) ||
        r.descriptionEn.toLowerCase().includes(lower)
    )
      .slice(0, 6)
      .map((r) => ({
        slug: r.slug,
        titleEn: r.titleEn,
        titleTe: r.titleTe,
        externalUrl: r.externalUrl,
      })),
    articles: [],
  });

  if (!process.env.DATABASE_URL) {
    return NextResponse.json(fallbackSearch());
  }

  try {
    const [practiceAreas, resources, articles] = await Promise.all([
      prisma.practiceArea.findMany({
        where: {
          publicationStatus: 'APPROVED',
          isVerifiedPractice: true,
          OR: [
            { titleEn: { contains: q, mode: 'insensitive' } },
            { titleTe: { contains: q, mode: 'insensitive' } },
            { summaryEn: { contains: q, mode: 'insensitive' } },
          ],
        },
        take: 6,
      }),
      prisma.legalResource.findMany({
        where: {
          publicationStatus: 'APPROVED',
          OR: [
            { titleEn: { contains: q, mode: 'insensitive' } },
            { titleTe: { contains: q, mode: 'insensitive' } },
            { descriptionEn: { contains: q, mode: 'insensitive' } },
          ],
        },
        take: 6,
      }),
      prisma.legalArticle.findMany({
        where: {
          publicationStatus: 'APPROVED',
          OR: [
            { titleEn: { contains: q, mode: 'insensitive' } },
            { titleTe: { contains: q, mode: 'insensitive' } },
            { excerptEn: { contains: q, mode: 'insensitive' } },
          ],
        },
        take: 6,
      }),
    ]);

    return NextResponse.json({
      practiceAreas: practiceAreas.map((p) => ({
        slug: p.slug,
        titleEn: p.titleEn,
        titleTe: p.titleTe,
        summaryEn: p.summaryEn,
      })),
      resources: resources.map((r) => ({
        slug: r.slug,
        titleEn: r.titleEn,
        titleTe: r.titleTe,
        externalUrl: r.externalUrl,
      })),
      articles: articles.map((a) => ({
        slug: a.slug,
        titleEn: a.titleEn,
        titleTe: a.titleTe,
        category: a.category,
      })),
    });
  } catch {
    return NextResponse.json(fallbackSearch());
  }
}
