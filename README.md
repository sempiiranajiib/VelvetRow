# VelvetRow — The Curtain Show

**Motto:** Tap. Enter. Experience.

A responsive, static promotional website for VelvetRow and The Curtain Show. It is designed to be edited in GitHub and automatically published using GitHub Pages. No framework, package installation, build command, database or API key is required.

## 1. Files in this project

- `index.html` — page content and layout.
- `styles.css` — responsive design, colours, spacing and typography.
- `site-config.js` — event date, venue, official ticket URL, artwork and teaser-video settings.
- `script.js` — mobile navigation, artwork loading and ticket-button behaviour.
- `assets/` — your promotional images and optional teaser video.
- `.github/workflows/deploy-pages.yml` — deploys the website whenever changes are pushed to `main`.

## 2. Put the project on GitHub

1. Sign in to GitHub and create a new repository named `VelvetRow` (or another name you prefer).
2. Choose **Public** if you are using GitHub Free and want GitHub Pages hosting.
3. Upload the contents of this folder to the repository's root. Do not upload the outer ZIP file itself.
4. Make sure `.github/workflows/deploy-pages.yml` is present in the repository. GitHub's normal upload page may hide dot-folders; use **Add file → Create new file** to create `.github/workflows/deploy-pages.yml` if it was not uploaded.
5. Commit the files to the `main` branch.
6. Open **Settings → Pages**. Under **Build and deployment → Source**, choose **GitHub Actions**.
7. Open the **Actions** tab. The `Deploy VelvetRow to GitHub Pages` workflow will publish the site. The workflow's run page shows the deployment result and any error logs.
8. When the workflow succeeds, the site address will be shown in the workflow summary and in **Settings → Pages**. It normally looks like `https://YOUR-USERNAME.github.io/VelvetRow/`.

GitHub's documented Pages workflow uses checkout, configure-pages, upload-pages-artifact and deploy-pages actions. This project includes that workflow already. See [GitHub Pages publishing-source instructions](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).

## 3. Update event information

Open `site-config.js` and edit these values:

```js
  city: "KAMPALA · UGANDA",
  eventDate: "DATE TO BE ANNOUNCED",
  venue: "LOCATION TO BE ANNOUNCED",
  ticketMessage: "The Curtain Show date, venue and ticket categories will be announced here.",
  ticketUrl: "",
```

When TKT has published the VelvetRow event, paste its official HTTPS event URL into `ticketUrl`. The ticket button stays disabled in an honest "opening soon" state while this field is empty. It only accepts an HTTPS URL on the `tkt.ug` domain.

## 4. Add your own artwork

1. Upload your images into the `assets/` folder. WebP images are recommended for quicker loading; JPG and PNG also work.
2. Set their paths in `site-config.js`:

```js
  images: {
    hero: "assets/curtain-show-hero.webp",
    experience: "assets/curtain-show-experience.webp",
    story: "assets/curtain-show-story.webp",
    galleryOne: "assets/curtain-show-gallery-01.webp",
    galleryTwo: "assets/curtain-show-gallery-02.webp",
    galleryThree: "assets/curtain-show-gallery-03.webp"
  },
```

Leave a value as an empty string (`""`) to keep its placeholder visible. The reserved frames will retain their layout and crop the images to fit.

## 5. Add a video teaser

For a YouTube or Vimeo link, set `teaserVideoUrl` to the full video URL. For a video stored in the repository, upload an MP4 into `assets/` and set a relative path such as `assets/curtain-show-teaser.mp4`.

## 6. Update the website later

Every time you edit a file or upload new images and commit the changes to `main`, GitHub Actions automatically redeploys the website. To inspect a failed deployment, open **Actions**, select the failed workflow run, and expand the red step to read its logs.

## 7. Payment and security boundary

This is a static website. It does not process payments, store card data, collect mobile-money PINs or connect directly to MTN/Airtel payment APIs. The ticket button sends visitors to your published TKT event checkout. TKT controls which payment methods are offered for that event and region; the available methods must be confirmed in the actual checkout.

Do not put private API keys, passwords, payment credentials or organiser login details into `site-config.js` or any public GitHub repository.

## 8. Custom domain (optional)

You can connect a domain you own through **Repository → Settings → Pages → Custom domain** and configure the DNS records at your domain registrar. GitHub explains the setup in its [custom-domain documentation](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/about-custom-domains-and-github-pages). Do not add a `CNAME` file until you have chosen the exact domain.

## 9. Ownership

See `LICENSE` and `NOTICE.md`. Original VelvetRow website source, copy, layout and branding are marked © 2026 VelvetRow. All rights reserved. Third-party marks and any content you add remain subject to their respective owners' rights.
