# Essência Beauty Clinic

A first local concept site for the beauty clinic in Votorantim, built with React, Vite and GSAP ScrollTrigger.

## Run locally

```bash
npm install
npm run dev
```

## Publicar no GitHub Pages

O site é publicado automaticamente ao enviar alterações para a branch `main`.
Depois que a primeira publicação terminar, o endereço será:

https://kalledabdala.github.io/beautyclinicessencia/

No repositório, configure **Settings → Pages → Build and deployment → Source → GitHub Actions**.

## Project structure

- `src/data/client.js` contains the clinic facts, service copy, public links and schedules.
- `src/components/` contains the hero, horizontal services, clinic media gallery, team, experience and contact sections.
- `src/data/client.js` contains the clinic information, services and links.
- `src/data/media.js` organizes the clinic photos, video files, captions and accessibility descriptions in one place.
- `src/assets/` stores the supplied clinic images and videos with descriptive filenames.
- `src/hooks/useClinicMotion.js` controls reusable entrance and scroll motion.
- `src/styles/` contains the page-wide and services-gallery styles.

## Sources checked for this initial concept

- The clinic's public Instagram profile, pinned introduction, current service highlights and linked professional profiles.
- The public Google Maps listing for the clinic, including address, phone, opening hours, rating and review themes.

## Before presenting the site as final

This is an initial proposal using photos and videos supplied in the project folder. Confirm that the clinic approves publication of each image and video, plus the contact details, service wording and booking workflow. The Google rating and review count can change over time.
