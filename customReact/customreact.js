function customRender(reactElement, container) {    // custom render function
    const domElement = document.createElement(reactElement.type);
    domElement.innerHTML = reactElement.children;

    // domElement.setAttribute('href', reactElement.props.href);
    // domElement.setAttribute('target', reactElement.props.target);

    for(const prop in reactElement.props) {
        if(prop === 'children') continue; // skip children prop
        domElement.setAttribute(prop, reactElement.props[prop]);
    }

    container.appendChild(domElement);
}

const reactElement = {  // React element representation
    type : 'a', // anchor tag
    props : {   // attributes for the anchor tag
        href : 'https://www.google.com',
        target : '_blank'
    },
    children : 'Click Me To Go To Google'   // inner text for the anchor tag
}

const mainContainer = document.querySelector('#root');

customRender(reactElement, mainContainer);
