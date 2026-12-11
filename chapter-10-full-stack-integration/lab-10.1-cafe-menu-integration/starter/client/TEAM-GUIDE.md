# Alex's Café Menu · Team guide

| Who | Owns |
|---|---|
| Jordan (UI team) | `MenuHeader.jsx` |
| Noor (Forms team) | `AddItemForm.jsx` |
| Theo (Lists team) | `MenuList.jsx`, `MenuItemCard.jsx` |
| Riley (UX team) | `CategoryTabs.jsx`, `StatusMessage.jsx` |
| Integration Lead (you) | `App.jsx`, the **TODO (Integration Lead)** blocks, `WIRING-PLAN.md` |
| Back-end team | `menu-api/` (the Café Menu API) |

## The seven rules (same as every team project)

1. **Do not edit a teammate's component**, except inside a `TODO (Integration Lead)` block. Use it as its CONTRACT says.
2. **One home for shared data:** the closest common parent, here `App.jsx`.
3. **Data down, events up.** Callback props are `onSomething`; App's functions are `handleSomething`.
4. **The component where the click happens sends the request** with axios (its TODO). App only loads the list (GET).
5. **Do not store what you can work out** (counts, filtered lists, the list of categories).
6. **The server has the last word.** Call `onAdded` / `onUpdated` / `onDeleted` only after the API says OK, with what it sent back.
7. **Every item in a list has a `key`**: `key={item._id}`.
