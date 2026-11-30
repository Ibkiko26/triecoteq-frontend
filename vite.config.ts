import { defineConfig, type Connect } from "vite";
import { getArchitectureNews } from "./api/architecture-news.js";

const htmlEntries = {
  home: "index.html",
  about: "about.html",
  services: "services.html",
  portfolio: "portfolio.html",
  careers: "careers.html",
  contact: "contact.html",
  plans: "buy-plan.html",
  checkout: "checkout.html"
};
const publicPages = new Set(Object.values(htmlEntries));

function mountPublicPageRoutes(server: { middlewares: Connect.Server }): void {
  server.middlewares.use((request, response, next) => {
    const url = request.url ?? "";
    const queryStart = url.indexOf("?");
    const pathname = queryStart === -1 ? url : url.slice(0, queryStart);
    const search = url.slice(pathname.length);
    if (/^\/projects\/[^/]+\/?$/.test(pathname)) {
      request.url = `/project.html${search}`;
      return next();
    }

    const match = /^\/([^/]+)\.(html|json)$/.exec(pathname);
    if (!match || !publicPages.has(`${match[1]}.html`)) return next();

    if (match[2] === "html") {
      response.writeHead(308, { Location: `/${match[1]}.json${search}` });
      response.end();
      return;
    }

    request.url = `/${match[1]}.html${search}`;
    next();
  });
}

function mountNewsApi(server: { middlewares: Connect.Server }): void {
  server.middlewares.use(async (request, response, next) => {
    if (request.url?.split("?")[0] !== "/api/architecture-news") return next();

    try {
      const news = await getArchitectureNews(request.method);
      response.statusCode = news.status;
      news.headers.forEach((value, name) => response.setHeader(name, value));
      response.end(await news.text());
    } catch (error) {
      next(error);
    }
  });
}

export default defineConfig({
  base: "/",
  publicDir: false,
  plugins: [
    { name: "public-page-routes", configureServer: mountPublicPageRoutes, configurePreviewServer: mountPublicPageRoutes },
    { name: "architecture-news-api", configureServer: mountNewsApi, configurePreviewServer: mountNewsApi }
  ],
  build: {
    outDir: "dist",
    rollupOptions: { input: { ...htmlEntries, project: "project.html" } }
  }
});
