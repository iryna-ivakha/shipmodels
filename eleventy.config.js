module.exports = function (eleventyConfig) {
  // Passthrough copy for assets
  eleventyConfig.addPassthroughCopy({ "src/assets": "assets" });
  eleventyConfig.addPassthroughCopy("public");

  // Watch targets
  eleventyConfig.addWatchTarget("src/assets/css/");
  eleventyConfig.addWatchTarget("src/assets/js/");

  // Collections
  eleventyConfig.addCollection("model", function (collectionApi) {
    return collectionApi.getFilteredByTag("model");
  });

  // Filters
  const MarkdownIt = require("markdown-it");
  const md = new MarkdownIt({
    html: true,
    breaks: true,
    linkify: true
  });
  eleventyConfig.addFilter("renderMarkdown", (content) => {
    return md.render(content);
  });

  eleventyConfig.addFilter("changeLanguage", function (url, langCode) {
    if (!url) return `/${langCode}/`;
    // Replace the first part of the path (e.g. /en/ -> /uk/)
    const parts = url.split('/').filter(p => p !== "");
    if (parts.length > 0) {
      parts[0] = langCode;
    } else {
      return `/${langCode}/`;
    }
    return `/${parts.join('/')}/`;
  });

  eleventyConfig.addFilter("localUrl", function (path, lang) {
    const cleanPath = path.startsWith('/') ? path : `/${path}`;
    return `/${lang}${cleanPath}`;
  });

  return {
    dir: {
      input: "content",
      includes: "../src/_includes",
      data: "../src/_data",
      output: "_site"
    },
    templateFormats: ["md", "njk", "html"],
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
    dataTemplateEngine: "njk"
  };
};
