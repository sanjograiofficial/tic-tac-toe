# Tic Tac Toe (React + TypeScript)
A simple but fully functional Tic-Tac-Toe game built using **React + TypeScript**.  
Includes game history (time travel), winner detection, and UI highlights for winning moves.
---
##  Features
-  Classic 3x3 Tic-Tac-Toe gameplay
-  Move history (time travel feature)
-  Winner detection logic
-  Highlight winning row/column/diagonal
-  Built with React functional components
-  Fully typed with TypeScript
---
## Tech Stack

- React
- TypeScript
- CSS (for styling grid)
- Vite
---

## How the Game Works

- The board is a 3x3 grid stored as a **single array of 9 values**
- Players alternate between **X and O**
- After each move, the state is saved into `history`
- Players can jump back to any previous move
- The game checks for a winner after every move

---

## Winner Logic

The game checks all possible winning combinations:

- Rows
- Columns
- Diagonals

If a match is found:
- The winner is returned
- The winning line is highlighted in the UI

---

## Getting Started

### 1. Clone the repository
```bash
git clone https://github.com/your-username/tic-tac-toe.git
```
### 2. Install dependencies
```bash
npm install
```
### 3. Run the App
```bash
npm run dev
```
---