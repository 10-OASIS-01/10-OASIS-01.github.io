import { ArrowUpRight } from "lucide-react";
import Navigation from "@/components/layout/Navigation";
import Footer from "@/components/layout/Footer";
import {
  blogMetadata as blogPosts,
  blogConfig,
} from "@/features/blog/metadata";
import { formatBlogDate } from "@/features/blog/utils";
import { usePageMetadata } from "@/lib/usePageMetadata";

const SITE_URL = "https://10-oasis-01.github.io";
const APPLICATION_COACH_URL =
  "https://10-oasis-01.github.io/cs-phd-application-coach/";

export default function Blog() {
  usePageMetadata({
    title: "Blog | Yibin (Leon) Liu",
    description: blogConfig.description,
    canonical: `${SITE_URL}/blog/`,
  });
  return (
    <div className="site-page">
      <Navigation />
      <main id="main-content" className="site-shell blog-index">
        <header className="blog-heading">
          <h1>Blog</h1>
          <p>{blogConfig.description}</p>
        </header>
        <div className="blog-layout">
          <section className="blog-posts" aria-labelledby="articles-title">
            <h2 id="articles-title">Articles</h2>
            {[...blogPosts]
              .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
              .map((post) => (
                <article className="blog-entry" key={post.id}>
                  <div className="blog-entry-content">
                    <div className="entry-meta">
                      <time dateTime={post.publishedAt}>
                        {formatBlogDate(post.publishedAt)}
                      </time>
                      <span>{post.readTime}</span>
                    </div>
                    <h3>
                      <a href={`/blog/${post.slug}/`}>
                        {post.title}{" "}
                        <ArrowUpRight size={15} aria-hidden="true" />
                      </a>
                    </h3>
                    <p className="entry-excerpt">
                      {post.subtitle || post.excerpt}
                    </p>
                    <ul className="plain-tags" aria-label="Topics">
                      {post.tags.map((tag) => (
                        <li key={tag}>{tag}</li>
                      ))}
                    </ul>
                  </div>
                  <img
                    className="blog-entry-image"
                    src={
                      post.ogImage === "/assets/long-journey.jpg"
                        ? "/assets/optimized/long-journey-640.webp"
                        : post.ogImage
                    }
                    width="180"
                    height="120"
                    alt=""
                    decoding="async"
                  />
                </article>
              ))}
            {blogPosts.length === 0 && (
              <p className="entry-excerpt">No articles yet.</p>
            )}
          </section>
          <aside className="blog-resources" aria-labelledby="resources-title">
            <h2 id="resources-title">Resources</h2>
            <article className="resource-card">
              <p className="eyebrow">NEW PROJECT</p>
              <h3>CS PhD Application Coach</h3>
              <p>
                A practical system for research fit, requirements, statements,
                letters, interviews, and offers.
              </p>
              <p className="resource-meta">
                Open source. Built for Codex, Claude Code, and Notion workflows.
              </p>
              <a
                href={APPLICATION_COACH_URL}
                className="text-link inline-link"
                target="_blank"
                rel="noopener noreferrer"
              >
                Open project <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </article>
            <a href="/" className="resource-home">
              About Leon <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </aside>
        </div>
      </main>
      <Footer />
    </div>
  );
}
