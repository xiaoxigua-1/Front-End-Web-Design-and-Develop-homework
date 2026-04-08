# How a Photo Appears on a Webpage
## Explained Like You're 10

### The Magic Journey of a Photo Search

Imagine you want to find a picture of a cute cat. Here's what happens, step by step:

---

**Step 1: You type in the search box**
- Think of the search box like a magic mailbox
- When you type "cute cat", you're writing a letter
- The letter says: "Hey, I want to see a cute cat picture!"

**Step 2: You click the button**
- The button is like pressing "Send" on your letter
- It tells your computer: "Okay, I'm ready to send this letter!"

**Step 3: Your computer sends the letter to the server**
- Your computer is like a mail carrier
- It picks up your letter and runs it through the internet tubes
- Just like a mail truck drives on roads, your letter drives on internet wires

**Step 4: The server gets your letter and looks for the picture**
- The server is like a giant library full of trillions of pictures
- It opens your letter and says: "Hmm, they want a cute cat"
- It searches through all the pictures to find one that matches

**Step 5: The server sends the picture back**
- The server finds a cute cat picture!
- It wraps the picture in a package and sends it back
- The package travels through the internet tubes to your computer

**Step 6: Your computer gives you the picture**
- Your computer unwraps the package
- It removes the wrapper and shows you the cute cat picture
- Ta-da! The photo appears on your screen!

---

### Simple Summary
```
You type → Click button → Letter travels through internet → 
Server finds picture → Picture travels back → Photo appears!
```

### Think of It Like Ordering Food
1. You write down what you want (type in box)
2. You give your order to the waiter (click button)
3. The waiter runs to the kitchen (internet)
4. The cook finds your food (server searches)
5. The waiter brings your food back (picture returns)
6. You eat your food (photo appears!)

---

### What's Actually Happening (For Grown-Ups)
- **Frontend**: The search box, button, and photo display (what you see)
- **Backend API**: The server that receives requests and returns data
- **HTTP Request**: The "letter" traveling over the internet
- **DOM Update**: The browser showing the new picture on the page

---

## Code-Level Flow

When you understand the code, here's what happens:

```
User types name
    ↓
input box (v-model) → searchName ref gets updated ← "whiteboard" changes
    ↓
Click Search button
    ↓
fetch() sends request to GitHub API ← "letter" travels on internet
    ↓
GitHub returns JSON data ← "package" comes back
    ↓
repos ref = data.map(...) ← "whiteboard" gets written
    ↓
v-if="repos.length > 0" checks ← "light switch" checks
    ↓
Result list shows on screen ← "light turns on"
```

### The Key Parts in Code

- **State** (whiteboards): `ref('')` and `ref([])` store your data
- **v-if** (light switches): Show or hide parts of the page
- **v-model** (telephone line): Connects input box to the state box