(() => {
  "use strict";

  const config = window.VELVETROW_CONFIG || {};
  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");
  const announcement = document.getElementById("announcement");
  const ticketButton = document.getElementById("ticket-button");

  const setText = (selector, value) => {
    const element = document.querySelector(selector);
    if (element && typeof value === "string" && value.trim()) {
      element.textContent = value;
    }
  };

  setText("[data-event-location]", config.city);
  setText("[data-event-date]", config.eventDate);
  setText("[data-event-venue]", config.venue);
  setText("[data-ticket-message]", config.ticketMessage);
  setText("[data-footer-location]", `${config.eventName || "THE CURTAIN SHOW"} · ${config.city || "KAMPALA · UGANDA"}`);

  const year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());

  // Responsive navigation.
  if (menuButton && nav) {
    menuButton.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", String(isOpen));
      menuButton.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("open");
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute("aria-label", "Open navigation");
      });
    });
  }

  // Load optional supplied graphics into the reserved artwork frames.
  const imageSlots = [
    ["hero", '[data-slot="hero artwork"]', "The Curtain Show hero artwork"],
    ["experience", '[data-slot="experience image"]', "The Curtain Show experience artwork"],
    ["story", '[data-slot="story image"]', "The Curtain Show story artwork"],
    ["galleryOne", '[data-slot="gallery image one"]', "The Curtain Show promotional image one"],
    ["galleryTwo", '[data-slot="gallery image two"]', "The Curtain Show promotional image two"],
    ["galleryThree", '[data-slot="gallery image three"]', "The Curtain Show promotional image three"]
  ];

  imageSlots.forEach(([key, selector, alt]) => {
    const src = config.images && config.images[key];
    const slot = document.querySelector(selector);
    if (!slot || typeof src !== "string" || !src.trim()) return;

    const image = document.createElement("img");
    image.className = "slot-image";
    image.alt = alt;
    image.loading = key === "hero" ? "eager" : "lazy";
    image.decoding = "async";
    image.src = src.trim();
    image.addEventListener("load", () => {
      const placeholder = slot.querySelector(".slot-inner");
      if (placeholder) placeholder.remove();
      slot.classList.add("has-image");
    }, { once: true });
    image.addEventListener("error", () => {
      image.remove();
      console.warn(`VelvetRow image could not be loaded: ${src}`);
    }, { once: true });
    slot.prepend(image);
  });

  // Ticket sales are opened only when the official TKT event URL is supplied.
  const ticketUrl = typeof config.ticketUrl === "string" ? config.ticketUrl.trim() : "";
  if (ticketButton && ticketUrl) {
    try {
      const parsed = new URL(ticketUrl);
      if (parsed.protocol !== "https:" || !/(^|\.)tkt\.ug$/i.test(parsed.hostname)) {
        throw new Error("Ticket URL must be an HTTPS page hosted on tkt.ug.");
      }
      ticketButton.href = parsed.href;
      ticketButton.removeAttribute("aria-disabled");
      ticketButton.innerHTML = 'Get your tickets <span aria-hidden="true">↗</span>';
      ticketButton.target = "_blank";
      ticketButton.rel = "noopener noreferrer";
    } catch (error) {
      console.error(error.message);
      showNotice("The ticket link is not a valid official TKT URL yet.");
    }
  } else if (ticketButton) {
    ticketButton.addEventListener("click", (event) => {
      event.preventDefault();
      showNotice("The official ticket link will appear here once ticket sales open.");
    });
  }

  // Optional teaser: supports a local MP4 file, YouTube or Vimeo URL.
  const videoUrl = typeof config.teaserVideoUrl === "string" ? config.teaserVideoUrl.trim() : "";
  if (videoUrl) {
    const videoSlot = document.querySelector('[data-slot="video teaser"]');
    if (videoSlot) {
      const video = document.createElement("video");
      video.className = "video-embed";
      video.controls = true;
      video.playsInline = true;
      video.preload = "metadata";

      const videoHost = (() => {
        try { return new URL(videoUrl, document.baseURI).hostname.toLowerCase(); }
        catch { return ""; }
      })();

      if (videoHost === "youtu.be" || videoHost.endsWith("youtube.com") || videoHost.endsWith("vimeo.com")) {
        const embedUrl = getEmbedUrl(videoUrl);
        if (embedUrl) {
          const iframe = document.createElement("iframe");
          iframe.className = "video-embed";
          iframe.src = embedUrl;
          iframe.title = "The Curtain Show official teaser";
          iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
          iframe.allowFullscreen = true;
          iframe.loading = "lazy";
          videoSlot.replaceChildren(iframe);
        }
      } else {
        video.src = videoUrl;
        videoSlot.replaceChildren(video);
      }
    }
  }

  function getEmbedUrl(rawUrl) {
    try {
      const url = new URL(rawUrl);
      if (url.hostname === "youtu.be") {
        const id = url.pathname.slice(1).split("/")[0];
        return id ? `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}` : "";
      }
      if (url.hostname.endsWith("youtube.com")) {
        const id = url.searchParams.get("v") || url.pathname.match(/\/embed\/([^/]+)/)?.[1];
        return id ? `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}` : "";
      }
      if (url.hostname.endsWith("vimeo.com")) {
        const id = url.pathname.split("/").filter(Boolean).pop();
        return id && /^\d+$/.test(id) ? `https://player.vimeo.com/video/${id}` : "";
      }
    } catch (error) {
      console.warn("VelvetRow teaser URL is invalid.", error);
    }
    return "";
  }

  function showNotice(message) {
    if (!announcement) return;
    announcement.textContent = message;
    announcement.classList.add("show");
    window.clearTimeout(showNotice.timer);
    showNotice.timer = window.setTimeout(() => announcement.classList.remove("show"), 3200);
  }
})();
