import { getAllLogSlugs, getLogBySlug } from "@/lib/markdown";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import { Badge } from "@/components/atoms/Badge";
import Link from "next/link";
import { Button } from "@/components/atoms/Button";

// This is required in Next.js 15 App Router if we want params typed correctly for generateMetadata
type Params = Promise<{ slug: string }>;

export async function generateMetadata({ params }: { params: Params }) {
  const { slug } = await params;
  const log = getLogBySlug(slug);

  if (!log) {
    return { title: "Log Not Found" };
  }

  return {
    title: `${log.frontmatter.title} | My Portfolio`,
    description: log.frontmatter.description,
  };
}

export async function generateStaticParams() {
  const slugs = getAllLogSlugs();
  return slugs.map((slug) => ({
    slug: slug,
  }));
}

export default async function LogPost({ params }: { params: Params }) {
  const { slug } = await params;
  const log = getLogBySlug(slug);

  if (!log) {
    notFound();
  }

  return (
    <article className="max-w-3xl mx-auto animate-fade-in pb-20">
      <div className="mb-12 space-y-6">
        <Link href="/logs" className="inline-block opacity-70 hover:opacity-100 hover:text-primary transition-colors text-sm mb-4">
          &larr; Back to all logs
        </Link>
        <h1 className="text-4xl md:text-5xl font-bold font-outfit text-transparent bg-clip-text bg-gradient-to-r from-white to-white/70">
          {log.frontmatter.title}
        </h1>
        <div className="flex flex-col sm:flex-row sm:items-center gap-4 text-sm opacity-80">
          <time className="font-mono bg-white/10 px-3 py-1 rounded-md">{log.frontmatter.date}</time>
          <div className="flex flex-wrap gap-2">
            {log.frontmatter.tags.map(tag => (
              <Badge key={tag} variant="default">{tag}</Badge>
            ))}
          </div>
        </div>
      </div>

      <div className="prose prose-invert prose-lg max-w-none prose-headings:font-outfit prose-a:text-primary hover:prose-a:text-primary-dark prose-img:rounded-xl prose-img:shadow-lg prose-pre:bg-black/40 prose-pre:border prose-pre:border-white/10 glass-panel border-none bg-black/20 p-8 md:p-12">
        <ReactMarkdown>{log.content}</ReactMarkdown>
      </div>

      <div className="mt-16 flex justify-center">
        <Link href="/logs">
          <Button variant="secondary">Read More Logs</Button>
        </Link>
      </div>
    </article>
  );
}
