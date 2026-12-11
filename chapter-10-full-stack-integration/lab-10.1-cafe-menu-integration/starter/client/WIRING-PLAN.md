# Wiring plan · Alex's Café Menu

Fill this in BEFORE you write App.jsx (Task 2). Hand it in with your code.
Your name:

## 1. State that lives in App

| State variable | Starts as | Why App (and not a component) owns it |
|---|---|---|
| `items` | `[]` | |
| | | |
| | | |
| | | |

## 2. Worked out on every render (not state)

| Name | Worked out from | Used by |
|---|---|---|
| | | |
| | | |
| | | |

## 3. Props for every component

| Component | Prop | Value I pass from App |
|---|---|---|
| MenuHeader | cafeName | `"Alex's Café"` |
| MenuHeader | availableCount | |
| StatusMessage | | |
| AddItemForm | | |
| CategoryTabs | | |
| MenuList | | |

## 4. Requests and events: who sends what, and how App reacts

| Request (axios) | Sent by (file) | Then calls back | App function | How `items` changes |
|---|---|---|---|---|
| GET `/api/menu` | App (useEffect) | (none) | (none) | |
| POST `/api/menu` | | | | |
| PUT `/api/menu/:id` | | | | |
| DELETE `/api/menu/:id` | | | | |
| (no request) | CategoryTabs | onSelect | | |
