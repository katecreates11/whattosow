import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import BlogPostPage from "@/app/blog/[slug]/page";

describe("BlogPostPage", () => {
  it("uses a calmer primary product CTA with affiliate tracking", async () => {
    const element = await BlogPostPage({ params: Promise.resolve({ slug: "watering-lance-allotment" }) });
    const html = renderToStaticMarkup(element);

    expect(html).toContain("Water the back of the bed");
    expect(html).toContain('data-umami-event-position="blog-primary-product-watering-lance-allotment-gardena-premium-watering-lance"');
    expect(html).toContain('data-umami-event-merchant="amazon-uk"');
    expect(html).not.toContain("Compare watering lances");
    expect(html).not.toContain("Compare on Amazon");
    expect(html).not.toContain("Check price on Amazon");
  });

  it("tracks inline blog product cards with post and product-specific positions", async () => {
    const element = await BlogPostPage({ params: Promise.resolve({ slug: "best-first-tools-new-allotment" }) });
    const html = renderToStaticMarkup(element);

    expect(html).toContain('data-umami-event-position="blog-product-best-first-tools-new-allotment-showa-370-gardening-gloves"');
    expect(html).toContain('data-umami-event-position="blog-product-best-first-tools-new-allotment-gardena-premium-watering-lance"');
  });

  it("tracks blog kit strip cards with post and kit-specific positions", async () => {
    const element = await BlogPostPage({ params: Promise.resolve({ slug: "broadfork-clay-bindweed" }) });
    const html = renderToStaticMarkup(element);

    expect(html).toContain('data-umami-event-position="blog-kit-broadfork-clay-bindweed-gloves"');
    expect(html).toContain('data-umami-event-position="blog-kit-broadfork-clay-bindweed-kneeler"');
    expect(html).toContain('data-umami-event-position="blog-kit-broadfork-clay-bindweed-weed-puller"');
  });

  it("tracks blog comparison table links with post and product-specific positions", async () => {
    const element = await BlogPostPage({ params: Promise.resolve({ slug: "best-allotment-tools-compared" }) });
    const html = renderToStaticMarkup(element);

    expect(html).toContain('data-umami-event-position="blog-table-best-allotment-tools-compared-showa-370-gloves"');
    expect(html).toContain('data-umami-event-position="blog-table-best-allotment-tools-compared-gardena-watering-lance"');
  });

  it("points every buying-guide row at one product page and tracks the real merchant", async () => {
    const element = await BlogPostPage({ params: Promise.resolve({ slug: "best-compost-bins-uk" }) });
    const html = renderToStaticMarkup(element);

    expect(html).not.toContain("amazon.co.uk/s?k=");
    expect(html).toContain("amazon.co.uk/dp/B0030ZN72U?tag=whattosow21-21");
    expect(html).toContain("awin1.com/cread.php?awinmid=2283");
    expect(html).toContain('data-umami-event-merchant="thompson-morgan"');
    expect(html).toContain('data-umami-event-merchant="amazon-uk"');
    expect(html).not.toContain('data-umami-event-merchant="awin"');
    expect(html).toContain("Links to: Blackwall 330L Compost Converter");
    // Positions keep their old names so Umami history carries on.
    expect(html).toContain('data-umami-event-position="blog-table-best-compost-bins-uk-dalek-cold-compost-bin"');
  });
});
