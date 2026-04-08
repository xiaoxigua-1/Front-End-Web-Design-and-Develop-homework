# GitHub Scout

A simple Vue 3 app to search GitHub repositories by username.

## My Question

> "Build the UI based on step one. Then point it out to me: which line of code is responsible for 'remembering' the name I typed? What does that line look like?"

This was my key question — I wanted to understand *where* the data lives in the code.

## The Analogy That Helped

The AI explained `ref` using the **"labeled box"** analogy:

> Think of `ref` like a magic box with a label on it. When you type in the box, Vue automatically puts your words inside this `searchName` box. Anytime you need to remember what the user typed, you just look inside this box.

So instead of thinking about "reactivity" or "state management", I just picture a physical box with a label. Simple!

## The Answer

Line 5 in `src/App.vue`:

```javascript
const searchName = ref('')
```

This is the "box" that remembers what you type in the search field.

---

## State, v-if, and Screen Update

### State（資料狀態）

**Everyday Analogy**: Think of a **whiteboard** in your house.

- The whiteboard says "what to buy today"
- You see it and know what to buy
- When someone erases and writes something new, what you see changes

In code, these "whiteboards" are **state**:

| Whiteboard | Code | Purpose |
|------------|------|---------|
| Search box text | `searchName = ref('')` | Remembers username you typed |
| Found repo list | `repos = ref([])` | Stores data from GitHub |
| Searched yet? | `searched = ref(false)` | Shows "no results" message |
| Loading? | `loading = ref(false)` | Button shows "Searching..." |

### v-if（Show/Hide）

**Everyday Analogy**: Think of a **light switch**.

- `v-if="repos.length > 0"` → Result area switch
  - If results found (`repos.length > 0`), light turns on, results appear
  - If none found, light turns off, this area disappears

- `v-if="repo.language"` → Language badge switch
  - If repo has language (like JavaScript), badge shows
  - If none, badge doesn't show

### How the Screen Updates

```
1. You type in the search box
   ↓
2. searchName whiteboard gets written
   ↓
3. GitHub returns data
   ↓
4. repos whiteboard gets written (Array)
   ↓
5. v-if checks: repos.length > 0? → YES! Turn on light
   ↓
6. Screen shows result list
```

Simple: **Whiteboard content changes → Switch automatically checks → Light on or off**.

This is Vue's magic — you don't update the screen yourself, Vue does it for you!

---

## How to Run

```bash
npm install
npm run dev
```

## Project Structure

```
src/
├── App.vue         # Main UI component
├── main.js        # App entry point
├── assets/       # Styles and images
└── components/   # Reusable pieces
```