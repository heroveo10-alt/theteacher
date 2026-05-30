# 📚 Computing Teaching Platform — Netlify Edition

## Option A — Drag & Drop (No account needed, fastest)

1. Open your terminal in this folder and run:
   ```bash
   npm install
   npm run build
   ```
2. This creates a `dist/` folder.
3. Go to [app.netlify.com/drop](https://app.netlify.com/drop)
4. Drag and drop the `dist/` folder onto the page.
5. Your site is live instantly at a random `*.netlify.app` URL!

To get a nicer URL, create a free Netlify account and claim the site.

---

## Option B — Connect GitHub (Auto-deploy on every push)

1. Push this folder to a GitHub repository.
2. Go to [app.netlify.com](https://app.netlify.com) → **Add new site → Import an existing project**
3. Connect GitHub and select your repo.
4. Netlify auto-detects the settings from `netlify.toml`:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
5. Click **Deploy site**.

Every `git push` to `main` triggers a new deploy automatically.

---

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)
