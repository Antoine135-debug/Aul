# Imprint

Learn a little about everything, in five-minute lessons. Imprint is a web app you can add to your phone's home screen. It has 23 topics and 121 lessons, plus an atlas of 197 countries with a capitals quiz, with daily goals, streaks and reviews that bring questions back before you forget them.

## Put it online (free)

1. On GitHub, open **Settings**, then **Pages**.
2. Under **Build and deployment**, set the source to **Deploy from a branch**.
3. Choose the branch that holds these files and the `/ (root)` folder, then **Save**.
4. After a minute or two the site is live at `https://<your-username>.github.io/<repository>/`.

## Add it to your home screen

- **iPhone or iPad:** open the site in Safari, tap **Share**, then **Add to Home Screen**.
- **Android:** open it in Chrome, open the menu, then tap **Install app** or **Add to Home screen**.

After the first visit it also works offline. Progress is saved on the device only. Use the backup code on the **You** screen to move it.

## Run it on your computer

There is nothing to build. In this folder, run `python3 -m http.server`, then open <http://localhost:8000>.

## Add lessons

The cards and quizzes are in `content.js`, and the longer lecture text is in `lectures.js`. Each format is explained at the top of its file. Run `node check-content.js` afterwards to catch mistakes. Add new lessons at the **end** of a topic, because saved progress refers to a lesson by its position. A new topic also needs a picture in `art.js`.

## Files

| File | What it does |
| --- | --- |
| `content.js` | Topics, lessons and questions |
| `lectures.js` | The longer text and closing story of each lecture |
| `atlas.js` | Countries, capitals, history and both world wars |
| `art.js` | Topic pictures, icons and Inky the mascot |
| `app.js` | Screens, lessons, progress and reviews |
| `styles.css` | How it looks, in light and dark |
| `sw.js`, `manifest.webmanifest` | Home screen install and offline use |

The Gabarito and Figtree fonts are under the SIL Open Font License (see `fonts/`).
