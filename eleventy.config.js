import { HtmlBasePlugin } from "@11ty/eleventy";

export default function (eleventyConfig) {
  eleventyConfig.addPlugin(HtmlBasePlugin);

  eleventyConfig.addPassthroughCopy({ "src/assets/img": "assets/img" });
  eleventyConfig.addPassthroughCopy({ "src/assets/fonts": "assets/fonts" });
  eleventyConfig.addPassthroughCopy({ "src/assets/ico": "assets/ico" });
  eleventyConfig.addPassthroughCopy({ "src/admin": "admin" });
  eleventyConfig.addPassthroughCopy({ "src/robots.txt": "robots.txt" });

  eleventyConfig.addWatchTarget("src/assets/css/");
  eleventyConfig.addWatchTarget("src/assets/ts/");

  eleventyConfig.addFilter("dateISO", (d) => new Date(d).toISOString().slice(0, 10));
  eleventyConfig.addFilter("year", () => new Date().getFullYear());
  eleventyConfig.addFilter("absolute", (path, base) =>
    new URL(path, base).toString()
  );
  eleventyConfig.addFilter("limit", (arr, n) => (arr ?? []).slice(0, n));
  eleventyConfig.addFilter("startsWith", (value, prefix) =>
    typeof value === "string" ? value.startsWith(prefix) : false
  );
  eleventyConfig.addFilter("dump", (v) => JSON.stringify(v));

  eleventyConfig.addCollection("projects", (api) =>
    api.getFilteredByGlob("src/content/projects/*.md").sort((a, b) => a.data.order - b.data.order)
  );
  eleventyConfig.addCollection("partners", (api) =>
    api.getFilteredByGlob("src/content/partners/*.md").sort((a, b) => a.data.order - b.data.order)
  );
  eleventyConfig.addCollection("resources", (api) =>
    api.getFilteredByGlob("src/content/resources/*.md")
  );

  return {
    dir: {
      input: "src",
      output: "_site",
      includes: "_includes",
      data: "_data"
    },
    pathPrefix: process.env.PATH_PREFIX || "/",
    templateFormats: ["njk", "md", "html", "txt"],
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
    dataTemplateEngine: "njk"
  };
}
