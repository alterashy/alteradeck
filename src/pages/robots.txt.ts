import type { APIRoute } from "astro";
import { withBase } from "../utils/url";

export const GET: APIRoute = ({ site, url }) => {
  const origin = site ?? url;
  const sitemapUrl = new URL(withBase("/sitemap.xml"), origin).toString();

  const body = ["User-agent: *", "Allow: /", "", `Sitemap: ${sitemapUrl}`, ""].join("\n");

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
};
