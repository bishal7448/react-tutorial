# React Tutorial

Thirteen small React apps, each built to learn one idea, from a first component to routing and global state.

**Live gallery:** [bishal7448.github.io/react-tutorial/](https://bishal7448.github.io/react-tutorial/)

## The apps

| App | What it teaches | Live |
| :--- | :--- | :---: |
| [**Counter**](counter) | useState and why updates are batched | [Open](https://bishal7448.github.io/react-tutorial/counter/) |
| [**Background changer**](bgChanger) | Event handlers and inline styles | [Open](https://bishal7448.github.io/react-tutorial/bgChanger/) |
| [**Password generator**](passwordGenerator) | useCallback, useEffect and useRef | [Open](https://bishal7448.github.io/react-tutorial/passwordGenerator/) |
| [**Currency converter**](currencyConvertor) | A custom hook that fetches live rates | [Open](https://bishal7448.github.io/react-tutorial/currencyConvertor/) |
| [**To-do list**](todolist) | Context API with local storage | [Open](https://bishal7448.github.io/react-tutorial/todolist/) |
| [**Redux to-do**](redux) | Redux Toolkit slices and a store | [Open](https://bishal7448.github.io/react-tutorial/redux/) |
| [**React Router**](reactRouter) | Nested routes, params and loaders | [Open](https://bishal7448.github.io/react-tutorial/reactRouter/) |
| [**Theme switcher**](theamSwitcher) | Light and dark mode through context | [Open](https://bishal7448.github.io/react-tutorial/theamSwitcher/) |
| [**Mini context**](miniContext) | Sharing a user with the Context API | [Open](https://bishal7448.github.io/react-tutorial/miniContext/) |
| [**Props card**](tailwindcss_props) | Passing props to a component | [Open](https://bishal7448.github.io/react-tutorial/tailwindcss_props/) |
| [**Custom React**](customReact) | Rendering an element without React | [Open](https://bishal7448.github.io/react-tutorial/customReact/) |
| [**Hello Vite**](vitereact) | React.createElement without JSX | [Open](https://bishal7448.github.io/react-tutorial/vitereact/) |
| [**Hello CRA**](basicreact) | The smallest Create React App | [Open](https://bishal7448.github.io/react-tutorial/basicreact/) |

## Suggested order

1. **Components:** Hello CRA, Hello Vite, Custom React, Props card
2. **State and effects:** Counter, Background changer, Password generator
3. **Fetching and sharing data:** Currency converter, Mini context, Theme switcher, To-do list
4. **Bigger apps:** React Router, Redux to-do

## Run an app

You need Node.js 20.19 or later.

```bash
git clone https://github.com/bishal7448/react-tutorial.git
cd react-tutorial/counter
npm install
npm run dev
```

Two apps differ: `basicreact` starts with `npm start`, and `customReact` only needs its `index.html` opened in a browser.

## How the live gallery is built

`website/` holds the gallery page. On every push to `main`, GitHub Actions runs `build-site.sh`, which builds each app and publishes them together on GitHub Pages. To build it yourself:

```bash
bash build-site.sh      # output goes to _site/
```
