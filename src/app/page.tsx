import { Hero } from "@/components/Hero";
import { Resume } from "@/components/Resume";
import { Experience } from "@/components/Experience";
import { Projects } from "@/components/Projects";
import { Blog } from "@/components/Blog";
import { GitHubActivity } from "@/components/GitHubActivity";
import { Videos } from "@/components/Videos";
import { AgentSessions } from "@/components/AgentSessions";
import { BeyondKeyboard } from "@/components/BeyondKeyboard";
import { Awards } from "@/components/Awards";
import { XFeed } from "@/components/XFeed";
import { Contact } from "@/components/Contact";

interface BlogPost {
  title: string;
  link: string;
  pubDate: string;
  thumbnail?: string;
  description: string;
  categories: string[];
}

async function fetchRss2JsonPosts(rssUrl: string, limit = 6): Promise<BlogPost[]> {
  try {
    const res = await fetch(
      `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(rssUrl)}`,
      { next: { revalidate: 3600 } }
    );
    if (!res.ok) return [];
    const data = await res.json();
    return (data.items ?? []).slice(0, limit).map((item: Record<string, unknown>) => ({
      title: item.title as string,
      link: item.link as string,
      pubDate: item.pubDate as string,
      thumbnail: item.thumbnail as string | undefined,
      description: ((item.description as string) ?? "").replace(/<[^>]*>/g, "").slice(0, 200),
      categories: (item.categories as string[] | undefined) ?? [],
    }));
  } catch {
    return [];
  }
}

function getMediumPosts() {
  return fetchRss2JsonPosts("https://medium.com/feed/@shraddharao_");
}

function getSubstackPosts() {
  return fetchRss2JsonPosts("https://livedthebook.substack.com/feed");
}

async function getGitHubRepos() {
  try {
    const res = await fetch(
      "https://api.github.com/users/Limeload/repos?sort=stars&per_page=6&type=public",
      {
        headers: {
          Accept: "application/vnd.github.v3+json",
          ...(process.env.GITHUB_TOKEN
            ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` }
            : {}),
        },
        next: { revalidate: 3600 },
      }
    );
    if (!res.ok) return [];
    const data = await res.json();
    return data.map((r: {
      name: string;
      description: string;
      html_url: string;
      stargazers_count: number;
      forks_count: number;
      language?: string;
    }) => ({
      name: r.name,
      description: r.description ?? "",
      url: r.html_url,
      stars: r.stargazers_count,
      forks: r.forks_count,
      language: r.language,
    }));
  } catch {
    return [];
  }
}

export default async function Home() {
  const [mediumPosts, substackPosts, githubRepos] = await Promise.all([
    getMediumPosts(),
    getSubstackPosts(),
    getGitHubRepos(),
  ]);

  return (
    <main>
      <Hero />
      <Resume />
      <Experience />
      <Projects />
      <Blog posts={mediumPosts} substackPosts={substackPosts} />
      <GitHubActivity repos={githubRepos} />
      <Videos />
      <AgentSessions />
      <BeyondKeyboard />
      <Awards />
      <XFeed />
      <Contact />
    </main>
  );
}
