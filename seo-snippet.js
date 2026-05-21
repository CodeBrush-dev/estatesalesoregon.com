// Single-file SEO snippet (CONFIG + META_DATA + LD_DATA + runtime)

(function () {
  "use strict";


  const CONFIG = {
    baseUrlFallback: "https://www.estatesalesoregon.com",
    googleSiteVerification: ""
  };

  // === DATA (from your previous meta-tags.js) ===
  const META_DATA = {"meta_tags_list":[{"page_url":"https://www.estatesalesoregon.com/","title_tag":"Estate Sales Eugene & Full Estate Sale Oregon | Tiffany & Darla's Estate Sales","meta_description":"Full estate sale services in Eugene, Springfield and Oregon. Estate sale services, consultations and liquidation by Tiffany & Darla's Estate Sales."},{"page_url":"https://www.estatesalesoregon.com/faq-s","title_tag":"Estate Sales Eugene FAQ & Estate Sale Services Oregon | Tiffany & Darla's Estate Sales","meta_description":"FAQ about estate sales in Eugene, Oregon. Learn how full estate sale services, downsizing, moving and liquidation work with Tiffany & Darla's Estate Sales."},{"page_url":"https://www.estatesalesoregon.com/about-7-1","title_tag":"Estate Sales Eugene & Business Liquidation Oregon | Tiffany & Darla's Estate Sales","meta_description":"Estate, garage, moving, downsizing sales and business liquidation in Eugene and Oregon. Professional estate sale services by Tiffany & Darla's Estate Sales."},{"page_url":"https://www.estatesalesoregon.com/general-5","title_tag":"Estate Sale Consultation Eugene & Full Estate Sale Oregon | Tiffany & Darla's Estate Sales","meta_description":"Schedule a free estate sale consultation in Eugene. We evaluate your estate and explain our full estate sale services at Tiffany & Darla's Estate Sales."},{"page_url":"https://www.estatesalesoregon.com/copy-of-when-do-i-receive-the-proceeds","title_tag":"Downsizing & Estate Sales Eugene Services | Tiffany & Darla's Estate Sales","meta_description":"No need to sort or organize for your estate or downsizing sale in Eugene. Tiffany & Darla's Estate Sales handle everything, maximizing value for you."},{"page_url":"https://www.estatesalesoregon.com/copy-of-what-do-i-need-to-do","title_tag":"Estate Sale Services Oregon Pricing | Tiffany & Darla's Estate Sales","meta_description":"Learn how Tiffany & Darla's Estate Sales price items and charge competitive percentage-based fees for estate sale services across Oregon."},{"page_url":"https://www.estatesalesoregon.com/copy-of-what-do-i-need-to-do-1","title_tag":"Estate Sale Services Oregon Contracts | Tiffany & Darla's Estate Sales","meta_description":"Understand contracts for estate sale services in Oregon. Tiffany & Darla's Estate Sales provide secure, professional agreements to protect all parties."},{"page_url":"https://www.estatesalesoregon.com/copy-of-how-much-do-you-charge","title_tag":"Full Estate Sale Oregon Proceeds Info | Tiffany & Darla's Estate Sales","meta_description":"Find out when you receive proceeds from your full estate sale in Oregon. Tiffany & Darla's Estate Sales issue payment within 10 days of the sale."}],"keywords":["estate sales eugene","estate sale services oregon","garage sales eugene","downsizing sales eugene","business liquidation oregon","moving sales eugene","estate buyouts oregon","estate sale consultation eugene","full estate sale oregon","tiffany & darla's estate sales"]};

  // === DATA (from your previous LD.js) ===
  const LD_DATA = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": "https://www.estatesalesoregon.com/#localbusiness",
  "name": "Tiffany & Darla's Estate Sales",
  "url": "https://www.estatesalesoregon.com/",
  "description": "Tiffany & Darla's Estate Sales provides full estate sale and liquidation services, including estate sales, moving sales, downsizing sales, living estate sales, business liquidation, and estate buyouts in Eugene, Springfield and surrounding areas.",
  "telephone": "+1-541-520-2780",
  "email": "mailto:estatesalesoregon@gmail.com",
  "image": [
    "https://static.wixstatic.com/media/42ee75_7900e7b0bede446f84fe956bbcc1423f~mv2.png/v1/crop/x_1,y_0,w_1797,h_1200/fill/w_349,h_201,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/colored%20Estate%20sale%20logo_edited_edited_e.png",
    "https://static.wixstatic.com/media/42ee75_7900e7b0bede446f84fe956bbcc1423f%7Emv2.png/v1/fill/w_180%2Ch_180%2Clg_1%2Cusm_0.66_1.00_0.01/42ee75_7900e7b0bede446f84fe956bbcc1423f%7Emv2.png"
  ],
  "logo": "https://static.wixstatic.com/media/42ee75_7900e7b0bede446f84fe956bbcc1423f%7Emv2.png/v1/fill/w_180%2Ch_180%2Clg_1%2Cusm_0.66_1.00_0.01/42ee75_7900e7b0bede446f84fe956bbcc1423f%7Emv2.png",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "POB 2188",
    "addressLocality": "Eugene",
    "addressRegion": "OR",
    "postalCode": "97402",
    "addressCountry": "US"
  },
  "areaServed": [
    {
      "@type": "City",
      "name": "Eugene"
    },
    {
      "@type": "City",
      "name": "Springfield"
    }
  ],
  "contactPoint": {
    "@type": "ContactPoint",
    "telephone": "+1-541-520-2780",
    "contactType": "customer service",
    "areaServed": "US"
  },
  "sameAs": [],
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "Estate sale and liquidation services",
    "itemListElement": [
      {
        "@type": "OfferCatalog",
        "name": "Estate Sales"
      },
      {
        "@type": "OfferCatalog",
        "name": "Garage Sales"
      },
      {
        "@type": "OfferCatalog",
        "name": "Moving Sales"
      },
      {
        "@type": "OfferCatalog",
        "name": "Downsizing Sales"
      },
      {
        "@type": "OfferCatalog",
        "name": "Living Estate Sales"
      },
      {
        "@type": "OfferCatalog",
        "name": "Business Liquidation"
      },
      {
        "@type": "OfferCatalog",
        "name": "Estate Buyouts"
      }
    ]
  }
};

  /* ===== Helpers ===== */
  function clamp(str, max) {
    if (typeof str !== "string") str = String(str ?? "");
    return str.length <= max ? str : str.slice(0, Math.max(0, max - 1)) + "…";
  }

  function stripTrailingSlash(p) {
    if (!p) return "/";
    return p.length > 1 && p.endsWith("/") ? p.slice(0, -1) : p;
  }

  function normalizePathFromUrl(url) {
    try {
      const u = new URL(url);
      return stripTrailingSlash(u.pathname || "/");
    } catch {
      const m = String(url || "").match(/^https?:\/\/[^/]+(\/[^?#]*)?/i);
      return stripTrailingSlash((m && m[1]) || "/");
    }
  }

  function removeLangPrefix(pathname) {
    const m = String(pathname || "/").match(
      /^\/([a-z]{2}(?:-[A-Z]{2})?)(?=\/|$)(.*)$/
    );
    if (!m) return pathname || "/";
    const rest = stripTrailingSlash(m[2] || "/");
    return rest || "/";
  }

  function currentPagePath() {
    const path = window.location.pathname || "/";
    return stripTrailingSlash(path || "/");
  }

  function currentKeyCandidates() {
    const path = currentPagePath();
    const origin = (window.location.origin || "").replace(/\/$/, "");
    const full = origin + path;

    if (path === "/") {
      return [full, "/"];
    }

    const noLang = removeLangPrefix(path);
    return [full, path, stripTrailingSlash(path), noLang, stripTrailingSlash(noLang)];
  }

  function buildIndex(metaJson) {
    const list = (metaJson && metaJson.meta_tags_list) || [];
    const index = {};
    for (const item of list) {
      const path = normalizePathFromUrl(item.page_url);
      let origin = "";
      try {
        origin = new URL(item.page_url).origin;
      } catch {
        origin = "";
      }
      const full = origin ? origin.replace(/\/$/, "") + path : "";

      const entry = {
        title: item.title_tag || "",
        description: item.meta_description || "",
      };

      index[path] = entry;
      index[stripTrailingSlash(path)] = entry;
      if (full) index[full] = entry;
    }
    return index;
  }

  function _stripQuotes(s) {
    return String(s ?? "")
      .replace(/["'“”‘’„«»]/g, "")
      .replace(/\s+/g, " ")
      .replace(/^[\s\-–—·,;:]+|[\s\-–—·,;:]+$/g, "")
      .trim();
  }

  function normalizeKeywordsList(input, opts) {
    const { maxKeywords = 20 } = opts || {};
    if (input == null) return [];
    let items = Array.isArray(input)
      ? input.slice()
      : typeof input === "string"
      ? input.split(",")
      : [];
    const seen = new Set();
    return items
      .map(_stripQuotes)
      .filter((s) => s && s.length >= 2)
      .filter((s) => {
        const k = s.toLowerCase();
        if (seen.has(k)) return false;
        seen.add(k);
        return true;
      })
      .slice(0, maxKeywords);
  }

  function normalizeKeywords(input, opts) {
    const { maxKeywords = 20, maxLength = 280 } = opts || {};
    const list = normalizeKeywordsList(input, { maxKeywords });
    const content = list.join(", ");
    return content.length > maxLength ? content.slice(0, maxLength) : content;
  }

  function applyAltFallbacks(keywordsPool) {
    if (!Array.isArray(keywordsPool) || keywordsPool.length === 0) return;
    try {
      const images = Array.from(document.querySelectorAll("img"));
      let i = 0;
      images.forEach((img) => {
        const curAlt = (img.getAttribute("alt") || "").trim().toLowerCase();
        const shouldReplace =
          !curAlt ||
          curAlt.endsWith(".jpg") ||
          curAlt.endsWith(".png") ||
          curAlt === "image" ||
          curAlt === "img";
        if (shouldReplace) {
          img.setAttribute("alt", keywordsPool[i % keywordsPool.length]);
          i++;
        }
      });
    } catch {
      /* ignore */
    }
  }

  function optimizeImages() {
    try {
      const images = Array.from(document.querySelectorAll("img"));
      if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const img = entry.target;
              io.unobserve(img);
              // hook for tracking / lazy work if needed
            }
          });
        });
        images.forEach((img, index) => {
          if (index > 0) io.observe(img);
        });
      }
    } catch (err) {
      console.error("Image optimization error:", err);
    }
  }

  function upsertMeta(nameOrProperty, content, useProperty) {
    const selector = useProperty
      ? `meta[property="${nameOrProperty}"]`
      : `meta[name="${nameOrProperty}"]`;
    let el = document.head.querySelector(selector);
    if (!el) {
      el = document.createElement("meta");
      if (useProperty) el.setAttribute("property", nameOrProperty);
      else el.setAttribute("name", nameOrProperty);
      document.head.appendChild(el);
    }
    el.setAttribute("content", content);
  }

  function upsertLink(rel, href) {
    let link = document.head.querySelector(`link[rel="${rel}"]`);
    if (!link) {
      link = document.createElement("link");
      link.setAttribute("rel", rel);
      document.head.appendChild(link);
    }
    link.setAttribute("href", href);
  }

  function injectJsonLd(ldObject) {
    if (!ldObject) return;
    try {
      const existing = Array.from(
        document.head.querySelectorAll('script[type="application/ld+json"]')
      );
      existing.forEach((el) => {
        el.parentNode.removeChild(el);
      });

      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.textContent = JSON.stringify(ldObject);
      document.head.appendChild(script);
    } catch (err) {
      console.error("Error injecting JSON-LD:", err);
    }
  }

  function applyJsonLd() {
    injectJsonLd(LD_DATA);
  }

  function applySeoFromJson() {
    try {
      const metaJson = META_DATA;
      const index = buildIndex(metaJson);

      const path = currentPagePath();
      const isHome = path === "/";

      const fallbackBase =
        (CONFIG && CONFIG.baseUrlFallback) ? CONFIG.baseUrlFallback : "";
      const baseUrl = (window.location.origin || fallbackBase).replace(/\/$/, "");
      const canonicalUrl = baseUrl + path;

      const keys = currentKeyCandidates();
      let entry = null;
      for (const k of keys) {
        if (index[k]) {
          entry = index[k];
          break;
        }
      }

      if (!entry) {
        return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
      }

      const title = clamp(entry.title, 60);
      const desc = clamp(entry.description, 185);

      document.title = title;

      const metaList = [
        { type: "name", key: "description", content: desc },
        { type: "property", key: "og:url", content: canonicalUrl },
        { type: "name", key: "resource-hints", content: "preload" },
        { type: "name", key: "format-detection", content: "telephone=yes" },
        { type: "name", key: "mobile-web-app-capable", content: "yes" },
        { type: "name", key: "apple-mobile-web-app-capable", content: "yes" },
      ];

      // opcjonalnie dodaj google-site-verification, jeśli jest w CONFIG
      if (CONFIG && CONFIG.googleSiteVerification) {
        metaList.push({
          type: "name",
          key: "google-site-verification",
          content: CONFIG.googleSiteVerification
        });
      }

      if (isHome && metaJson && metaJson.keywords) {
        const kwContent = normalizeKeywords(metaJson.keywords, {
          maxKeywords: 25,
          maxLength: 512,
        });
        if (kwContent) {
          metaList.push({ type: "name", key: "keywords", content: kwContent });
        }
      }

      metaList.forEach((m) => {
        upsertMeta(m.key, m.content, m.type === "property");
      });

      upsertLink("canonical", canonicalUrl);

      return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
    } catch (err) {
      console.error("Error meta settings:", err);
      return [];
    }
  }

  function initSnippetSEO() {
    const keywordsPool = applySeoFromJson();
    const path = currentPagePath();
    if (path === "/") {
      applyJsonLd();
    }
    optimizeImages();
    applyAltFallbacks(keywordsPool);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initSnippetSEO);
  } else {
    initSnippetSEO();
  }
})();
