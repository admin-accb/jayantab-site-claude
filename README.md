# jayantab.sarma.uk

Personal website of Dr Jayanta B. Sarma. React (Vite) frontend + Node.js/Express backend.

```
client/   React site — pages, components, styles
  src/content/site.js   ← ALL the site's text and links. Edit this to change content.
  public/images/        ← put jbs.png (headshot) and other images here
server/   Express — contact form API (/api/contact); serves the built site in production
```

## Run it on your computer

Needs Node.js (current LTS) and Git.

```bash
npm run install:all
cp server/.env.example server/.env     # then fill in the values
npm run dev:server                     # terminal 1 → http://localhost:5000
npm run dev:client                     # terminal 2 → http://localhost:5173 (open this)
```

Without SMTP settings in `server/.env`, contact-form messages are printed in the server terminal instead of emailed.

After the first `npm run install:all`, commit the generated `client/package-lock.json` and `server/package-lock.json` so every install uses the same versions.

## Change the content

- Text, books, projects, links: `client/src/content/site.js`
- Headshot: save as `client/public/images/jbs.png`
- Colours and fonts: variables at the top of `client/src/styles.css`

## Deploy (one service, e.g. Render)

- Build command: `npm run build`
- Start command: `npm start`
- Environment variables: those in `server/.env.example`
- Then point the `jayantab` CNAME record for sarma.uk at the host.

## Working with Git

```bash
git checkout -b my-change
# edit files…
git add . && git commit -m "Describe the change"
git push -u origin my-change   # then open a Pull Request on GitHub
```
