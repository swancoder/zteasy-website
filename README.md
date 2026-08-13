# ZTeasy — Marketing Site

Static marketing website for [ZTeasy](https://github.com/swancoder/ZTeasy), a Zero Trust policy
gateway for internal APIs, service-to-service calls, and AI/MCP agent tool access.

Plain HTML/CSS/JS — no build step, no dependencies.

## Structure

- `index.html` — homepage
- `product.html` — how the policy model works
- `threat-research.html` — incident research backing ZTeasy's positioning
- `contact.html` — contact form (not yet wired to a backend)
- `css/styles.css` — shared design system
- `js/main.js` — nav toggle + contact form handling
- `assets/` — logo mark

## Local preview

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

## Deployment

Served via GitHub Pages from the `main` branch. `CNAME` points the custom domain
`zteasy.tech` at this repo — point your DNS registrar's records at GitHub Pages
for it to resolve (see [GitHub's custom domain docs](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site)).
