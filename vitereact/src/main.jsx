import React, { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'

// const reactElement = {  // React element representation
//     type : 'a', // anchor tag
//     props : {   // attributes for the anchor tag
//         href : 'https://www.google.com',
//         target : '_blank'
//     },
//     children : 'Click Me To Go To Google'   // inner text for the anchor tag
// }

// const anotherElement = (
//     <a href="https://www.google.com" target="_blank">
//         Click Me To Go To Google
//     </a>
// )

const data = "Sample Data";

const reactElement = React.createElement(
    'a',
    {
        href : 'https://www.google.com',
        target : '_blank'
    },
    'Click Me To Go To Google',
    data
)

createRoot(document.getElementById('root')).render(

    reactElement
    // anotherElement

)
