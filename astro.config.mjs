import { defineConfig } from 'astro/config';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { unified } from '@astrojs/markdown-remark';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import serviceWorker from "astrojs-service-worker";
import mermaid from 'astro-mermaid';
import { rehypeBlogImages } from './src/plugins/rehype-blog-images.js';
import playformCompress from "@playform/compress";

const projectRoot = path.dirname(fileURLToPath(import.meta.url));
const blogDir = path.join(projectRoot, 'src/content/blog');

function getBlogLastmodByPath() {
  const map = new Map();

  for (const file of fs.readdirSync(blogDir)) {
    if (!file.endsWith('.md')) continue;

    const content = fs.readFileSync(path.join(blogDir, file), 'utf8');
    const slug = file.replace(/\.md$/, '');
    const pubDate = content.match(/^pubDate:\s*(.+)$/m)?.[1]?.trim();
    const updatedDate = content.match(/^updatedDate:\s*(.+)$/m)?.[1]?.trim();
    const dateValue = updatedDate ?? pubDate;

    if (!dateValue) continue;

    map.set(
      `/blog/${slug}/`,
      new Date(dateValue.replace(/^['"]|['"]$/g, '')).toISOString(),
    );
  }

  return map;
}

const blogLastmodByPath = getBlogLastmodByPath();

function shouldExcludeFromSitemap(page) {
  return page.includes('/goodies') || page.includes('/snippets');
}

function sitemapXmlAlias() {
  return {
    name: 'sitemap-xml-alias',
    hooks: {
      'astro:build:done': ({ dir }) => {
        const dist = fileURLToPath(dir);
        const source = path.join(dist, 'sitemap-0.xml');
        const dest = path.join(dist, 'sitemap.xml');

        if (fs.existsSync(source)) {
          fs.copyFileSync(source, dest);
        }
      },
    },
  };
}

export default defineConfig({
  site: 'https://www.ronaldtebrake.nl/',
  trailingSlash: 'always',
  compressHTML: true,
  vite: {
    plugins: [tailwindcss()],
  },
  image: {
    service: {
      entrypoint: 'astro/assets/services/sharp',
      config: {
        limitInputPixels: false,
      },
    },
  },
  markdown: {
    processor: unified({
      rehypePlugins: [rehypeBlogImages],
    }),
  },
  integrations: [
    mdx(),
    sitemap({
      filter: (page) => !shouldExcludeFromSitemap(page),
      serialize(item) {
        const pathname = new URL(item.url).pathname;
        const lastmod = blogLastmodByPath.get(pathname);
        if (lastmod) {
          return { ...item, lastmod };
        }
        return item;
      },
    }),
    serviceWorker(),
    mermaid({
      theme: 'forest',
      autoTheme: true
    }),
    sitemapXmlAlias(),
    playformCompress({
      CSS: {
        csso: false,
        lightningcss: {
          minify: true,
          sourceMap: false,
        },
      },
    }),
  ],
  prefetch: {
    prefetchAll: true
  }
});
