# jayantab.sarma.uk

Personal website of Dr Jayanta B. Sarma. React (Vite) frontend + Node.js/Express backend.

```
app.js    Startup file (starts the server) — used by Plesk/Passenger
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

Without SMTP settings, contact-form messages are printed in the server log instead of emailed.

## Change the content

- Text, books, projects, links: `client/src/content/site.js`
- Headshot: save as `client/public/images/jbs.png`
- Colours and fonts: variables at the top of `client/src/styles.css`

## Deploy on Plesk (Linux)

Running `npm install` in the project root installs the server and builds the React site into `client/dist` automatically.

1. **Git** (Websites & Domains → Git): repository `https://github.com/admin-accb/jayantab-site-claude.git`, branch `main`, deploy to e.g. `/jayantab-site`.
2. **Hosting settings**: Document root `/jayantab-site/client/dist`.
3. **Node.js**: Application root `/jayantab-site`, Application startup file `app.js`, Application mode `production`.
4. **Environment variables** (Node.js page): `CONTACT_TO`, `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `MAIL_FROM`.
5. Click **Enable Node.js**, then **NPM install**, then **Restart App**.

After each new push: pull in Plesk's Git page (or set up the webhook), click **NPM install**, then **Restart App**.

## Deploy elsewhere (e.g. Render)

- Build command: `npm install` · Start command: `npm start`
- Environment variables: those in `server/.env.example`

## Working with Git

```bash
git checkout -b my-change
# edit files…
git add . && git commit -m "Describe the change"
git push -u origin my-change   # then open a Pull Request on GitHub
```
