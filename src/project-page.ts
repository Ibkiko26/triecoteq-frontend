import { caseStudyFor, normalizePortfolioImage, type PortfolioProject } from "./data";
import { escapeHtml } from "./utils";

export function renderCaseStudy(project: PortfolioProject, related: string): string {
  const details = caseStudyFor(project);
  const title = escapeHtml(project.title);
  const galleryId = escapeHtml(project.id);
  const coverDescription = escapeHtml(details.coverDescription ?? `${project.title}, cover view`);
  const sameProjectEnquiry = `/contact.json?project=${encodeURIComponent(project.title)}#project-enquiry`;
  const facts = [
    ["Location", project.location], ["Project type", project.category], ["Year", project.year],
    ["Status", details.status], ["Plot size", details.plotSize], ["Total floor area", details.floorArea]
  ];
  const sections = [
    ["Project overview", project.description], ["Client brief", details.brief], ["Design concept", details.concept],
    ["Design challenges", details.challenges], ["Materials and finishes", details.materials],
    ["Sustainability considerations", details.sustainability]
  ];
  const visualSections = [
    { title: "Floor plans, sections and elevations", images: details.drawings },
    { title: "Exterior renders", images: details.exteriorRenders },
    { title: "Interior renders", images: details.interiorRenders },
    { title: "Construction photography", images: details.constructionPhotos }
  ];

  return `
    <main id="main-content" class="case-study" tabindex="-1" data-project-case-study>
      <section class="case-hero">
        <div class="container">
          <a class="text-link case-back" href="/portfolio.json"><span aria-hidden="true">←</span> Back to portfolio</a>
          <h1>${title}</h1>
          <p class="case-location">${[project.category, project.location].filter(Boolean).map(escapeHtml).join(" · ")}</p>
          <figure class="case-cover">
            <div class="case-cover-image">
              <button class="gallery-trigger" type="button" data-gallery-project="${galleryId}" aria-haspopup="dialog" aria-label="Open images for ${title}">
                <img src="${escapeHtml(project.images[0] ?? project.image)}" alt="${coverDescription}" fetchpriority="high" decoding="async" data-project-image />
                <span class="gallery-badge" aria-hidden="true">${project.images.length > 1 ? "View gallery" : "View full image"}</span>
              </button>
            </div>
            ${details.galleryTitle && project.images.length === 1 ? `<figcaption>${escapeHtml(details.galleryTitle)}</figcaption>` : ""}
          </figure>
        </div>
      </section>
      <div class="container case-overview">
        <div class="case-story">
          ${sections.map(([heading, body]) => body ? `<section><h2>${heading}</h2>${body.split(/\n+/).filter((line) => line.trim()).map((line) => `<p>${escapeHtml(line)}</p>`).join("")}</section>` : "").join("")}
        </div>
        <aside class="case-facts" aria-labelledby="case-facts-title">
          <h2 id="case-facts-title">Project details</h2>
          <dl>${facts.map(([label, value]) => value ? `<div><dt>${label}</dt><dd>${escapeHtml(value)}</dd></div>` : "").join("")}</dl>
          ${details.services?.length ? `<h3>Services provided</h3><ul>${details.services.map((service) => `<li>${escapeHtml(service)}</li>`).join("")}</ul>` : ""}
          <a class="text-link" href="${sameProjectEnquiry}">Ask about this project <span aria-hidden="true">↗</span></a>
        </aside>
      </div>
      ${project.images.length > 1 ? `<section class="container case-visuals">
        <h2>${escapeHtml(details.galleryTitle ?? "Project gallery")}</h2>
        <div class="case-gallery-grid">${project.images.slice(1).map((path, index) => `
          <button class="case-gallery-thumb" type="button" data-gallery-project="${galleryId}" data-gallery-start="${index + 1}" aria-haspopup="dialog" aria-label="Open view ${index + 2} of ${title}">
            <img src="${escapeHtml(path)}" alt="${title}, view ${index + 2}" loading="lazy" decoding="async" data-project-image />
          </button>`).join("")}</div>
      </section>` : ""}
      ${visualSections.map(({ title: heading, images }) => images?.length ? `<section class="container case-visuals">
        <h2>${heading}</h2>
        <div class="case-gallery-grid">${images.map(({ src, alt, caption }) => {
          const image = escapeHtml(normalizePortfolioImage(src));
          return `<figure>
            <a class="case-gallery-thumb case-document" href="${image}" target="_blank" rel="noopener noreferrer" aria-label="Open full-size image for ${escapeHtml(alt)} (opens in a new tab)">
              <img src="${image}" alt="${escapeHtml(alt)}" loading="lazy" decoding="async" />
            </a>${caption ? `<figcaption>${escapeHtml(caption)}</figcaption>` : ""}
          </figure>`;
        }).join("")}</div>
      </section>` : "").join("")}
      ${related ? `<section class="section case-related">
        <div class="container"><div class="section-heading"><h2>Related projects</h2><a class="text-link" href="/portfolio.json">View the portfolio <span aria-hidden="true">↗</span></a></div>
          <div class="project-grid">${related}</div>
        </div>
      </section>` : ""}
    </main>`;
}
