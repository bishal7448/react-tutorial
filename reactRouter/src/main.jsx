import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, createRoutesFromElements, RouterProvider, Route } from 'react-router-dom'
import Router from './Router.jsx'
import { Home, About, Contact, Login, User, Github, githubInfoLoader } from './components/index.js'

// const router = createBrowserRouter([
//   {
//     path: '/',
//     element: <Router />,
//     children: [
//       {
//         path: '',
//         element: <Home />
//       },
//       {
//         path: 'about',
//         element: <About />
//       },
//       {
//         path: 'contact',
//         element: <Contact />
//       }
//     ]
//   }
// ])

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path='/' element={<Router />}>
      <Route path='' element={<Home />} />
      <Route path='about' element={<About />} />
      <Route path='contact' element={<Contact />} />
      <Route path='login' element={<Login />} />
      <Route path='user/:userId' element={<User />} />
      <Route path='github' loader={githubInfoLoader} element={<Github />} />
    </Route>
  ),
  { basename: import.meta.env.BASE_URL } // lets the app run from a sub-folder, such as GitHub Pages
)

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router}/>
  </StrictMode>,
)
