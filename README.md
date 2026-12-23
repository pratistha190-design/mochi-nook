# Mochi Nook

A cozy pixel-art study app. No AI. Works offline-first in your browser; the optional Friends tab uses a free Supabase database.

- **Focus room:** drag the dial (1 to 120 minutes), earn points, let Mochi decorate your room.
- **Shop and dressing room:** pixel furniture, 12 animal skins, clothes.
- **Library:** PDFs and files in folders, highlight and draw on PDFs.
- **Notes:** 14 templates, page styles, stickers.
- **Extras:** stats, daily chest, 8 colour themes, 5 backgrounds, 4 background tunes, backup and restore.
- **Friends (optional):** leaderboard and live study rooms where friends' characters walk into your room.

## Files

    index.html          page structure
    css/style.css       styles and colour themes
    js/app.js           app logic and pixel art
    js/backend.js       Supabase connection for the Friends tab
    js/config.js        YOUR Supabase URL and publishable key (edit this)
    supabase/schema.sql database table and security rules (run once)
    .nojekyll           lets GitHub Pages serve files as they are

## 1. Install the tools (Windows)

Open PowerShell and run:

    winget install --id Git.Git -e
    winget install --id Microsoft.VisualStudioCode -e
    winget install --id OpenJS.NodeJS.LTS -e

Close and reopen PowerShell, then check:

    git --version
    node -v

Tell Git who you are (once):

    git config --global user.name "Your Name"
    git config --global user.email "you@example.com"

You do NOT need to install a database. Supabase hosts it for you, and the library (supabase-js) loads from a CDN, so there is no `npm install`.

## 2. Get the code on your computer

    git clone https://github.com/YOUR-USERNAME/YOUR-REPO.git
    cd YOUR-REPO
    code .

Copy these project files into that folder (replace existing ones), then continue.

## 3. Create the Supabase project

1. Go to https://supabase.com and sign in (GitHub login works).
2. **New project**: name it `mochi-nook`, choose a strong database password (save it somewhere safe, you will not need it in the app), pick the region closest to you, and wait about two minutes.
3. **SQL Editor > New query**: paste everything from `supabase/schema.sql` and press **Run**. Run it only once.
4. **Authentication > Sign In / Providers** (or **Providers**): turn on **Allow anonymous sign-ins** and Save. This lets friends join without making an account.
5. Open **Settings > API Keys**, tab **Publishable and secret API keys**, and copy the **publishable key** (`sb_publishable_...`). Copy your **Project URL** (`https://xxxx.supabase.co`) from the **Connect** button or **Settings > Data API**.

Never copy the **secret** key (or the old `service_role` key) anywhere in this project.

## 4. Connect the app

Open `js/config.js` and paste your two values:

    window.MOCHI_SB = {
      url: 'https://xxxx.supabase.co',
      key: 'sb_publishable_xxxxxxxx'
    };

The publishable key is designed to be public. The security rules in `schema.sql` (Row Level Security) make sure everyone can read the leaderboard but only change their own row.

## 5. Run it on your computer

    npx serve .

Open http://localhost:3000. Test with two windows: one normal and one private/incognito (each gets its own identity). In both: Menu > Profile > set a name, then Menu > Friends > Join the leaderboard. In one window press **Start a study room**, type the code in the other window and press **Join**. The characters should appear in each other's rooms.

## 6. Save everything to GitHub

    git status
    git add .
    git commit -m "Connect Supabase for friends and study rooms"
    git push

## 7. Publish with GitHub Pages

1. GitHub repo > **Settings > Pages**.
2. **Deploy from a branch**, choose `main` and `/ (root)`, Save.
3. After about a minute the app is live at `https://YOUR-USERNAME.github.io/YOUR-REPO/`.
4. Send that link to your friends.

## Troubleshooting

- **Friends tab says it is switched off:** `js/config.js` still has the placeholder text, or the page needs a hard refresh (Ctrl+F5).
- **"Could not reach the friends service":** check anonymous sign-ins are on (step 3.4) and the URL/key are correct.
- **"Leaderboard unavailable (42501)":** the SQL from step 3.3 did not run; run it again in a new project, or check the policies under Authentication > Policies.
- **Study room error:** in Supabase open Settings > Realtime and make sure public channels are allowed.
- **No data after a while:** free Supabase projects can pause when unused; open the project dashboard and press Restore.
- Your own data (points, rooms, notes, files) lives in your browser. Use **Stats > Download backup** to keep a copy.
