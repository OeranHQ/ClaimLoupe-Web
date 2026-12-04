# ClaimLoupe Web

The public project page for ClaimLoupe, an Oeran Research project on how people evaluate AI-generated operational reports. It includes an interactive synthetic example and a summary of the study methods. The [study application and research tools](https://github.com/OeranHQ/ClaimLoupe) live in their own repository.

## Preview

From this repository, run `npx wrangler@4.171.0 dev` and open the local URL it prints.

## Deploy to Cloudflare Workers

This is a static site. Cloudflare serves the files in `public/` directly. No build step, database, API keys, or environment variables are required.

### Connect GitHub

1. In [Workers & Pages](https://dash.cloudflare.com/?to=/:account/workers-and-pages), create a Worker and connect `OeranHQ/ClaimLoupe-Web`.
2. Select `main` as the production branch. Keep the root at the repository root, leave the build command blank, and set the deploy command to `npx wrangler@4.171.0 deploy`. Use `claimloupe-web` as the Worker name to match `wrangler.jsonc`.
3. Deploy. Open the generated preview URL and try all three evidence conditions.

[Cloudflare Git integration](https://developers.cloudflare.com/workers/ci-cd/builds/git-integration/)

### Deploy from your computer

```sh
npx wrangler@4.171.0 login
npx wrangler@4.171.0 deploy
```

[Cloudflare static-asset deployment](https://developers.cloudflare.com/workers/static-assets/get-started/)

### Attach your custom domain

In your new Worker, go to **Settings → Domains & Routes → Add → Custom Domain**. Enter the hostname you want to use, for example `claimloupe.oeran.in`, in an active zone in your Cloudflare account. Cloudflare creates the DNS record and provisions HTTPS. Open the new address once it is active.

[Cloudflare Custom Domains](https://developers.cloudflare.com/workers/configuration/routing/custom-domains/)

## Assets

Albert Sans and Piazzolla are self-hosted. Their SIL Open Font Licenses are included in `public/brand/fonts/`.
