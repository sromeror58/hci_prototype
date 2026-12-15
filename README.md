# LearnPath

LearnPath is an interactive coursework prototype of a student course workspace. It explores a more consistent way to move through the kind of information students look for in the University of Edinburgh's Learn platform: weekly teaching files, assessment requirements, and resources that open outside the course.

The prototype is a design demonstration informed by exploratory coursework research. It is not the University of Edinburgh Learn service, it does not connect to university systems, and it has not been evaluated with students.

## Features

Each enrolled course opens into the same workspace. The sidebar is always **Overview**, **Lecture Materials**, **Assignments**, **Announcements**, and **More Resources**. Course-specific material is added inside those sections, rather than as a new top-level menu for every course.

- **My Courses.** Enrolled courses are separate cards. Choosing a card opens that course only.
- **Overview.** The course description, teaching team, office hours, and weekly timetable are on one page, with a link to the latest announcement.
- **Lecture Materials.** Weeks are labelled modules. File and reading names describe the contents before they are opened. Week 4 includes lecture slides, tutorial notes, and a named reading.
- **Assignments.** The current deadline, requirements, marking rubric, and delivery method are on one page. A changed deadline is distinguished from the earlier date and linked to the announcement that records the change. An in-person presentation shows the time, room, and delivery instructions, and does not offer a file hand-in.
- **External reading.** A reading keeps its title, authors, and destination on a preview page. Opening the simulated library still shows that title, and one action returns to the reading in the course.
- **Other courses.** Introduction to Databases and Distributed Systems use the same workspace with their own sample materials.

These choices respond to navigation problems observed in a small exploratory study: vague folder names, assessment details split across pages, a deadline that had changed, an in-person assessment, and an external library page that no longer showed the resource title. The interface is a proposal for making those destinations easier to recognise. It is not evidence that the problems have been solved.

## Technologies

- React 19 and React DOM
- TypeScript
- Vite 8
- Tailwind CSS 4
- React Router 7, using `HashRouter` so course links survive refresh on GitHub Pages
- Lucide React for icons that are always paired with text
- Vitest, Testing Library, and ESLint for checks

Course content lives in typed local files under `src/data`. There is no backend, database, or sign-in.

## Prerequisites

- Node.js 20 or newer
- npm 10 or newer

The commands below were run with **Node.js v25.6.1** and **npm 11.9.0**. `npm ci` may warn that Vitest's engines field does not list Node.js 25. Installation and `npm test` still completed on that version. The GitHub Actions workflow installs the current Node.js LTS release, which is inside Vitest's supported range.

## Local Installation

```bash
git clone https://github.com/sromeror58/hci_prototype.git
cd hci_prototype
npm ci
```

`npm ci` installs the exact dependency tree in `package-lock.json`.

## Running the Application

```bash
npm run dev
```

Open the address printed in the terminal. With the base path used by this repository, that address is:

[http://localhost:5173/hci_prototype/](http://localhost:5173/hci_prototype/)

The development server reloads as files change. Stop it with Ctrl+C.

## Production Build

```bash
npm run build
npm run preview
```

`npm run build` typechecks the project, writes the static site to `dist/`, and copies `index.html` to `dist/404.html`.

`npm run preview` serves that build. Open the address printed in the terminal. For this repository it is:

[http://localhost:4173/hci_prototype/](http://localhost:4173/hci_prototype/)

Other checks:

```bash
npm run lint
npm test
```

## Live Demo

GitHub Actions is set up to publish the production build to GitHub Pages from this repository: [sromeror58/hci_prototype](https://github.com/sromeror58/hci_prototype).

**Pages address:** [https://sromeror58.github.io/hci_prototype/](https://sromeror58.github.io/hci_prototype/)

That is the project-site address for this repository. It does not load the prototype yet. The first workflow run built the site, then stopped at **Setup Pages** because GitHub Pages is not set to deploy from GitHub Actions. The repository page itself is not the running prototype.

To publish the site:

1. Open **Settings → Pages → Build and deployment** and set **Source** to **GitHub Actions**.
2. On the [Actions tab](https://github.com/sromeror58/hci_prototype/actions), re-run **Deploy static content to Pages**. The workflow file is `.github/workflows/deploy.yml`. Later pushes to `main` start it automatically.
3. When the workflow succeeds, **Settings → Pages** shows the published URL.
4. Open that URL in a private browser window. No account and no install are required.

The workflow sets the Vite base path from the repository name (`/hci_prototype/` for this repository). The same fallback is in `vite.config.ts`. Change `VITE_BASE_PATH` there only if you build locally for a differently named repository. Routes use a hash (`/#/courses/hci/overview`), so refreshing a course page still loads the app.

Once that workflow succeeds, these addresses open the main screens:

- [My Courses](https://sromeror58.github.io/hci_prototype/#/)
- [HCI overview](https://sromeror58.github.io/hci_prototype/#/courses/hci/overview)
- [Week 4 materials](https://sromeror58.github.io/hci_prototype/#/courses/hci/materials?week=week-4)
- [Week 4 lecture slides](https://sromeror58.github.io/hci_prototype/#/courses/hci/materials/week-4/resources/hci-week-4-slides)
- [Coursework 2](https://sromeror58.github.io/hci_prototype/#/courses/hci/assignments/coursework-2)
- [Deadline announcement](https://sromeror58.github.io/hci_prototype/#/courses/hci/announcements/cw2-deadline-change)
- [Seminar presentation](https://sromeror58.github.io/hci_prototype/#/courses/hci/assignments/seminar-presentation)
- [Week 4 reading](https://sromeror58.github.io/hci_prototype/#/courses/hci/materials/week-4/resources/hci-week-4-reading)
- [Simulated library record](https://sromeror58.github.io/hci_prototype/#/library-demo/hci/hci-week-4-reading)

## Prototype Walkthrough

No sign-in is required. The same three journeys can be followed on the local server or the published site.

### 1. Find the Week 4 lecture slides

1. Open **My Courses**.
2. Select **Human-Computer Interaction**.
3. Select **Lecture Materials**. The sidebar stays on that section.
4. Expand **Week 4 · Prototyping and user-centred design**.
5. Open **Lecture slides: Prototyping and User-Centred Design**.
6. Read the sample preview. Use **Back to Week 4** or the breadcrumb to return. **Lecture Materials** remains selected.

### 2. Find an assessment's current deadline and delivery method

1. In Human-Computer Interaction, select **Assignments**.
2. Open **Coursework 2: Design Pictorial**.
3. Read the **Current deadline** (Thursday 18 December 2026, 16:00, UK time). The earlier date is labelled **Previous deadline. Do not use.**
4. Read **Requirements**, **Marking rubric**, and **Online hand-in** on the same page.
5. Select **See deadline announcement**, then **Back to Coursework 2: Design Pictorial**.
6. Return to **Assignments** and open **Seminar presentation**. The page shows the presentation time, room, and in-person instructions. There is no file hand-in.

### 3. Open a reading without losing its title

1. Open **Lecture Materials** and expand **Week 4**.
2. Select **Interaction Design: Beyond Human-Computer Interaction**.
3. Check the authors, the destination **University Library — simulated**, and the course and week.
4. Select **Open simulated library view**. The catalogue is marked as simulated and still shows the book title.
5. Select **Return to HCI Week 4 reading**. That returns to the reading in the course. **Back to Week 4** returns to the expanded week.

You can also open **Introduction to Databases** or **Distributed Systems** from **My Courses**, use the same five sections, and return with **My Courses** in the header or the breadcrumb.

## Limitations

- All courses, staff, rooms, deadlines, files, and announcements are sample data for this prototype.
- Nothing is loaded from the University of Edinburgh Learn platform, the library, or any other live service.
- The library page is a simulated catalogue. It does not search a collection or ask for a sign-in.
- The prototype does not accept submissions, record attendance, or change a deadline.
- It has not been tested with students. The layout is a design proposal, not a measured improvement.
- LearnPath is not an official University of Edinburgh application.
