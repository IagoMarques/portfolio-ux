import fs from 'node:fs/promises';
import path from 'node:path';
import { compileMDX } from 'next-mdx-remote/rsc';
import type { ReactElement } from 'react';
import { En, Pt } from '@/components/LangText';

export type ProjectMeta = {
  slug: string;
  title: string;
  discipline: string;
  year: string;
  client: string;
  services: string;
  color: string;
  initial?: string;
  order: number;
  cover?: string;
  images?: string[];
  caseStudyUrl?: string;
  next?: string;
};

const DIR = path.join(process.cwd(), 'content', 'work');

async function readOne(slug: string) {
  const source = await fs.readFile(path.join(DIR, `${slug}.mdx`), 'utf8');
  const { content, frontmatter } = await compileMDX<Omit<ProjectMeta, 'slug'>>({
    source,
    options: { parseFrontmatter: true },
    components: { En, Pt },
  });
  return { meta: { ...frontmatter, slug } as ProjectMeta, content: content as ReactElement };
}

export async function getSlugs(): Promise<string[]> {
  const files = await fs.readdir(DIR);
  return files.filter((f) => f.endsWith('.mdx')).map((f) => f.replace(/\.mdx$/, ''));
}

export async function getProjects(): Promise<ProjectMeta[]> {
  const slugs = await getSlugs();
  const all = await Promise.all(slugs.map(async (s) => (await readOne(s)).meta));
  return all.sort((a, b) => a.order - b.order);
}

export async function getProject(slug: string) {
  const slugs = await getSlugs();
  if (!slugs.includes(slug)) return null;
  const project = await readOne(slug);
  const list = await getProjects();
  const i = list.findIndex((p) => p.slug === slug);
  const next =
    list.find((p) => p.slug === project.meta.next) ?? list[(i + 1) % list.length];
  return { ...project, next: next && next.slug !== slug ? next : null };
}

export function initialOf(p: ProjectMeta) {
  return p.initial ?? p.title.replace(/[^\p{L}\p{N}]/gu, '').charAt(0).toUpperCase() ?? '?';
}
