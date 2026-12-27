# Password generator

Generates a random password with a chosen length, numbers and symbols, and copies it.

**Live:** [bishal7448.github.io/react-tutorial/passwordGenerator/](https://bishal7448.github.io/react-tutorial/passwordGenerator/)

## What it teaches

- `useCallback` to keep functions stable between renders.
- `useEffect` to make a new password when an option changes.
- `useRef` to select the text when copying.

## Run it

```bash
cd passwordGenerator
npm install
npm run dev
```

## Good to know

It uses `Math.random()`, which is fine for learning but not for real passwords. Use `crypto.getRandomValues()` for those.

Part of the [React Tutorial](../README.md) workspace.
