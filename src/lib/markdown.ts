import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { LogFrontmatter } from '@/types';

const contentDirectory = path.join(process.cwd(), 'src/content/logs');

export interface Log {
  slug: string;
  frontmatter: LogFrontmatter;
  content: string;
}

export function getAllLogSlugs(): string[] {
  if (!fs.existsSync(contentDirectory)) {
    return [];
  }
  const fileNames = fs.readdirSync(contentDirectory);
  return fileNames
    .filter((fileName) => fileName.endsWith('.mdx') || fileName.endsWith('.md'))
    .map((fileName) => fileName.replace(/\.mdx?$/, ''));
}

export function getLogBySlug(slug: string): Log | null {
  try {
    let fullPath = path.join(contentDirectory, `${slug}.mdx`);
    if (!fs.existsSync(fullPath)) {
      fullPath = path.join(contentDirectory, `${slug}.md`);
    }
    
    if (!fs.existsSync(fullPath)) {
      return null;
    }

    const fileContents = fs.readFileSync(fullPath, 'utf8');
    const { data, content } = matter(fileContents);

    return {
      slug,
      frontmatter: data as LogFrontmatter,
      content,
    };
  } catch (error) {
    console.error(`Error reading log for slug: ${slug}`, error);
    return null;
  }
}

export function getAllLogs(): Log[] {
  const slugs = getAllLogSlugs();
  const logs = slugs
    .map((slug) => getLogBySlug(slug))
    .filter((log): log is Log => log !== null)
    .sort((a, b) => {
      if (a.frontmatter.date < b.frontmatter.date) {
        return 1;
      } else {
        return -1;
      }
    });
  return logs;
}
