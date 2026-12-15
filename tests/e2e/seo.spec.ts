import { expect, test } from "@playwright/test";
import { site } from "../../components/site-config";
import { projects } from "../../components/works-data";

const caseStudies = projects.filter((project) => project.hasCaseStudy);

test("sitemap lists every published route on the canonical domain", async ({
  request,
}) => {
  const response = await request.get("/sitemap.xml");
  expect(response.status()).toBe(200);

  const xml = await response.text();
  const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);

  expect(urls).toEqual([
    `${site.url}/`,
    `${site.url}/about`,
    `${site.url}/works`,
    ...caseStudies.map((project) => `${site.url}/works/${project.slug}`),
  ]);
});

test("robots points crawlers at the sitemap", async ({ request }) => {
  const response = await request.get("/robots.txt");
  expect(response.status()).toBe(200);

  const body = await response.text();
  expect(body).toContain("User-Agent: *");
  expect(body).toContain("Allow: /");
  expect(body).toContain(`Sitemap: ${site.url}/sitemap.xml`);
});
