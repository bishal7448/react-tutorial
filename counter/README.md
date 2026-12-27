# Counter

A counter that shows why state needs `useState` and how React batches updates.

**Live:** [bishal7448.github.io/react-tutorial/counter/](https://bishal7448.github.io/react-tutorial/counter/)

## What it teaches

- A normal variable changes but the screen does not, because React does not re-render.
- Calling `setCounter(counter + 1)` five times adds one, because every call sees the same value.
- Passing a function, `setCounter(prev => prev + 1)`, uses the latest value each time.

## Run it

```bash
cd counter
npm install
npm run dev
```

Part of the [React Tutorial](../README.md) workspace.
