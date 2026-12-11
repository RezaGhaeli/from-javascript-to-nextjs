# Campus Book Store · Team guide

How we work together on the front end. Read before you open a pull request.

| Who | Owns |
|---|---|
| Maya (UI team) | `Header.jsx`, `StatsBar.jsx` |
| Leo (Forms team) | `AddBookForm.jsx` |
| Priya (Lists team) | `BookList.jsx`, `BookCard.jsx` |
| Sam (UX team) | `FilterBar.jsx`, `StatusMessage.jsx` |
| Integration Lead | `App.jsx`, and the `TODO (Integration Lead)` blocks in `AddBookForm.jsx` and `BookCard.jsx` |
| Back-end team | `book-api/` (the Book Store API) |

## The seven rules

1. **Stay out of a teammate's code, except their TODO blocks.** Use each component as its
   CONTRACT says. The only lines you may write in a teammate's file are inside a block marked
   `TODO (Integration Lead)`.
2. **One home for shared data.** Data that two components need lives in their closest
   common parent. For us that is `App.jsx`.
3. **Data down, events up.** Data goes down as props. Things that happen come back up as
   callback props named `onSomething`. The functions in App are named `handleSomething`.
4. **The component where the click happens sends the request, with axios.** The form
   sends the POST, the card sends the PUT and the DELETE. App only loads the list (GET).
5. **Do not store what you can work out.** Counts, filtered lists and totals are computed
   from state on every render, not kept in their own state.
6. **The server has the last word.** Call `onAdded`, `onUpdated` or `onDeleted` only after
   the server said OK, and pass on what it sent back (for example the new `_id`).
7. **Every item in a list has a `key`**, and we use the database id: `key={book._id}`.
