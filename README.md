# Astro Rupesh

A responsive Next.js landing page with an animated hero SVG, service catalogue, enquiry form and in-page Privacy and Terms dialogs.

## Run locally

Use Node.js 20.9 or newer.

```sh
npm ci
npm run dev
```

Open http://localhost:3000.

## Build the static site

Run `npm run build` and serve or deploy the generated `out/` directory. To preview the build locally, run `python3 -m http.server 8080 --directory out` and open http://localhost:8080.

The enquiry form validates in the browser and shows fields based on the selected service. Previewing it does not send enquiries, email, or attachments. Use sample information in the preview.
