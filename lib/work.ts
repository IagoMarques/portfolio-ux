import fs from 'node:fs/promises';
import path from 'node:path';
import { compileMDX } from 'next-mdx-remote/rsc';
import type { ReactElement } from 'react';
import { En, Pt } from '@/components/LangText';

// Texto bilíngue: uma string igual nos dois idiomas, ou { en, pt }
export type Bi = string | { en: string; pt: string };

export type Outcome = { value?: Bi; title?: Bi; label: Bi };
export type MapItem = { title: Bi; detail?: Bi };
// Mapa do sistema: a sequência do dado (flow) e a base comum que todos usam (base)
export type SystemMap = { flow: MapItem[]; base?: MapItem[]; caption?: Bi };
export type Decision = { title: Bi; chose: Bi; rejected: Bi; why: Bi };
export type CaseImage = { src?: string; caption?: Bi };
export type CaseBlock = { step?: Bi; title: Bi; how: Bi; image?: CaseImage; result: Bi };

export type ProjectMeta = {
  slug: string;
  title: Bi;
  summary?: Bi; // uma frase: problema e solução
  eyebrow?: Bi; // rótulo acima do título: domínio · restrição
  problem?: Bi;
  solution?: Bi;
  platforms?: Bi;
  scope?: Bi;
  metrics?: { value: string; label: Bi }[]; // fatos de escala conferíveis nas telas
  note?: Bi; // nota de sigilo própria do case
  process?: MapItem[]; // "Como funciona": as etapas do caminho do dado
  impact?: { title: Bi; text: Bi; points?: MapItem[] }; // bloco de impacto no negócio, antes de "Também neste projeto"
  extras?: MapItem[]; // "Também neste projeto": frentes de trabalho complementares, uma linha cada
  blocks?: CaseBlock[]; // cada bloco: ganho, como o design resolveu, tela, resultado
  tags?: Bi[]; // escopo e restrições em etiquetas (plataformas, idiomas, norma)
  domain: Bi;
  role: Bi;
  team?: Bi;
  timeline?: Bi;
  client: Bi; // descrito pelo setor quando o cliente é confidencial
  year: string;
  color: string;
  initial?: string;
  order: number;
  cover?: string;
  outcomes?: Outcome[];
  decisions?: Decision[];
  systemMap?: SystemMap; // quando existe, substitui a imagem principal
  images?: CaseImage[];
  reflection?: Bi;
  confidential?: boolean; // mostra o aviso de telas reconstruídas
  draft?: boolean; // true = não aparece no site (nem na home, nem como página)
  pdf?: string;
  next?: string;
};

// Versão em inglês de um texto bilíngue (para metadados e textos alternativos)
export function en(v?: Bi): string {
  if (v == null) return '';
  return typeof v === 'string' ? v : v.en;
}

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

async function allSlugs(): Promise<string[]> {
  const files = await fs.readdir(DIR);
  return files.filter((f) => f.endsWith('.mdx')).map((f) => f.replace(/\.mdx$/, ''));
}

// Só os cases publicados (sem draft: true)
export async function getSlugs(): Promise<string[]> {
  return (await getProjects()).map((p) => p.slug);
}

export async function getProjects(): Promise<ProjectMeta[]> {
  const slugs = await allSlugs();
  const all = await Promise.all(slugs.map(async (s) => (await readOne(s)).meta));
  return all.filter((p) => !p.draft).sort((a, b) => a.order - b.order);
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
  return p.initial ?? en(p.title).replace(/[^\p{L}\p{N}]/gu, '').charAt(0).toUpperCase() ?? '?';
}
