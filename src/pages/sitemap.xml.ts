import type { APIRoute } from "astro";
import { projects } from "../data/projects";
import { withBase } from "../utils/url";

const escapeXml = (value: string): string =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");

export const GET: APIRoute = ({ site, url }) => {
  const origin = site ?? url;

  const paths = [
    "/",
    "/products/",
    ...projects
      .filter((project) => Boolean(project.showcase))
      .map((project) => `/projects/${project.slug}/`),
  ];

  const entries = paths
    .map((path) => {
      const loc = new URL(withBase(path), origin).toString();
      return `  <url>\n    <loc>${escapeXml(loc)}</loc>\n  </url>`;
    })
    .join("\n");

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    entries,
    "</urlset>",
    "",
  ].join("\n");

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
    },
  });
};
