# From JavaScript to Next.js — Companion Code

Companion code for the book **From JavaScript to Next.js: Building Full Stack Web Applications with MERN and Next.js** by Reza Ghaeli.

The folders follow the book: one folder per chapter, and inside it one folder per section and per lab. Appendix B of the book explains how to use them.

## How to use this repository

| Folder | What it holds | How to use it |
|---|---|---|
| `starter/` | The project as it is when a tutorial or lab begins | Copy it to your own working folder and build from there. |
| `checkpoints/step-NN-name/` | The complete project at the end of one tutorial step | Compare it with your code when something does not work, or copy it to catch up. |
| `checkpoints/task-N-name/` | The same for the tasks of a step-by-step lab (Lab 7.1) | As above. |
| `final/` | The finished project of a tutorial | Read it at the end, or use it as a reference. |
| `exercise/` | A practice exercise at the end of a Chapter 6 hook tutorial | Try `exercise/starter/` first, then compare with `exercise/solution/`. |

- Projects never include `node_modules/` or `.env` files. Run `npm install` in a folder that has a `package.json` before you start it.
- Where a project has `.env.example` (or `.env.local.example` in Next.js), copy it to `.env` (or `.env.local`) and fill in your own values. Never commit real keys.
- Plain HTML/React-from-CDN examples need no install: open the folder in VS Code and use **Open with Live Server**.
- To get everything at once, use **Code → Download ZIP** on GitHub, or `git clone`.

Lab solutions are not included. Labs are for practice: build them yourself from the tutorials.

## Folder map

### Chapter 1 · Full Stack, JavaScript and Node.js
No folder. The examples are short and typed from the text, and Lab 1.1 has you create every file.

### Chapter 2 · Express and Server-Side Rendering — [`chapter-02-express-and-ssr`](chapter-02-express-and-ssr)
| Book | Folder |
|---|---|
| 2.1 Building a Web Server with Express | `2.1-express-web-server/` (Express 1 to Express 9, one folder per stage) |
| 2.2 Server-Side Rendering with Express | `2.2-ssr-with-express/` (the multiplication app) |
| 2.3 Server-Side Rendering with Pug | `2.3-ssr-with-pug/` (PUG-1 to PUG-5) |
| Labs 2.1–2.3 | Start from the Section 2.2 app |
| Lab 2.4 Convert a Page to Pug | `lab-2.4-convert-a-page-to-pug/starter/` |

### Chapter 3 · Async JavaScript, Fetch and Middleware — [`chapter-03-async-fetch-and-middleware`](chapter-03-async-fetch-and-middleware)
| Book | Folder |
|---|---|
| 3.1–3.2 Promises | `3.2-promise-demos/` (the three promise demos) |
| 3.3–3.4 JSON and Fetch | `3.4-fetch-examples/` (the fetch examples) |
| 3.6 Middleware in Express | `3.6-express-middleware/` (two middleware apps) |
| Lab 3.1 Promises and Async: The Coffee-Order Simulation | `lab-3.1-coffee-order-simulation/starter/` |
| Labs 3.2–3.4 | No files: you build each page |

### Chapter 4 · React Basics — [`chapter-04-react-basics`](chapter-04-react-basics)
| Book | Folder |
|---|---|
| 4.1 React Basics with a Habit Tracker | `4.1-habit-tracker/` (01-create-element to 06-map-and-keys) |
| 4.2 Movie Night, Part 1: Elements, JSX and Props | `4.2-movie-night-part-1/` (`starter/` and `checkpoints/`) |
| Lab 4.1 Café Menu Board | `lab-4.1-cafe-menu-board/starter/` |

### Chapter 5 · State and Stateful Components — [`chapter-05-state`](chapter-05-state)
| Book | Folder |
|---|---|
| 5.1 Habit Tracker State, Step by Step | `5.1-habit-tracker-state/` (01-class-component to 10-hooks) |
| 5.2 Movie Night, Part 2: State | `5.2-movie-night-part-2/` (`starter/` and `checkpoints/`) |
| Lab 5.1 Café Order Tally | `lab-5.1-cafe-order-tally/starter/` |
| Lab 5.2 Pet Adoption Board | `lab-5.2-pet-adoption-board/starter/` (photo credits in `images/IMAGE-CREDITS.txt`) |

### Chapter 6 · React Hooks — [`chapter-06-react-hooks`](chapter-06-react-hooks)
| Book | Folder |
|---|---|
| 6.1 useState, Step by Step | `6.1-usestate/` (`starter/` and `checkpoints/`) |
| 6.2 useEffect, Step by Step | `6.2-useeffect/` (examples and `exercise/`) |
| 6.3 useRef, Step by Step | `6.3-useref/` |
| 6.4 useContext, Step by Step | `6.4-usecontext/` |
| 6.5 useMemo, Step by Step | `6.5-usememo/` |
| 6.6 useTransition, Step by Step | `6.6-usetransition/` |
| 6.7 Movie Night, Part 3: All the Hooks | `6.7-movie-night-part-3/` (`starter/` and `checkpoints/`) |
| 6.8 From CDN to Vite | `6.8-from-cdn-to-vite/timer-vite/` |
| Lab 6.1 Café Hooks | `lab-6.1-cafe-hooks/starter/` |

### Chapter 7 · React Router — [`chapter-07-react-router`](chapter-07-react-router)
| Book | Folder |
|---|---|
| 7.1 React Router, Step by Step | `7.1-react-router/` (`starter/` and `checkpoints/`, Vite) |
| 7.2 Movie Night, Part 4: Routing | `7.2-movie-night-part-4/` (`starter/` and `checkpoints/`, Vite) |
| Lab 7.1 Café Router | `lab-7.1-cafe-router/` (`starter/` and `checkpoints/` for every task) |

### Chapter 8 · REST APIs, MongoDB and Mongoose — [`chapter-08-rest-apis-mongodb-mongoose`](chapter-08-rest-apis-mongodb-mongoose)
| Book | Folder |
|---|---|
| 8.1 Build a REST API with Express | `8.1-rest-api-with-express/` (Quote API: `starter/`, `checkpoints/`, `final/`) |
| 8.2 MongoDB and Mongoose, Step by Step | `8.2-mongodb-and-mongoose/` (Book Store API: `starter/`, `checkpoints/`, `final/`) |
| Lab 8.1 Café Menu API | `lab-8.1-cafe-menu-api/starter/` (with `check.js`) |

### Chapter 9 · Authentication and Authorization — [`chapter-09-authentication`](chapter-09-authentication)
| Book | Folder |
|---|---|
| 9.1 Log In, Lock Down: Auth with Supabase | `9.1-auth-with-supabase/` (`starter/`, `checkpoints/`, `sql/setup.sql`) |
| 9.2 Log In, Lock Down (MERN): Auth with Clerk | `9.2-auth-with-clerk-and-mern/` (`starter/client/`, `checkpoints/` with client and API) |
| Lab 9.1 Café Guestbook with Supabase | `lab-9.1-cafe-guestbook-supabase/starter/` |
| Lab 9.2 Café Guestbook with Clerk and MERN | `lab-9.2-cafe-guestbook-clerk-mern/starter/` |

### Chapter 10 · Full Stack Integration — [`chapter-10-full-stack-integration`](chapter-10-full-stack-integration)
| Book | Folder |
|---|---|
| 10.1 Wire It Up with Axios | `10.1-wire-it-up-with-axios/` (`starter/` with book-api and client, `checkpoints/`) |
| 10.2 Deploying Your MERN App on Vercel | Uses the finished 10.1 project |
| Lab 10.1 Café Menu Integration with Axios | `lab-10.1-cafe-menu-integration/starter/` (menu-api, client) |

### Chapter 11 · Next.js — [`chapter-11-nextjs`](chapter-11-nextjs)
| Book | Folder |
|---|---|
| 11.1 One Project, Front to Back with Next.js | `11.1-nextjs-todo-app/checkpoints/` (one Next.js project per step, plus `appendix-auth/`) |
| Lab 11.1 Café Specials in Next.js | `lab-11.1-cafe-specials/starter/` (with `check.mjs`) |

### Appendix C · Styling React Apps with Tailwind CSS — [`appendix-c-tailwind-campus-events`](appendix-c-tailwind-campus-events)
`checkpoints/step-02` to `step-10`: one complete Vite + React + Tailwind CSS project per step (`step-10` is the finished app).

## Requirements
Node.js 22.12 or newer, VS Code with the Live Server extension, and a free MongoDB Atlas account from Chapter 8 on. Appendix A of the book walks through the setup.

## Copyright
© 2026 Reza Ghaeli. All rights reserved unless a license file says otherwise. The Pet Adoption Board photos are CC0 images from Wikimedia Commons; see that lab's `IMAGE-CREDITS.txt`.
