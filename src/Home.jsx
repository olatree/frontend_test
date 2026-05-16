// import React, { useState, useEffect, useCallback } from "react";

// // ─── 100 QUESTIONS ───────────────────────────────────────────────────────────
// const ALL_QUESTIONS = [
//   // HTML (20)
//   { cat: "HTML", q: "What does 'semantic HTML' mean?", correct: "Using elements that convey meaning about their content", options: ["Using only lowercase tag names", "Using elements that convey meaning about their content", "Writing HTML without any CSS classes"] },
//   { cat: "HTML", q: "What does the DOCTYPE html declaration do?", correct: "Tells the browser to use standards mode rendering", options: ["Defines the document's language", "Tells the browser to use standards mode rendering", "Links the HTML file to a CSS stylesheet"] },
//   { cat: "HTML", q: "What is the difference between id and class attributes?", correct: "id must be unique per page; class can be shared by many elements", options: ["id is for styling only, class is for JavaScript", "id must be unique per page; class can be shared by many elements", "id can only be used on div elements"] },
//   { cat: "HTML", q: "What is the difference between href and src?", correct: "href links to an external resource; src embeds a resource into the page", options: ["href is for images; src is for links", "href links to an external resource; src embeds a resource into the page", "They are identical and interchangeable"] },
//   { cat: "HTML", q: "What does 'defer' do on a script tag?", correct: "Downloads in parallel, executes after HTML parsing is complete", options: ["Prevents the script from ever loading", "Downloads in parallel, executes after HTML parsing is complete", "Makes the script execute before any HTML is parsed"] },
//   { cat: "HTML", q: "What does 'async' do on a script tag?", correct: "Downloads in parallel and executes immediately when ready, out of order", options: ["Delays execution until the user scrolls", "Downloads in parallel and executes immediately when ready, out of order", "Prevents the script from blocking other scripts"] },
//   { cat: "HTML", q: "What are data attributes used for?", correct: "Storing custom data directly on HTML elements, accessible via JavaScript", options: ["Applying CSS styles to elements", "Storing custom data directly on HTML elements, accessible via JavaScript", "Setting ARIA roles for accessibility"] },
//   { cat: "HTML", q: "What is the purpose of the alt attribute on an image?", correct: "Provides alternative text for accessibility and when the image fails to load", options: ["Sets the image title shown on hover", "Provides alternative text for accessibility and when the image fails to load", "Defines the image file format"] },
//   { cat: "HTML", q: "What does the meta viewport tag do?", correct: "Controls how the page scales and displays on mobile devices", options: ["Sets the browser tab title", "Controls how the page scales and displays on mobile devices", "Defines the character encoding of the page"] },
//   { cat: "HTML", q: "What is the difference between block and inline elements?", correct: "Block elements start on a new line and fill full width; inline elements flow within text", options: ["Block elements are for layout; inline elements are for styling only", "Block elements start on a new line and fill full width; inline elements flow within text", "Block elements cannot contain inline elements"] },
//   { cat: "HTML", q: "What is the purpose of the label element in forms?", correct: "Associates descriptive text with a form input, improving accessibility", options: ["Adds a visible title above the form", "Associates descriptive text with a form input, improving accessibility", "Validates form input before submission"] },
//   { cat: "HTML", q: "What does the tabindex attribute do?", correct: "Controls the order in which elements receive keyboard focus", options: ["Sets the z-index of an element", "Controls the order in which elements receive keyboard focus", "Marks an element as a tab panel"] },
//   { cat: "HTML", q: "What is an ARIA attribute?", correct: "An attribute that improves accessibility by conveying roles and states to assistive technologies", options: ["A deprecated HTML4 feature for styling", "An attribute that improves accessibility by conveying roles and states to assistive technologies", "An attribute used only in SVG elements"] },
//   { cat: "HTML", q: "What does the required attribute do on an input?", correct: "Prevents form submission if the field is empty", options: ["Adds a red border to the input automatically", "Prevents form submission if the field is empty", "Makes the input read-only"] },
//   { cat: "HTML", q: "What is the difference between article and section elements?", correct: "article is self-contained content; section groups related content within a page", options: ["They are identical — both are generic containers", "article is self-contained content; section groups related content within a page", "section is for navigation; article is for the main body"] },
//   { cat: "HTML", q: "What does the figure element represent?", correct: "Self-contained content like images or diagrams, optionally with a caption via figcaption", options: ["A container for background images only", "Self-contained content like images or diagrams, optionally with a caption via figcaption", "An animated SVG element"] },
//   { cat: "HTML", q: "What is the difference between strong and b elements?", correct: "strong conveys importance semantically; b is purely visual bold with no semantic meaning", options: ["They are identical in all browsers", "strong conveys importance semantically; b is purely visual bold with no semantic meaning", "strong is for screen readers only; b applies bold styling"] },
//   { cat: "HTML", q: "What does the canvas element do?", correct: "Provides a bitmap drawing surface controllable via JavaScript", options: ["Embeds external web pages inside your page", "Provides a bitmap drawing surface controllable via JavaScript", "Displays SVG graphics declaratively"] },
//   { cat: "HTML", q: "What is the purpose of the nav element?", correct: "Semantically marks a block of navigation links", options: ["Creates a fixed sidebar automatically", "Semantically marks a block of navigation links", "Wraps only the top header navigation"] },
//   { cat: "HTML", q: "What does charset=UTF-8 in a meta tag do?", correct: "Declares the character encoding so the browser renders text correctly", options: ["Sets the page language to English", "Declares the character encoding so the browser renders text correctly", "Compresses HTML before sending it to the browser"] },

//   // CSS (25)
//   { cat: "CSS", q: "What is the CSS box model made of?", correct: "Content, padding, border, and margin", options: ["Header, body, footer, and sidebar", "Content, padding, border, and margin", "Width, height, color, and position"] },
//   { cat: "CSS", q: "What does box-sizing: border-box do?", correct: "Makes width include padding and border, not just content", options: ["Adds a border to every element automatically", "Makes width include padding and border, not just content", "Prevents elements from overflowing their container"] },
//   { cat: "CSS", q: "What is CSS specificity?", correct: "The system determining which CSS rule wins when multiple rules target the same element", options: ["The order in which CSS rules are written in the file", "The system determining which CSS rule wins when multiple rules target the same element", "The precision of a CSS selector's syntax"] },
//   { cat: "CSS", q: "What does position: absolute do?", correct: "Removes the element from normal flow and positions it relative to its nearest positioned ancestor", options: ["Fixes the element to the top of the viewport", "Removes the element from normal flow and positions it relative to its nearest positioned ancestor", "Positions the element relative to the viewport only"] },
//   { cat: "CSS", q: "What does position: sticky do?", correct: "Acts like relative until a scroll threshold is reached, then behaves like fixed", options: ["Permanently glues an element to the top of the page", "Acts like relative until a scroll threshold is reached, then behaves like fixed", "Prevents the element from scrolling horizontally"] },
//   { cat: "CSS", q: "What is Flexbox best suited for?", correct: "One-dimensional layouts — distributing space along a single row or column", options: ["Complex two-dimensional page layouts", "One-dimensional layouts — distributing space along a single row or column", "Adding CSS animations to elements"] },
//   { cat: "CSS", q: "What is CSS Grid best suited for?", correct: "Two-dimensional layouts controlling both rows and columns simultaneously", options: ["Aligning a single row of items", "Two-dimensional layouts controlling both rows and columns simultaneously", "Creating responsive typography"] },
//   { cat: "CSS", q: "What is the difference between em and rem units?", correct: "em is relative to the parent's font-size; rem is always relative to the root html element", options: ["em is for margins; rem is for font sizes only", "em is relative to the parent's font-size; rem is always relative to the root html element", "They are the same — both relative to the root element"] },
//   { cat: "CSS", q: "What does display: none do vs visibility: hidden?", correct: "display: none removes the element from flow entirely; visibility: hidden hides it but preserves its space", options: ["They are identical in every way", "display: none removes the element from flow entirely; visibility: hidden hides it but preserves its space", "visibility: hidden also removes the element from document flow"] },
//   { cat: "CSS", q: "What is a CSS pseudo-element?", correct: "A keyword styling a specific part of an element, like ::before or ::after", options: ["A class added temporarily by JavaScript", "A keyword styling a specific part of an element, like ::before or ::after", "An element that only exists in the virtual DOM"] },
//   { cat: "CSS", q: "What is a CSS pseudo-class?", correct: "A keyword that selects elements based on their state or position, like :hover or :nth-child", options: ["A class defined inside a CSS variable", "A keyword that selects elements based on their state or position, like :hover or :nth-child", "A selector that only targets empty elements"] },
//   { cat: "CSS", q: "What are CSS custom properties (variables)?", correct: "Reusable values defined with -- prefix and accessed via var(), supporting dynamic theming", options: ["Shorthand properties like background or border", "Reusable values defined with -- prefix and accessed via var(), supporting dynamic theming", "Browser-default styles that override your CSS"] },
//   { cat: "CSS", q: "What does z-index control?", correct: "The stacking order of positioned elements along the z-axis (depth)", options: ["The zoom level of an element", "The stacking order of positioned elements along the z-axis (depth)", "The transparency of an element"] },
//   { cat: "CSS", q: "What is a CSS media query?", correct: "A conditional rule that applies styles based on device characteristics like screen width", options: ["A way to import external stylesheets", "A conditional rule that applies styles based on device characteristics like screen width", "A JavaScript API for detecting device type"] },
//   { cat: "CSS", q: "What does the cascade mean in CSS?", correct: "Styles flow down from multiple sources; conflicts are resolved by specificity, order, and origin", options: ["CSS files are loaded top to bottom only", "Styles flow down from multiple sources; conflicts are resolved by specificity, order, and origin", "Child elements automatically inherit all parent styles"] },
//   { cat: "CSS", q: "What is the difference between margin and padding?", correct: "Margin is outside the border (space between elements); padding is inside the border (space around content)", options: ["Margin adds background color; padding does not", "Margin is outside the border (space between elements); padding is inside the border (space around content)", "They are identical but margin supports negative values"] },
//   { cat: "CSS", q: "What does overflow: hidden do?", correct: "Clips any content that extends beyond the element's boundary", options: ["Hides the element completely from the page", "Clips any content that extends beyond the element's boundary", "Adds a scrollbar to the element automatically"] },
//   { cat: "CSS", q: "What is the difference between relative and absolute units in CSS?", correct: "Relative units (em, rem, %) scale with context; absolute units (px, pt) are fixed", options: ["Relative units are only for typography; absolute units are for layout", "Relative units (em, rem, %) scale with context; absolute units (px, pt) are fixed", "Absolute units automatically adjust for screen resolution"] },
//   { cat: "CSS", q: "What does the CSS transform property do?", correct: "Applies visual transformations like rotate, scale, translate, and skew without affecting layout flow", options: ["Animates an element automatically on load", "Applies visual transformations like rotate, scale, translate, and skew without affecting layout flow", "Changes the element's position in the DOM"] },
//   { cat: "CSS", q: "What is a CSS transition?", correct: "Smoothly animates a property change between two states over a defined duration", options: ["A way to import one stylesheet into another", "Smoothly animates a property change between two states over a defined duration", "A JavaScript method for changing CSS classes"] },
//   { cat: "CSS", q: "What does align-items do in Flexbox?", correct: "Aligns flex children along the cross axis (perpendicular to the main axis)", options: ["Sets the spacing between flex items", "Aligns flex children along the cross axis (perpendicular to the main axis)", "Defines the direction of the flex container"] },
//   { cat: "CSS", q: "What does justify-content do in Flexbox?", correct: "Distributes flex children along the main axis", options: ["Aligns text content inside flex items", "Distributes flex children along the main axis", "Sets the flex container's background alignment"] },
//   { cat: "CSS", q: "What is the CSS specificity order from lowest to highest?", correct: "Elements → Classes/attributes → IDs → Inline styles", options: ["IDs → Classes → Elements → Inline styles", "Elements → Classes/attributes → IDs → Inline styles", "Inline styles → IDs → Elements → Classes"] },
//   { cat: "CSS", q: "What does the :root pseudo-class target?", correct: "The highest-level parent element in the DOM, typically html", options: ["The body element of the page", "The highest-level parent element in the DOM, typically html", "The first element inside the body"] },
//   { cat: "CSS", q: "What is the difference between nth-child and nth-of-type selectors?", correct: "nth-child counts all siblings; nth-of-type counts only siblings of the same element type", options: ["They are identical — both count all sibling elements", "nth-child counts all siblings; nth-of-type counts only siblings of the same element type", "nth-of-type only works on list items"] },

//   // JavaScript (35)
//   { cat: "JavaScript", q: "What is the difference between var, let, and const?", correct: "var is function-scoped; let and const are block-scoped; const cannot be reassigned", options: ["They are all identical in modern JavaScript", "var is function-scoped; let and const are block-scoped; const cannot be reassigned", "const is the same as let but only for numbers"] },
//   { cat: "JavaScript", q: "What is hoisting in JavaScript?", correct: "Declarations are moved to the top of their scope before code executes", options: ["Importing modules at the top of a file", "Declarations are moved to the top of their scope before code executes", "Converting variable names to uppercase at runtime"] },
//   { cat: "JavaScript", q: "What is the difference between == and ===?", correct: "== coerces types before comparing; === compares value and type strictly without coercion", options: ["They are identical in all cases", "== coerces types before comparing; === compares value and type strictly without coercion", "=== is only used for comparing objects"] },
//   { cat: "JavaScript", q: "What is a closure?", correct: "A function that retains access to its outer scope's variables even after that scope has finished executing", options: ["A method that closes a browser tab programmatically", "A function that retains access to its outer scope's variables even after that scope has finished executing", "A function with no parameters or return value"] },
//   { cat: "JavaScript", q: "What is event delegation?", correct: "Attaching one event listener to a parent to handle events from its children via event bubbling", options: ["Passing events between two sibling elements manually", "Attaching one event listener to a parent to handle events from its children via event bubbling", "Preventing an event from firing more than once"] },
//   { cat: "JavaScript", q: "What does the spread operator (...) do?", correct: "Expands an iterable like an array or object into individual elements", options: ["Creates a deep clone of a nested object", "Expands an iterable like an array or object into individual elements", "Merges two class definitions together"] },
//   { cat: "JavaScript", q: "What is a Promise?", correct: "An object representing the eventual result of an asynchronous operation, in pending, fulfilled, or rejected state", options: ["A function that always returns true synchronously", "An object representing the eventual result of an asynchronous operation, in pending, fulfilled, or rejected state", "A way to declare constants that resolve asynchronously"] },
//   { cat: "JavaScript", q: "What does async/await do?", correct: "Syntactic sugar over Promises that makes asynchronous code read like synchronous code", options: ["Runs two functions at exactly the same millisecond", "Syntactic sugar over Promises that makes asynchronous code read like synchronous code", "A way to declare variables that load lazily"] },
//   { cat: "JavaScript", q: "What does Array.map() return?", correct: "A new array with each element transformed by the callback function", options: ["The original array mutated in place", "A new array with each element transformed by the callback function", "A boolean indicating whether all elements passed the test"] },
//   { cat: "JavaScript", q: "What does Array.filter() return?", correct: "A new array containing only elements that pass the provided test function", options: ["The first element that matches a condition", "A new array containing only elements that pass the provided test function", "The index of the first matched element"] },
//   { cat: "JavaScript", q: "What does Array.reduce() do?", correct: "Accumulates all array elements into a single value using a callback and an initial accumulator", options: ["Removes duplicate values from an array", "Accumulates all array elements into a single value using a callback and an initial accumulator", "Reverses the order of array elements"] },
//   { cat: "JavaScript", q: "What is the Fetch API?", correct: "A Promise-based API for making HTTP requests in the browser, replacing XMLHttpRequest", options: ["A tool for downloading images to the device", "A Promise-based API for making HTTP requests in the browser, replacing XMLHttpRequest", "A Node.js module for reading files from disk"] },
//   { cat: "JavaScript", q: "What is destructuring?", correct: "Syntax to extract values from arrays or objects into named variables", options: ["Breaking a function into smaller helper functions", "Syntax to extract values from arrays or objects into named variables", "Permanently removing properties from an object"] },
//   { cat: "JavaScript", q: "What does JSON.stringify() do?", correct: "Converts a JavaScript object or value into a JSON-formatted string", options: ["Parses a JSON string into a JavaScript object", "Converts a JavaScript object or value into a JSON-formatted string", "Validates whether a string is properly formatted JSON"] },
//   { cat: "JavaScript", q: "What does JSON.parse() do?", correct: "Converts a JSON string back into a JavaScript object", options: ["Converts a JavaScript object into a JSON string", "Converts a JSON string back into a JavaScript object", "Formats a JSON string with indentation for readability"] },
//   { cat: "JavaScript", q: "What is the difference between null and undefined?", correct: "undefined means a variable was declared but not assigned; null is an intentional empty value", options: ["They are interchangeable and behave identically", "undefined means a variable was declared but not assigned; null is an intentional empty value", "null is a number type in JavaScript; undefined is a string type"] },
//   { cat: "JavaScript", q: "What is the event loop in JavaScript?", correct: "The mechanism that moves callbacks from the task queue to the call stack when the stack is empty", options: ["A for-loop that repeats forever until manually stopped", "The mechanism that moves callbacks from the task queue to the call stack when the stack is empty", "A built-in requestAnimationFrame timer in the browser"] },
//   { cat: "JavaScript", q: "What are arrow functions?", correct: "Concise function syntax that lexically inherits 'this' from the surrounding scope", options: ["Functions that only work inside class definitions", "Concise function syntax that lexically inherits 'this' from the surrounding scope", "Functions that must always explicitly return a value"] },
//   { cat: "JavaScript", q: "What does the typeof operator return?", correct: "A string indicating the type of a value, e.g. 'string', 'number', 'object', 'undefined'", options: ["A boolean indicating whether a value exists", "A string indicating the type of a value, e.g. 'string', 'number', 'object', 'undefined'", "The constructor name of the value as a string"] },
//   { cat: "JavaScript", q: "What is localStorage?", correct: "A browser API for persisting key-value string data that survives page reloads and browser restarts", options: ["A JavaScript array kept in memory for the current session only", "A browser API for persisting key-value string data that survives page reloads and browser restarts", "A server-side database built into modern browsers"] },
//   { cat: "JavaScript", q: "What is sessionStorage?", correct: "Like localStorage but data is cleared when the browser tab is closed", options: ["Storage that syncs across all open tabs automatically", "Like localStorage but data is cleared when the browser tab is closed", "A more secure version of localStorage with encryption"] },
//   { cat: "JavaScript", q: "What does Array.find() return?", correct: "The first element that satisfies the test function, or undefined if none found", options: ["An array of all matching elements", "The first element that satisfies the test function, or undefined if none found", "The index of the first matching element"] },
//   { cat: "JavaScript", q: "What does Array.some() do?", correct: "Returns true if at least one element passes the test function", options: ["Returns true only if every element passes the test", "Returns true if at least one element passes the test function", "Returns a count of elements that pass the test"] },
//   { cat: "JavaScript", q: "What does Array.every() do?", correct: "Returns true only if all elements pass the test function", options: ["Returns true if at least one element passes the test", "Returns true only if all elements pass the test function", "Returns the number of elements that fail the test"] },
//   { cat: "JavaScript", q: "What is the difference between call, apply, and bind?", correct: "call invokes immediately with individual args; apply uses an array; bind returns a new function with this set", options: ["They are all identical — just different syntax for the same behavior", "call invokes immediately with individual args; apply uses an array; bind returns a new function with this set", "bind is deprecated and should not be used in modern JavaScript"] },
//   { cat: "JavaScript", q: "What is a template literal?", correct: "A string delimited by backticks that supports interpolation with ${} and multi-line text", options: ["A predefined string stored in a constant", "A string delimited by backticks that supports interpolation with ${} and multi-line text", "A regex pattern used to format strings"] },
//   { cat: "JavaScript", q: "What does the optional chaining operator (?.) do?", correct: "Safely accesses nested properties, returning undefined instead of throwing if a value is null or undefined", options: ["Checks whether a value is defined before assigning it", "Safely accesses nested properties, returning undefined instead of throwing if a value is null or undefined", "Short-circuits a boolean expression like &&"] },
//   { cat: "JavaScript", q: "What does the nullish coalescing operator (??) do?", correct: "Returns the right-hand value only if the left-hand value is null or undefined", options: ["Returns the first truthy value between two operands", "Returns the right-hand value only if the left-hand value is null or undefined", "Merges two objects together, preferring the right side"] },
//   { cat: "JavaScript", q: "What is the difference between forEach and map?", correct: "forEach iterates for side effects with no return value; map returns a new transformed array", options: ["forEach is faster; map creates a copy of the original array unchanged", "forEach iterates for side effects with no return value; map returns a new transformed array", "They are identical — map is just the modern alias for forEach"] },
//   { cat: "JavaScript", q: "What is an IIFE?", correct: "An Immediately Invoked Function Expression — a function that runs as soon as it is defined", options: ["An inline if-else expression used in JSX", "An Immediately Invoked Function Expression — a function that runs as soon as it is defined", "An imported module that loads asynchronously"] },
//   { cat: "JavaScript", q: "What does Object.keys() return?", correct: "An array of an object's own enumerable property names", options: ["An array of an object's values only", "An array of an object's own enumerable property names", "A boolean indicating whether the object has any properties"] },
//   { cat: "JavaScript", q: "What is prototypal inheritance in JavaScript?", correct: "Objects inherit properties and methods from other objects via a prototype chain", options: ["A system where classes inherit from other classes like in Java", "Objects inherit properties and methods from other objects via a prototype chain", "A way to copy all properties from one object to another"] },
//   { cat: "JavaScript", q: "What does the 'this' keyword refer to in a regular function?", correct: "The object that called the function at runtime — determined by how the function is invoked", options: ["Always the global window object regardless of context", "The object that called the function at runtime — determined by how the function is invoked", "The function itself"] },
//   { cat: "JavaScript", q: "What is event bubbling?", correct: "When an event fired on a child element propagates up through its parent elements in the DOM", options: ["When multiple events fire on the same element simultaneously", "When an event fired on a child element propagates up through its parent elements in the DOM", "When an event is delayed until the next animation frame"] },
//   { cat: "JavaScript", q: "What does preventDefault() do?", correct: "Stops the browser's default action for an event, like preventing form submission or link navigation", options: ["Stops the event from bubbling up to parent elements", "Stops the browser's default action for an event, like preventing form submission or link navigation", "Removes all event listeners from an element"] },

//   // React (20)
//   { cat: "React", q: "What is React?", correct: "A JavaScript library for building component-based user interfaces", options: ["A full-stack framework like Ruby on Rails", "A JavaScript library for building component-based user interfaces", "A CSS preprocessor for building UI themes"] },
//   { cat: "React", q: "What is JSX?", correct: "A syntax extension allowing HTML-like code inside JavaScript, compiled to React.createElement calls", options: ["A version of JSON used exclusively by React", "A syntax extension allowing HTML-like code inside JavaScript, compiled to React.createElement calls", "A styling language unique to React components"] },
//   { cat: "React", q: "What is the difference between props and state?", correct: "Props are read-only data passed from parent to child; state is mutable data managed within a component", options: ["Props are for styling; state is for layout", "Props are read-only data passed from parent to child; state is mutable data managed within a component", "They are the same concept with different names"] },
//   { cat: "React", q: "What does the useState hook do?", correct: "Adds local reactive state to a functional component, triggering re-renders when updated", options: ["Fetches remote data when a component mounts", "Adds local reactive state to a functional component, triggering re-renders when updated", "Caches a computed value to avoid re-renders"] },
//   { cat: "React", q: "What does the useEffect hook do?", correct: "Runs side effects after render — like data fetching, subscriptions, or DOM manipulation", options: ["Stores values that must never trigger a re-render", "Runs side effects after render — like data fetching, subscriptions, or DOM manipulation", "Replaces the need for useState in class components"] },
//   { cat: "React", q: "What is the virtual DOM?", correct: "An in-memory representation of the real DOM that React diffs to calculate minimal updates", options: ["A hidden iframe React uses to sandbox components", "An in-memory representation of the real DOM that React diffs to calculate minimal updates", "The DOM rendered on the server during SSR"] },
//   { cat: "React", q: "Why is the key prop important in React lists?", correct: "It lets React identify which items changed, were added, or removed for efficient re-rendering", options: ["It applies a unique CSS style to each list item", "It lets React identify which items changed, were added, or removed for efficient re-rendering", "It prevents duplicate items from being rendered"] },
//   { cat: "React", q: "What is a controlled component?", correct: "A form input whose value is managed by React state via onChange and setState", options: ["A component that never re-renders after mounting", "A form input whose value is managed by React state via onChange and setState", "A component that controls its own child components"] },
//   { cat: "React", q: "What does useCallback do?", correct: "Memoizes a function reference so it isn't recreated on every render", options: ["Runs a callback function after every render", "Memoizes a function reference so it isn't recreated on every render", "Replaces useEffect for async operations"] },
//   { cat: "React", q: "What does useMemo do?", correct: "Memoizes an expensive computed value so it's only recalculated when its dependencies change", options: ["Memorises the previous state value before an update", "Memoizes an expensive computed value so it's only recalculated when its dependencies change", "Caches API responses between renders"] },
//   { cat: "React", q: "What is the useRef hook used for?", correct: "Persisting a mutable value across renders without causing re-renders, often for DOM references", options: ["Creating a reactive variable that triggers re-renders", "Persisting a mutable value across renders without causing re-renders, often for DOM references", "Storing the previous value of a state variable"] },
//   { cat: "React", q: "What is React Context?", correct: "A built-in way to share data across the component tree without prop drilling", options: ["A replacement for all useState calls in large apps", "A built-in way to share data across the component tree without prop drilling", "A third-party state management library for React"] },
//   { cat: "React", q: "What is prop drilling?", correct: "Passing props through multiple intermediate components that don't use them, just to reach a deeply nested child", options: ["A performance optimization that skips unnecessary renders", "Passing props through multiple intermediate components that don't use them, just to reach a deeply nested child", "Accessing DOM nodes directly via refs"] },
//   { cat: "React", q: "What does React.lazy() do?", correct: "Enables code-splitting by loading a component lazily when it is first rendered", options: ["Delays a component's state update by one render cycle", "Enables code-splitting by loading a component lazily when it is first rendered", "Wraps a component to prevent unnecessary re-renders"] },
//   { cat: "React", q: "What is reconciliation in React?", correct: "The process React uses to diff the virtual DOM and determine the minimal changes to apply to the real DOM", options: ["The process of merging two component state objects", "The process React uses to diff the virtual DOM and determine the minimal changes to apply to the real DOM", "Re-running all useEffect hooks after a state change"] },
//   { cat: "React", q: "What is a React Fragment?", correct: "A wrapper (<> </>) that groups multiple elements without adding an extra DOM node", options: ["A reusable snippet of JSX stored in a variable", "A wrapper (<> </>) that groups multiple elements without adding an extra DOM node", "A higher-order component for code reuse"] },
//   { cat: "React", q: "What happens when you call setState in React?", correct: "React schedules a re-render of the component with the new state value", options: ["The DOM is immediately updated synchronously", "React schedules a re-render of the component with the new state value", "The component is unmounted and remounted fresh"] },
//   { cat: "React", q: "What is a custom hook in React?", correct: "A reusable JavaScript function starting with 'use' that encapsulates stateful logic using built-in hooks", options: ["A hook created by overriding a built-in React hook", "A reusable JavaScript function starting with 'use' that encapsulates stateful logic using built-in hooks", "A class method used in React class components"] },
//   { cat: "React", q: "When does useEffect run with an empty dependency array []?", correct: "Only once after the component first mounts", options: ["After every render regardless of what changed", "Only once after the component first mounts", "Whenever any state or prop in the component changes"] },
//   { cat: "React", q: "What is the purpose of the Suspense component?", correct: "Displays a fallback UI while waiting for lazy-loaded components or async data to resolve", options: ["Prevents a component from rendering until all props are available", "Displays a fallback UI while waiting for lazy-loaded components or async data to resolve", "Catches JavaScript errors thrown inside child components"] },



//   {
//     cat: "JavaScript",
//     q: "What is the difference between primitive and reference types?",
//     correct:
//       "Primitive types are stored by value while reference types are stored by reference",
//     options: [
//       "Primitive types are mutable while reference types are immutable",
//       "Primitive types are stored by value while reference types are stored by reference",
//       "Reference types only exist in arrays",
//     ],
//   },

//   {
//     cat: "JavaScript",
//     q: "Which of these is a primitive type in JavaScript?",
//     correct: "string",
//     options: ["array", "object", "string"],
//   },

//   {
//     cat: "JavaScript",
//     q: "What does Object.freeze() do?",
//     correct: "Prevents modifications to an object",
//     options: [
//       "Deletes all object properties",
//       "Prevents modifications to an object",
//       "Converts an object into JSON",
//     ],
//   },

//   {
//     cat: "JavaScript",
//     q: "What does Object.assign() do?",
//     correct: "Copies properties from one or more objects into another object",
//     options: [
//       "Deletes duplicate object properties",
//       "Copies properties from one or more objects into another object",
//       "Creates deep clones automatically",
//     ],
//   },

//   {
//     cat: "JavaScript",
//     q: "What is a deep copy?",
//     correct:
//       "A copy where nested objects are duplicated instead of referenced",
//     options: [
//       "A copy that only copies top-level properties",
//       "A copy where nested objects are duplicated instead of referenced",
//       "A frozen object copy",
//     ],
//   },

//   {
//     cat: "JavaScript",
//     q: "What is a shallow copy?",
//     correct:
//       "A copy where nested objects still reference the original memory",
//     options: [
//       "A copy with no properties",
//       "A copy where nested objects still reference the original memory",
//       "A copy created only with loops",
//     ],
//   },

//   {
//     cat: "JavaScript",
//     q: "What does Array.isArray() do?",
//     correct: "Checks whether a value is an array",
//     options: [
//       "Checks whether a value is iterable",
//       "Checks whether a value is an array",
//       "Converts values into arrays",
//     ],
//   },

//   {
//     cat: "JavaScript",
//     q: "What is truthy and falsy in JavaScript?",
//     correct:
//       "Values evaluated as true or false in boolean contexts",
//     options: [
//       "Special boolean-only variables",
//       "Values evaluated as true or false in boolean contexts",
//       "Comparison operators only",
//     ],
//   },

//   {
//     cat: "JavaScript",
//     q: "Which value is falsy?",
//     correct: "0",
//     options: ["[]", "{}", "0"],
//   },

//   {
//     cat: "JavaScript",
//     q: "What does parseInt() do?",
//     correct: "Converts a string into an integer",
//     options: [
//       "Converts a number into a string",
//       "Converts a string into an integer",
//       "Rounds decimal numbers automatically",
//     ],
//   },

//   {
//     cat: "JavaScript",
//     q: "What does parseFloat() do?",
//     correct: "Converts a string into a floating-point number",
//     options: [
//       "Rounds decimals to integers",
//       "Converts a string into a floating-point number",
//       "Converts arrays into numbers",
//     ],
//   },

//   {
//     cat: "JavaScript",
//     q: "What does Number() do?",
//     correct: "Converts a value into a number",
//     options: [
//       "Checks whether a value is numeric",
//       "Converts a value into a number",
//       "Rounds values automatically",
//     ],
//   },

//   {
//     cat: "JavaScript",
//     q: "What is coercion in JavaScript?",
//     correct:
//       "Automatic type conversion performed by JavaScript",
//     options: [
//       "Manual conversion using Number()",
//       "Automatic type conversion performed by JavaScript",
//       "Converting objects into arrays",
//     ],
//   },

//   {
//     cat: "JavaScript",
//     q: "What does the ternary operator do?",
//     correct:
//       "Provides a shorthand for conditional expressions",
//     options: [
//       "Loops through arrays",
//       "Provides a shorthand for conditional expressions",
//       "Creates template literals",
//     ],
//   },

//   {
//     cat: "JavaScript",
//     q: "What is recursion?",
//     correct:
//       "A function calling itself until a base condition is met",
//     options: [
//       "A loop running infinitely",
//       "A function calling itself until a base condition is met",
//       "A callback inside another callback",
//     ],
//   },

//   {
//     cat: "JavaScript",
//     q: "What does Array.sort() do?",
//     correct: "Sorts array elements in place",
//     options: [
//       "Creates a sorted copy only",
//       "Sorts array elements in place",
//       "Filters arrays alphabetically",
//     ],
//   },

//   {
//     cat: "JavaScript",
//     q: "What does Array.reverse() do?",
//     correct: "Reverses the order of elements in an array",
//     options: [
//       "Sorts arrays descending",
//       "Reverses the order of elements in an array",
//       "Creates mirrored arrays",
//     ],
//   },

//   {
//     cat: "JavaScript",
//     q: "What does Array.slice() do?",
//     correct: "Returns a shallow copy of part of an array",
//     options: [
//       "Mutates the original array permanently",
//       "Returns a shallow copy of part of an array",
//       "Deletes elements from arrays",
//     ],
//   },

//   {
//     cat: "JavaScript",
//     q: "What does Array.splice() do?",
//     correct:
//       "Adds, removes, or replaces elements in an array",
//     options: [
//       "Creates copies of arrays only",
//       "Adds, removes, or replaces elements in an array",
//       "Reverses arrays permanently",
//     ],
//   },

//   {
//     cat: "JavaScript",
//     q: "What is destructuring with default values?",
//     correct:
//       "Assigning fallback values when destructured values are undefined",
//     options: [
//       "Replacing missing object keys automatically",
//       "Assigning fallback values when destructured values are undefined",
//       "Deleting undefined properties",
//     ],
//   },

//   {
//     cat: "JavaScript",
//     q: "What is rest syntax (...) used for?",
//     correct:
//       "Collecting multiple elements into a single array or object",
//     options: [
//       "Spreading arrays into elements",
//       "Collecting multiple elements into a single array or object",
//       "Stopping function execution",
//     ],
//   },

//   {
//     cat: "JavaScript",
//     q: "What is currying?",
//     correct:
//       "Transforming a function into multiple functions each taking one argument",
//     options: [
//       "Combining arrays together",
//       "Transforming a function into multiple functions each taking one argument",
//       "Executing nested loops",
//     ],
//   },

//   {
//     cat: "JavaScript",
//     q: "What is memoization?",
//     correct:
//       "Caching function results to improve performance",
//     options: [
//       "Storing values in localStorage",
//       "Caching function results to improve performance",
//       "Optimizing CSS rendering",
//     ],
//   },

//   {
//     cat: "JavaScript",
//     q: "What is debouncing?",
//     correct:
//       "Limiting how often a function executes after rapid events",
//     options: [
//       "Executing functions repeatedly forever",
//       "Limiting how often a function executes after rapid events",
//       "Preventing functions from returning values",
//     ],
//   },

//   {
//     cat: "JavaScript",
//     q: "What is throttling?",
//     correct:
//       "Ensuring a function runs at most once within a time interval",
//     options: [
//       "Stopping functions completely",
//       "Ensuring a function runs at most once within a time interval",
//       "Making functions asynchronous",
//     ],
//   },

//   {
//     cat: "JavaScript",
//     q: "What is the DOM?",
//     correct:
//       "A programming interface representing the HTML document as objects",
//     options: [
//       "A browser database",
//       "A programming interface representing the HTML document as objects",
//       "A CSS rendering engine",
//     ],
//   },

//   {
//     cat: "JavaScript",
//     q: "What does addEventListener do?",
//     correct:
//       "Attaches an event handler to an element",
//     options: [
//       "Creates new DOM elements",
//       "Attaches an event handler to an element",
//       "Removes events automatically",
//     ],
//   },

//   {
//     cat: "JavaScript",
//     q: "What does removeEventListener do?",
//     correct:
//       "Removes a previously attached event listener",
//     options: [
//       "Stops all browser events",
//       "Removes a previously attached event listener",
//       "Deletes DOM elements",
//     ],
//   },

//   {
//     cat: "JavaScript",
//     q: "What is bubbling phase in events?",
//     correct:
//       "The phase where events propagate from child to parent elements",
//     options: [
//       "Events propagating from parent to child",
//       "The phase where events propagate from child to parent elements",
//       "Preventing event execution",
//     ],
//   },

//   {
//     cat: "JavaScript",
//     q: "What is capturing phase in events?",
//     correct:
//       "The phase where events travel from parent to child before reaching the target",
//     options: [
//       "Events moving upward only",
//       "The phase where events travel from parent to child before reaching the target",
//       "Cancelling all events",
//     ],
//   },

//   // =========================
//   // Additional React Questions
//   // =========================

//   {
//     cat: "React",
//     q: "What is component composition in React?",
//     correct:
//       "Building complex UIs by combining smaller reusable components",
//     options: [
//       "Using only one component per application",
//       "Building complex UIs by combining smaller reusable components",
//       "Rendering components without props",
//     ],
//   },

//   {
//     cat: "React",
//     q: "What is the difference between functional and class components?",
//     correct:
//       "Functional components are plain functions while class components use ES6 classes",
//     options: [
//       "Functional components cannot use state",
//       "Functional components are plain functions while class components use ES6 classes",
//       "Class components render faster always",
//     ],
//   },

//   {
//     cat: "React",
//     q: "What does lifting state up solve?",
//     correct:
//       "Sharing synchronized state between sibling components",
//     options: [
//       "Preventing component rendering",
//       "Sharing synchronized state between sibling components",
//       "Improving CSS performance",
//     ],
//   },

//   {
//     cat: "React",
//     q: "What is React.StrictMode?",
//     correct:
//       "A tool highlighting potential problems in development",
//     options: [
//       "A production-only optimization tool",
//       "A tool highlighting potential problems in development",
//       "A replacement for PropTypes",
//     ],
//   },

//   {
//     cat: "React",
//     q: "What is hydration in React?",
//     correct:
//       "Attaching React functionality to server-rendered HTML",
//     options: [
//       "Loading CSS styles dynamically",
//       "Attaching React functionality to server-rendered HTML",
//       "Refreshing React state automatically",
//     ],
//   },

//   {
//     cat: "React",
//     q: "What does ReactDOM.createRoot() do?",
//     correct:
//       "Creates a root for rendering React components",
//     options: [
//       "Creates new React hooks",
//       "Creates a root for rendering React components",
//       "Initializes React Router",
//     ],
//   },

//   {
//     cat: "React",
//     q: "Why should state updates be immutable?",
//     correct:
//       "Because React relies on reference changes to detect updates efficiently",
//     options: [
//       "Because JavaScript objects cannot mutate",
//       "Because React relies on reference changes to detect updates efficiently",
//       "Because immutable values use less memory always",
//     ],
//   },

//   {
//     cat: "React",
//     q: "What does useContext do?",
//     correct:
//       "Allows components to consume context values directly",
//     options: [
//       "Creates global CSS styles",
//       "Allows components to consume context values directly",
//       "Handles API requests automatically",
//     ],
//   },

//   {
//     cat: "React",
//     q: "What problem does Context API solve?",
//     correct:
//       "Avoiding excessive prop drilling across deeply nested components",
//     options: [
//       "Preventing API requests",
//       "Avoiding excessive prop drilling across deeply nested components",
//       "Replacing hooks entirely",
//     ],
//   },

//   {
//     cat: "React",
//     q: "What does React.memo do?",
//     correct:
//       "Prevents unnecessary re-renders by memoizing a component",
//     options: [
//       "Stores state permanently",
//       "Prevents unnecessary re-renders by memoizing a component",
//       "Converts components into hooks",
//     ],
//   },

//   {
//     cat: "React",
//     q: "What is lazy loading in React?",
//     correct:
//       "Loading components only when they are needed",
//     options: [
//       "Rendering components slowly intentionally",
//       "Loading components only when they are needed",
//       "Delaying state updates",
//     ],
//   },

//   {
//     cat: "React",
//     q: "What is state in React?",
//     correct:
//       "Data managed inside a component that can change over time",
//     options: [
//       "Props passed from parent components",
//       "Data managed inside a component that can change over time",
//       "Static configuration values",
//     ],
//   },

//   {
//     cat: "React",
//     q: "What are props in React?",
//     correct:
//       "Inputs passed from parent to child components",
//     options: [
//       "Internal component variables only",
//       "Inputs passed from parent to child components",
//       "Built-in React methods",
//     ],
//   },

//   {
//     cat: "React",
//     q: "What is conditional rendering?",
//     correct:
//       "Rendering UI differently based on conditions",
//     options: [
//       "Rendering components once only",
//       "Rendering UI differently based on conditions",
//       "Using CSS conditions",
//     ],
//   },

//   {
//     cat: "React",
//     q: "Why are keys important in lists?",
//     correct:
//       "They help React efficiently track list item changes",
//     options: [
//       "They apply styles automatically",
//       "They help React efficiently track list item changes",
//       "They make arrays immutable",
//     ],
//   },

//   {
//     cat: "React",
//     q: "What is the purpose of useReducer?",
//     correct:
//       "Managing complex state logic with reducer functions",
//     options: [
//       "Reducing bundle size",
//       "Managing complex state logic with reducer functions",
//       "Replacing useEffect entirely",
//     ],
//   },

//   {
//     cat: "React",
//     q: "What does dependency array in useEffect control?",
//     correct:
//       "When the effect should re-run",
//     options: [
//       "The component styling order",
//       "When the effect should re-run",
//       "The number of renders allowed",
//     ],
//   },

//   {
//     cat: "React",
//     q: "What happens if no dependency array is provided to useEffect?",
//     correct:
//       "The effect runs after every render",
//     options: [
//       "The effect runs only once",
//       "The effect runs after every render",
//       "The effect never runs",
//     ],
//   },

//   {
//     cat: "React",
//     q: "What is a side effect in React?",
//     correct:
//       "Operations interacting with systems outside rendering, like API calls or timers",
//     options: [
//       "Updating JSX only",
//       "Operations interacting with systems outside rendering, like API calls or timers",
//       "Rendering child components",
//     ],
//   },

//   {
//     cat: "React",
//     q: "What does preventDefault commonly do in React forms?",
//     correct:
//       "Prevents the browser's default form submission behavior",
//     options: [
//       "Stops state updates",
//       "Prevents the browser's default form submission behavior",
//       "Refreshes components automatically",
//     ],
//   },

//   // =========================
//   // Additional HTML/CSS Questions
//   // =========================

//   {
//     cat: "HTML",
//     q: "What does the target='_blank' attribute do on links?",
//     correct: "Opens the link in a new browser tab",
//     options: [
//       "Downloads the linked file",
//       "Opens the link in a new browser tab",
//       "Preloads the linked page",
//     ],
//   },

//   {
//     cat: "HTML",
//     q: "What is the purpose of the head element?",
//     correct:
//       "Contains metadata and resources for the document",
//     options: [
//       "Displays the visible page content",
//       "Contains metadata and resources for the document",
//       "Defines the website footer",
//     ],
//   },

//   {
//     cat: "HTML",
//     q: "What does the audio element do?",
//     correct: "Embeds audio content into a webpage",
//     options: [
//       "Creates microphone input",
//       "Embeds audio content into a webpage",
//       "Generates sound effects automatically",
//     ],
//   },

//   {
//     cat: "HTML",
//     q: "What does the video element do?",
//     correct: "Embeds video content into a webpage",
//     options: [
//       "Streams video calls automatically",
//       "Embeds video content into a webpage",
//       "Creates animations only",
//     ],
//   },

//   {
//     cat: "CSS",
//     q: "What does flex-wrap do?",
//     correct:
//       "Controls whether flex items stay on one line or wrap onto multiple lines",
//     options: [
//       "Adds spacing between items",
//       "Controls whether flex items stay on one line or wrap onto multiple lines",
//       "Changes flex direction",
//     ],
//   },

//   {
//     cat: "CSS",
//     q: "What does object-fit do?",
//     correct:
//       "Controls how images or videos resize inside containers",
//     options: [
//       "Changes image file size",
//       "Controls how images or videos resize inside containers",
//       "Applies filters to images",
//     ],
//   },

//   {
//     cat: "CSS",
//     q: "What does cursor: pointer do?",
//     correct:
//       "Shows a pointer cursor indicating an interactive element",
//     options: [
//       "Disables mouse interaction",
//       "Shows a pointer cursor indicating an interactive element",
//       "Creates drag-and-drop behavior",
//     ],
//   },

//   {
//     cat: "CSS",
//     q: "What does opacity control?",
//     correct:
//       "The transparency level of an element",
//     options: [
//       "The width of an element",
//       "The transparency level of an element",
//       "The stacking order",
//     ],
//   },

//   {
//     cat: "CSS",
//     q: "What does max-width do?",
//     correct:
//       "Sets the maximum width an element can grow to",
//     options: [
//       "Forces an exact width",
//       "Sets the maximum width an element can grow to",
//       "Centers elements automatically",
//     ],
//   },

//   {
//     cat: "CSS",
//     q: "What does vh stand for in CSS?",
//     correct:
//       "Viewport height",
//     options: [
//       "Variable height",
//       "Viewport height",
//       "Visible height",
//     ],
//   },
// ];

// // ─── HELPERS ──────────────────────────────────────────────────────────────────
// function shuffle(arr) {
//   const a = [...arr];
//   for (let i = a.length - 1; i > 0; i--) {
//     const j = Math.floor(Math.random() * (i + 1));
//     [a[i], a[j]] = [a[j], a[i]];
//   }
//   return a;
// }

// function prepareSession(count = 40) {
//   return shuffle(ALL_QUESTIONS).slice(0, count).map(item => ({
//     ...item,
//     options: shuffle(item.options),
//   }));
// }

// const TOTAL = 40;
// const TIME_PER_Q = 30;

// const CAT_COLORS = {
//   HTML:       { bg: "rgba(239,68,68,0.12)",   border: "#ef4444", text: "#fca5a5" },
//   CSS:        { bg: "rgba(59,130,246,0.12)",   border: "#3b82f6", text: "#93c5fd" },
//   JavaScript: { bg: "rgba(234,179,8,0.12)",    border: "#eab308", text: "#fde047" },
//   React:      { bg: "rgba(139,92,246,0.12)",   border: "#8b5cf6", text: "#c4b5fd" },
// };

// // ─── MAIN COMPONENT ──────────────────────────────────────────────────────────
// const Home = () => {
//   const [phase, setPhase]       = useState("intro");
//   const [questions, setQuestions] = useState([]);
//   const [current, setCurrent]   = useState(0);
//   const [selected, setSelected] = useState(null);
//   const [confirmed, setConfirmed] = useState(false);
//   const [score, setScore]       = useState(0);
//   const [answers, setAnswers]   = useState([]);
//   const [timeLeft, setTimeLeft] = useState(TIME_PER_Q);
//   const [timedOut, setTimedOut] = useState(false);

//   const startQuiz = useCallback(() => {
//     setQuestions(prepareSession(TOTAL));
//     setCurrent(0); setSelected(null); setConfirmed(false);
//     setScore(0); setAnswers([]); setTimeLeft(TIME_PER_Q); setTimedOut(false);
//     setPhase("quiz");
//   }, []);

//   // Timer
//   useEffect(() => {
//     if (phase !== "quiz" || confirmed) return;
//     if (timeLeft <= 0) {
//       setTimedOut(true);
//       setConfirmed(true);
//       setAnswers(prev => [...prev, {
//         q: questions[current].q, cat: questions[current].cat,
//         chosen: null, correct: questions[current].correct, timedOut: true,
//       }]);
//       return;
//     }
//     const t = setTimeout(() => setTimeLeft(v => v - 1), 1000);
//     return () => clearTimeout(t);
//   }, [phase, timeLeft, confirmed, current, questions]);

//   const handleSelect = (opt) => { if (!confirmed) setSelected(opt); };

//   const handleConfirm = () => {
//     if (!selected || confirmed) return;
//     const ok = selected === questions[current].correct;
//     if (ok) setScore(s => s + 1);
//     setConfirmed(true);
//     setAnswers(prev => [...prev, {
//       q: questions[current].q, cat: questions[current].cat,
//       chosen: selected, correct: questions[current].correct, timedOut: false,
//     }]);
//   };

//   const handleNext = () => {
//     if (current + 1 >= TOTAL) { setPhase("result"); return; }
//     setCurrent(c => c + 1);
//     setSelected(null); setConfirmed(false); setTimedOut(false); setTimeLeft(TIME_PER_Q);
//   };

//   return (
//     <div style={s.page}>
//       {phase === "intro"  && <Intro onStart={startQuiz} />}
//       {phase === "quiz"   && (
//         <Quiz
//           q={questions[current]} current={current} total={TOTAL}
//           selected={selected} confirmed={confirmed} timedOut={timedOut}
//           timeLeft={timeLeft} score={score}
//           onSelect={handleSelect} onConfirm={handleConfirm} onNext={handleNext}
//         />
//       )}
//       {phase === "result" && (
//         <Result score={score} total={TOTAL} answers={answers} onRetry={startQuiz} />
//       )}
//     </div>
//   );
// };

// // ─── INTRO ────────────────────────────────────────────────────────────────────
// const Intro = ({ onStart }) => (
//   <div style={s.introCard}>
//     <p style={s.eyebrow}>JUNIOR FRONTEND DEVELOPER</p>
//     <h1 style={s.introTitle}>Dev Quiz</h1>
//     <p style={s.introSub}>Test your skills across HTML, CSS, JavaScript & React</p>
//     <div style={s.chipRow}>
//       {["📋 40 questions", "⏱ 30s per question", "🔀 Random every attempt", "📚 200-question bank"].map(c => (
//         <span key={c} style={s.chip}>{c}</span>
//       ))}
//     </div>
//     <div style={s.catGrid}>
//       {Object.entries(CAT_COLORS).map(([cat, col]) => (
//         <div key={cat} style={{ ...s.catCard, background: col.bg, border: `1px solid ${col.border}` }}>
//           <span style={{ color: col.text, fontWeight: 700, fontSize: 13 }}>{cat}</span>
//         </div>
//       ))}
//     </div>
//     <button style={s.startBtn} onClick={onStart}>Start Quiz →</button>
//     <p style={s.introNote}>Questions and answer options are shuffled on every attempt</p>
//   </div>
// );

// // ─── QUIZ ─────────────────────────────────────────────────────────────────────
// const Quiz = ({ q, current, total, selected, confirmed, timedOut, timeLeft, score, onSelect, onConfirm, onNext }) => {
//   const progress = (current / total) * 100;
//   const timerPct = (timeLeft / TIME_PER_Q) * 100;
//   const timerColor = timeLeft <= 10 ? "#ef4444" : "#22d3ee";
//   const cat = q?.cat || "HTML";
//   const catCol = CAT_COLORS[cat] || CAT_COLORS.HTML;

//   return (
//     <div style={s.quizWrap}>
//       {/* Top bar */}
//       <div style={s.topbar}>
//         <span style={s.topLabel}>Q {current + 1} / {total}</span>
//         <div style={s.timerWrap}>
//           <svg width="40" height="40" viewBox="0 0 40 40" style={{ transform: "rotate(-90deg)" }}>
//             <circle cx="20" cy="20" r="17" fill="none" stroke="#1e293b" strokeWidth="3.5" />
//             <circle cx="20" cy="20" r="17" fill="none" stroke={timerColor} strokeWidth="3.5"
//               strokeDasharray={`${(timerPct / 100) * 106.8} 106.8`} strokeLinecap="round"
//               style={{ transition: "stroke-dasharray 1s linear, stroke 0.3s" }} />
//           </svg>
//           <span style={{ ...s.timerNum, color: timerColor }}>{timeLeft}</span>
//         </div>
//         <span style={s.topLabel}>Score: <strong style={{ color: "#f1f5f9" }}>{score}</strong></span>
//       </div>

//       {/* Progress */}
//       <div style={s.progBar}><div style={{ ...s.progFill, width: `${progress}%` }} /></div>

//       {/* Card */}
//       <div style={s.card}>
//         <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
//           <span style={{ ...s.catBadge, background: catCol.bg, border: `1px solid ${catCol.border}`, color: catCol.text }}>{cat}</span>
//           <span style={s.qnum}>Question {current + 1}</span>
//         </div>

//         <p style={s.qtext}>{q.q}</p>

//         <div style={s.options}>
//           {q.options.map((opt, i) => {
//             let extraStyle = {};
//             let icon = null;
//             if (confirmed || timedOut) {
//               if (opt === q.correct) {
//                 extraStyle = { background: "rgba(34,197,94,0.12)", border: "1.5px solid #22c55e", color: "#86efac" };
//                 icon = <span style={s.optIcon}>✓</span>;
//               } else if (opt === selected) {
//                 extraStyle = { background: "rgba(239,68,68,0.12)", border: "1.5px solid #ef4444", color: "#fca5a5" };
//                 icon = <span style={s.optIcon}>✗</span>;
//               }
//             } else if (selected === opt) {
//               extraStyle = { background: "rgba(34,211,238,0.1)", border: "1.5px solid #22d3ee", color: "#67e8f9" };
//             }

//             return (
//               <button key={i} disabled={confirmed || timedOut}
//                 onClick={() => onSelect(opt)}
//                 style={{ ...s.optBtn, ...extraStyle }}>
//                 <span style={{ ...s.optLetter, color: selected === opt && !confirmed ? "#22d3ee" : "#475569" }}>
//                   {["A", "B", "C"][i]}
//                 </span>
//                 <span style={{ flex: 1, fontSize: 14, lineHeight: 1.55 }}>{opt}</span>
//                 {icon}
//               </button>
//             );
//           })}
//         </div>

//         {timedOut && <p style={s.timeoutMsg}>⏱ Time's up! The correct answer is highlighted above.</p>}

//         <div style={s.actionRow}>
//           {!confirmed && !timedOut ? (
//             <button style={{ ...s.btn, opacity: selected ? 1 : 0.4, cursor: selected ? "pointer" : "not-allowed" }}
//               onClick={onConfirm} disabled={!selected}>
//               Confirm Answer
//             </button>
//           ) : (
//             <button style={s.btn} onClick={onNext}>
//               {current + 1 >= total ? "See Results →" : "Next Question →"}
//             </button>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// // ─── RESULT ───────────────────────────────────────────────────────────────────
// const Result = ({ score, total, answers, onRetry }) => {
//   const pct = Math.round((score / total) * 100);
//   const grade =
//     pct >= 85 ? { label: "Excellent! 🎉", color: "#22c55e" } :
//     pct >= 70 ? { label: "Good job! 👏",  color: "#22d3ee" } :
//     pct >= 50 ? { label: "Keep going 💪", color: "#f59e0b" } :
//     { label: "Needs work 📚", color: "#ef4444" };

//   // Category breakdown
//   const cats = {};
//   answers.forEach(a => {
//     if (!cats[a.cat]) cats[a.cat] = { correct: 0, total: 0 };
//     cats[a.cat].total++;
//     if (!a.timedOut && a.chosen === a.correct) cats[a.cat].correct++;
//   });

//   return (
//     <div style={s.resultCard}>
//       <p style={{ ...s.gradeBadge, color: grade.color, borderColor: grade.color }}>{grade.label}</p>
//       <div style={s.scoreBig}>{score}<span style={s.scoreOf}>/{total}</span></div>
//       <p style={s.scorePct}>{pct}% correct</p>

//       {/* Category breakdown */}
//       <div style={s.catBreakdown}>
//         {Object.entries(cats).map(([cat, data]) => {
//           const col = CAT_COLORS[cat] || CAT_COLORS.HTML;
//           const catPct = Math.round((data.correct / data.total) * 100);
//           return (
//             <div key={cat} style={{ ...s.catBreakCard, background: col.bg, border: `1px solid ${col.border}` }}>
//               <span style={{ color: col.text, fontSize: 12, fontWeight: 700 }}>{cat}</span>
//               <span style={{ color: "#f1f5f9", fontSize: 16, fontWeight: 800 }}>{data.correct}/{data.total}</span>
//               <span style={{ color: "#64748b", fontSize: 11 }}>{catPct}%</span>
//             </div>
//           );
//         })}
//       </div>

//       {/* Answer review */}
//       <p style={{ color: "#475569", fontSize: 12, marginBottom: 10, textAlign: "left" }}>ANSWER REVIEW</p>
//       <div style={s.reviewList}>
//         {answers.map((a, i) => {
//           const borderColor = a.timedOut ? "#f59e0b" : a.chosen === a.correct ? "#22c55e" : "#ef4444";
//           return (
//             <div key={i} style={{ ...s.reviewItem, borderLeftColor: borderColor }}>
//               <div style={{ display: "flex", alignItems: "flex-start", gap: 8 }}>
//                 <span style={{ ...s.catBadge, ...{ background: CAT_COLORS[a.cat]?.bg, border: `1px solid ${CAT_COLORS[a.cat]?.border}`, color: CAT_COLORS[a.cat]?.text, fontSize: 10, padding: "2px 7px", flexShrink: 0 } }}>{a.cat}</span>
//                 <p style={s.reviewQ}>{i + 1}. {a.q}</p>
//               </div>
//               {a.timedOut ? (
//                 <p style={s.reviewStatus}>⏱ Timed out — Correct: <em style={{ color: "#86efac" }}>{a.correct}</em></p>
//               ) : a.chosen === a.correct ? (
//                 <p style={{ ...s.reviewStatus, color: "#86efac" }}>✓ Correct</p>
//               ) : (
//                 <p style={s.reviewStatus}>
//                   ✗ You chose: <em style={{ color: "#fca5a5" }}>{a.chosen}</em><br />
//                   Correct: <em style={{ color: "#86efac" }}>{a.correct}</em>
//                 </p>
//               )}
//             </div>
//           );
//         })}
//       </div>

//       <button style={s.startBtn} onClick={onRetry}>Try Again →</button>
//     </div>
//   );
// };

// // ─── STYLES ───────────────────────────────────────────────────────────────────
// const s = {
//   page: { minHeight: "100vh", background: "#0a0f1e", display: "flex", alignItems: "flex-start", justifyContent: "center", padding: "1.5rem 1rem", fontFamily: "'DM Sans', system-ui, sans-serif" },

//   // Intro
//   introCard: { width: "100%", maxWidth: 540, background: "#0f172a", border: "1px solid #1e293b", borderRadius: 24, padding: "2.5rem 2rem", textAlign: "center", marginTop: "1rem" },
//   eyebrow: { fontSize: 10, letterSpacing: "0.16em", color: "#22d3ee", fontWeight: 800, marginBottom: 12 },
//   introTitle: { fontSize: 52, fontWeight: 800, color: "#f1f5f9", margin: "0 0 10px", letterSpacing: "-0.02em" },
//   introSub: { color: "#64748b", fontSize: 14, lineHeight: 1.6, marginBottom: "1.25rem" },
//   chipRow: { display: "flex", gap: 6, justifyContent: "center", flexWrap: "wrap", marginBottom: "1.25rem" },
//   chip: { background: "#1e293b", border: "1px solid #334155", borderRadius: 99, padding: "5px 12px", fontSize: 11, color: "#94a3b8" },
//   catGrid: { display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: 8, marginBottom: "1.75rem" },
//   catCard: { borderRadius: 10, padding: "10px 8px", textAlign: "center" },
//   startBtn: { background: "linear-gradient(135deg,#22d3ee,#818cf8)", border: "none", borderRadius: 12, padding: "13px 0", color: "#fff", fontWeight: 700, fontSize: 15, cursor: "pointer", fontFamily: "inherit", width: "100%", marginBottom: 12 },
//   introNote: { color: "#334155", fontSize: 11 },

//   // Quiz
//   quizWrap: { width: "100%", maxWidth: 640, display: "flex", flexDirection: "column", alignItems: "stretch" },
//   topbar: { display: "flex", alignItems: "center", justifyContent: "space-between", padding: "10px 0 8px", borderBottom: "1px solid #1e293b", marginBottom: 12 },
//   topLabel: { color: "#64748b", fontSize: 12, fontWeight: 600 },
//   timerWrap: { position: "relative", width: 40, height: 40, display: "flex", alignItems: "center", justifyContent: "center" },
//   timerNum: { position: "absolute", fontSize: 11, fontWeight: 800 },
//   progBar: { width: "100%", height: 3, background: "#1e293b", borderRadius: 2, marginBottom: 16 },
//   progFill: { height: "100%", background: "linear-gradient(90deg,#22d3ee,#818cf8)", borderRadius: 2, transition: "width 0.4s" },
//   card: { background: "#0f172a", border: "1px solid #1e293b", borderRadius: 20, padding: "1.75rem" },
//   catBadge: { fontSize: 11, fontWeight: 700, borderRadius: 99, padding: "3px 10px", letterSpacing: "0.04em" },
//   qnum: { fontSize: 11, color: "#475569", fontWeight: 600 },
//   qtext: { fontSize: 17, fontWeight: 600, color: "#f1f5f9", lineHeight: 1.55, marginBottom: "1.5rem" },
//   options: { display: "flex", flexDirection: "column", gap: 9 },
//   optBtn: { display: "flex", alignItems: "flex-start", gap: 12, padding: "13px 15px", borderRadius: 12, cursor: "pointer", textAlign: "left", border: "1.5px solid #334155", background: "transparent", color: "#cbd5e1", fontFamily: "inherit", width: "100%", transition: "all 0.15s" },
//   optLetter: { fontSize: 11, fontWeight: 800, minWidth: 18, paddingTop: 1 },
//   optIcon: { marginLeft: "auto", fontWeight: 800, fontSize: 15 },
//   actionRow: { marginTop: "1.25rem", display: "flex", justifyContent: "flex-end" },
//   btn: { background: "linear-gradient(135deg,#22d3ee,#818cf8)", border: "none", borderRadius: 10, padding: "11px 26px", color: "#fff", fontWeight: 700, fontSize: 13, cursor: "pointer", fontFamily: "inherit", letterSpacing: "0.02em" },
//   timeoutMsg: { marginTop: 10, fontSize: 12, color: "#f59e0b", textAlign: "center" },

//   // Result
//   resultCard: { width: "100%", maxWidth: 600, background: "#0f172a", border: "1px solid #1e293b", borderRadius: 24, padding: "2rem 1.75rem", textAlign: "center", marginTop: "0.5rem" },
//   gradeBadge: { fontSize: 12, fontWeight: 700, border: "1px solid", borderRadius: 99, display: "inline-block", padding: "4px 16px", marginBottom: 14, letterSpacing: "0.06em" },
//   scoreBig: { fontSize: 68, fontWeight: 800, color: "#f1f5f9", lineHeight: 1 },
//   scoreOf: { fontSize: 34, color: "#475569", fontWeight: 600 },
//   scorePct: { color: "#64748b", fontSize: 14, margin: "6px 0 1.25rem" },
//   catBreakdown: { display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 8, marginBottom: "1.5rem" },
//   catBreakCard: { borderRadius: 10, padding: "10px 8px", display: "flex", flexDirection: "column", alignItems: "center", gap: 4 },
//   reviewList: { textAlign: "left", display: "flex", flexDirection: "column", gap: 8, marginBottom: "1.5rem", maxHeight: 380, overflowY: "auto" },
//   reviewItem: { background: "#0a0f1e", borderRadius: "0 10px 10px 0", padding: "10px 12px", borderLeft: "3px solid" },
//   reviewQ: { fontSize: 12, color: "#94a3b8", marginBottom: 5, lineHeight: 1.5 },
//   reviewStatus: { fontSize: 11, color: "#64748b", lineHeight: 1.7, marginTop: 4 },
// };

// export default Home;



import React, { useState, useEffect, useCallback } from "react";

// ─── 100 QUESTIONS ───────────────────────────────────────────────────────────
const ALL_QUESTIONS = [
  // HTML (20)
  { cat: "HTML", q: "What does 'semantic HTML' mean?", correct: "Using elements that convey meaning about their content", options: ["Using only lowercase tag names", "Using elements that convey meaning about their content", "Writing HTML without any CSS classes"] },
  { cat: "HTML", q: "What does the DOCTYPE html declaration do?", correct: "Tells the browser to use standards mode rendering", options: ["Defines the document's language", "Tells the browser to use standards mode rendering", "Links the HTML file to a CSS stylesheet"] },
  { cat: "HTML", q: "What is the difference between id and class attributes?", correct: "id must be unique per page; class can be shared by many elements", options: ["id is for styling only, class is for JavaScript", "id must be unique per page; class can be shared by many elements", "id can only be used on div elements"] },
  { cat: "HTML", q: "What is the difference between href and src?", correct: "href links to an external resource; src embeds a resource into the page", options: ["href is for images; src is for links", "href links to an external resource; src embeds a resource into the page", "They are identical and interchangeable"] },
  { cat: "HTML", q: "What does 'defer' do on a script tag?", correct: "Downloads in parallel, executes after HTML parsing is complete", options: ["Prevents the script from ever loading", "Downloads in parallel, executes after HTML parsing is complete", "Makes the script execute before any HTML is parsed"] },
  { cat: "HTML", q: "What does 'async' do on a script tag?", correct: "Downloads in parallel and executes immediately when ready, out of order", options: ["Delays execution until the user scrolls", "Downloads in parallel and executes immediately when ready, out of order", "Prevents the script from blocking other scripts"] },
  { cat: "HTML", q: "What are data attributes used for?", correct: "Storing custom data directly on HTML elements, accessible via JavaScript", options: ["Applying CSS styles to elements", "Storing custom data directly on HTML elements, accessible via JavaScript", "Setting ARIA roles for accessibility"] },
  { cat: "HTML", q: "What is the purpose of the alt attribute on an image?", correct: "Provides alternative text for accessibility and when the image fails to load", options: ["Sets the image title shown on hover", "Provides alternative text for accessibility and when the image fails to load", "Defines the image file format"] },
  { cat: "HTML", q: "What does the meta viewport tag do?", correct: "Controls how the page scales and displays on mobile devices", options: ["Sets the browser tab title", "Controls how the page scales and displays on mobile devices", "Defines the character encoding of the page"] },
  { cat: "HTML", q: "What is the difference between block and inline elements?", correct: "Block elements start on a new line and fill full width; inline elements flow within text", options: ["Block elements are for layout; inline elements are for styling only", "Block elements start on a new line and fill full width; inline elements flow within text", "Block elements cannot contain inline elements"] },
  { cat: "HTML", q: "What is the purpose of the label element in forms?", correct: "Associates descriptive text with a form input, improving accessibility", options: ["Adds a visible title above the form", "Associates descriptive text with a form input, improving accessibility", "Validates form input before submission"] },
  { cat: "HTML", q: "What does the tabindex attribute do?", correct: "Controls the order in which elements receive keyboard focus", options: ["Sets the z-index of an element", "Controls the order in which elements receive keyboard focus", "Marks an element as a tab panel"] },
  { cat: "HTML", q: "What is an ARIA attribute?", correct: "An attribute that improves accessibility by conveying roles and states to assistive technologies", options: ["A deprecated HTML4 feature for styling", "An attribute that improves accessibility by conveying roles and states to assistive technologies", "An attribute used only in SVG elements"] },
  { cat: "HTML", q: "What does the required attribute do on an input?", correct: "Prevents form submission if the field is empty", options: ["Adds a red border to the input automatically", "Prevents form submission if the field is empty", "Makes the input read-only"] },
  { cat: "HTML", q: "What is the difference between article and section elements?", correct: "article is self-contained content; section groups related content within a page", options: ["They are identical — both are generic containers", "article is self-contained content; section groups related content within a page", "section is for navigation; article is for the main body"] },
  { cat: "HTML", q: "What does the figure element represent?", correct: "Self-contained content like images or diagrams, optionally with a caption via figcaption", options: ["A container for background images only", "Self-contained content like images or diagrams, optionally with a caption via figcaption", "An animated SVG element"] },
  { cat: "HTML", q: "What is the difference between strong and b elements?", correct: "strong conveys importance semantically; b is purely visual bold with no semantic meaning", options: ["They are identical in all browsers", "strong conveys importance semantically; b is purely visual bold with no semantic meaning", "strong is for screen readers only; b applies bold styling"] },
  { cat: "HTML", q: "What does the canvas element do?", correct: "Provides a bitmap drawing surface controllable via JavaScript", options: ["Embeds external web pages inside your page", "Provides a bitmap drawing surface controllable via JavaScript", "Displays SVG graphics declaratively"] },
  { cat: "HTML", q: "What is the purpose of the nav element?", correct: "Semantically marks a block of navigation links", options: ["Creates a fixed sidebar automatically", "Semantically marks a block of navigation links", "Wraps only the top header navigation"] },
  { cat: "HTML", q: "What does charset=UTF-8 in a meta tag do?", correct: "Declares the character encoding so the browser renders text correctly", options: ["Sets the page language to English", "Declares the character encoding so the browser renders text correctly", "Compresses HTML before sending it to the browser"] },

  // CSS (25)
  { cat: "CSS", q: "What is the CSS box model made of?", correct: "Content, padding, border, and margin", options: ["Header, body, footer, and sidebar", "Content, padding, border, and margin", "Width, height, color, and position"] },
  { cat: "CSS", q: "What does box-sizing: border-box do?", correct: "Makes width include padding and border, not just content", options: ["Adds a border to every element automatically", "Makes width include padding and border, not just content", "Prevents elements from overflowing their container"] },
  { cat: "CSS", q: "What is CSS specificity?", correct: "The system determining which CSS rule wins when multiple rules target the same element", options: ["The order in which CSS rules are written in the file", "The system determining which CSS rule wins when multiple rules target the same element", "The precision of a CSS selector's syntax"] },
  { cat: "CSS", q: "What does position: absolute do?", correct: "Removes the element from normal flow and positions it relative to its nearest positioned ancestor", options: ["Fixes the element to the top of the viewport", "Removes the element from normal flow and positions it relative to its nearest positioned ancestor", "Positions the element relative to the viewport only"] },
  { cat: "CSS", q: "What does position: sticky do?", correct: "Acts like relative until a scroll threshold is reached, then behaves like fixed", options: ["Permanently glues an element to the top of the page", "Acts like relative until a scroll threshold is reached, then behaves like fixed", "Prevents the element from scrolling horizontally"] },
  { cat: "CSS", q: "What is Flexbox best suited for?", correct: "One-dimensional layouts — distributing space along a single row or column", options: ["Complex two-dimensional page layouts", "One-dimensional layouts — distributing space along a single row or column", "Adding CSS animations to elements"] },
  { cat: "CSS", q: "What is CSS Grid best suited for?", correct: "Two-dimensional layouts controlling both rows and columns simultaneously", options: ["Aligning a single row of items", "Two-dimensional layouts controlling both rows and columns simultaneously", "Creating responsive typography"] },
  { cat: "CSS", q: "What is the difference between em and rem units?", correct: "em is relative to the parent's font-size; rem is always relative to the root html element", options: ["em is for margins; rem is for font sizes only", "em is relative to the parent's font-size; rem is always relative to the root html element", "They are the same — both relative to the root element"] },
  { cat: "CSS", q: "What does display: none do vs visibility: hidden?", correct: "display: none removes the element from flow entirely; visibility: hidden hides it but preserves its space", options: ["They are identical in every way", "display: none removes the element from flow entirely; visibility: hidden hides it but preserves its space", "visibility: hidden also removes the element from document flow"] },
  { cat: "CSS", q: "What is a CSS pseudo-element?", correct: "A keyword styling a specific part of an element, like ::before or ::after", options: ["A class added temporarily by JavaScript", "A keyword styling a specific part of an element, like ::before or ::after", "An element that only exists in the virtual DOM"] },
  { cat: "CSS", q: "What is a CSS pseudo-class?", correct: "A keyword that selects elements based on their state or position, like :hover or :nth-child", options: ["A class defined inside a CSS variable", "A keyword that selects elements based on their state or position, like :hover or :nth-child", "A selector that only targets empty elements"] },
  { cat: "CSS", q: "What are CSS custom properties (variables)?", correct: "Reusable values defined with -- prefix and accessed via var(), supporting dynamic theming", options: ["Shorthand properties like background or border", "Reusable values defined with -- prefix and accessed via var(), supporting dynamic theming", "Browser-default styles that override your CSS"] },
  { cat: "CSS", q: "What does z-index control?", correct: "The stacking order of positioned elements along the z-axis (depth)", options: ["The zoom level of an element", "The stacking order of positioned elements along the z-axis (depth)", "The transparency of an element"] },
  { cat: "CSS", q: "What is a CSS media query?", correct: "A conditional rule that applies styles based on device characteristics like screen width", options: ["A way to import external stylesheets", "A conditional rule that applies styles based on device characteristics like screen width", "A JavaScript API for detecting device type"] },
  { cat: "CSS", q: "What does the cascade mean in CSS?", correct: "Styles flow down from multiple sources; conflicts are resolved by specificity, order, and origin", options: ["CSS files are loaded top to bottom only", "Styles flow down from multiple sources; conflicts are resolved by specificity, order, and origin", "Child elements automatically inherit all parent styles"] },
  { cat: "CSS", q: "What is the difference between margin and padding?", correct: "Margin is outside the border (space between elements); padding is inside the border (space around content)", options: ["Margin adds background color; padding does not", "Margin is outside the border (space between elements); padding is inside the border (space around content)", "They are identical but margin supports negative values"] },
  { cat: "CSS", q: "What does overflow: hidden do?", correct: "Clips any content that extends beyond the element's boundary", options: ["Hides the element completely from the page", "Clips any content that extends beyond the element's boundary", "Adds a scrollbar to the element automatically"] },
  { cat: "CSS", q: "What is the difference between relative and absolute units in CSS?", correct: "Relative units (em, rem, %) scale with context; absolute units (px, pt) are fixed", options: ["Relative units are only for typography; absolute units are for layout", "Relative units (em, rem, %) scale with context; absolute units (px, pt) are fixed", "Absolute units automatically adjust for screen resolution"] },
  { cat: "CSS", q: "What does the CSS transform property do?", correct: "Applies visual transformations like rotate, scale, translate, and skew without affecting layout flow", options: ["Animates an element automatically on load", "Applies visual transformations like rotate, scale, translate, and skew without affecting layout flow", "Changes the element's position in the DOM"] },
  { cat: "CSS", q: "What is a CSS transition?", correct: "Smoothly animates a property change between two states over a defined duration", options: ["A way to import one stylesheet into another", "Smoothly animates a property change between two states over a defined duration", "A JavaScript method for changing CSS classes"] },
  { cat: "CSS", q: "What does align-items do in Flexbox?", correct: "Aligns flex children along the cross axis (perpendicular to the main axis)", options: ["Sets the spacing between flex items", "Aligns flex children along the cross axis (perpendicular to the main axis)", "Defines the direction of the flex container"] },
  { cat: "CSS", q: "What does justify-content do in Flexbox?", correct: "Distributes flex children along the main axis", options: ["Aligns text content inside flex items", "Distributes flex children along the main axis", "Sets the flex container's background alignment"] },
  { cat: "CSS", q: "What is the CSS specificity order from lowest to highest?", correct: "Elements → Classes/attributes → IDs → Inline styles", options: ["IDs → Classes → Elements → Inline styles", "Elements → Classes/attributes → IDs → Inline styles", "Inline styles → IDs → Elements → Classes"] },
  { cat: "CSS", q: "What does the :root pseudo-class target?", correct: "The highest-level parent element in the DOM, typically html", options: ["The body element of the page", "The highest-level parent element in the DOM, typically html", "The first element inside the body"] },
  { cat: "CSS", q: "What is the difference between nth-child and nth-of-type selectors?", correct: "nth-child counts all siblings; nth-of-type counts only siblings of the same element type", options: ["They are identical — both count all sibling elements", "nth-child counts all siblings; nth-of-type counts only siblings of the same element type", "nth-of-type only works on list items"] },

  // JavaScript (35)
  { cat: "JavaScript", q: "What is the difference between var, let, and const?", correct: "var is function-scoped; let and const are block-scoped; const cannot be reassigned", options: ["They are all identical in modern JavaScript", "var is function-scoped; let and const are block-scoped; const cannot be reassigned", "const is the same as let but only for numbers"] },
  { cat: "JavaScript", q: "What is hoisting in JavaScript?", correct: "Declarations are moved to the top of their scope before code executes", options: ["Importing modules at the top of a file", "Declarations are moved to the top of their scope before code executes", "Converting variable names to uppercase at runtime"] },
  { cat: "JavaScript", q: "What is the difference between == and ===?", correct: "== coerces types before comparing; === compares value and type strictly without coercion", options: ["They are identical in all cases", "== coerces types before comparing; === compares value and type strictly without coercion", "=== is only used for comparing objects"] },
  { cat: "JavaScript", q: "What is a closure?", correct: "A function that retains access to its outer scope's variables even after that scope has finished executing", options: ["A method that closes a browser tab programmatically", "A function that retains access to its outer scope's variables even after that scope has finished executing", "A function with no parameters or return value"] },
  { cat: "JavaScript", q: "What is event delegation?", correct: "Attaching one event listener to a parent to handle events from its children via event bubbling", options: ["Passing events between two sibling elements manually", "Attaching one event listener to a parent to handle events from its children via event bubbling", "Preventing an event from firing more than once"] },
  { cat: "JavaScript", q: "What does the spread operator (...) do?", correct: "Expands an iterable like an array or object into individual elements", options: ["Creates a deep clone of a nested object", "Expands an iterable like an array or object into individual elements", "Merges two class definitions together"] },
  { cat: "JavaScript", q: "What is a Promise?", correct: "An object representing the eventual result of an asynchronous operation, in pending, fulfilled, or rejected state", options: ["A function that always returns true synchronously", "An object representing the eventual result of an asynchronous operation, in pending, fulfilled, or rejected state", "A way to declare constants that resolve asynchronously"] },
  { cat: "JavaScript", q: "What does async/await do?", correct: "Syntactic sugar over Promises that makes asynchronous code read like synchronous code", options: ["Runs two functions at exactly the same millisecond", "Syntactic sugar over Promises that makes asynchronous code read like synchronous code", "A way to declare variables that load lazily"] },
  { cat: "JavaScript", q: "What does Array.map() return?", correct: "A new array with each element transformed by the callback function", options: ["The original array mutated in place", "A new array with each element transformed by the callback function", "A boolean indicating whether all elements passed the test"] },
  { cat: "JavaScript", q: "What does Array.filter() return?", correct: "A new array containing only elements that pass the provided test function", options: ["The first element that matches a condition", "A new array containing only elements that pass the provided test function", "The index of the first matched element"] },
  { cat: "JavaScript", q: "What does Array.reduce() do?", correct: "Accumulates all array elements into a single value using a callback and an initial accumulator", options: ["Removes duplicate values from an array", "Accumulates all array elements into a single value using a callback and an initial accumulator", "Reverses the order of array elements"] },
  { cat: "JavaScript", q: "What is the Fetch API?", correct: "A Promise-based API for making HTTP requests in the browser, replacing XMLHttpRequest", options: ["A tool for downloading images to the device", "A Promise-based API for making HTTP requests in the browser, replacing XMLHttpRequest", "A Node.js module for reading files from disk"] },
  { cat: "JavaScript", q: "What is destructuring?", correct: "Syntax to extract values from arrays or objects into named variables", options: ["Breaking a function into smaller helper functions", "Syntax to extract values from arrays or objects into named variables", "Permanently removing properties from an object"] },
  { cat: "JavaScript", q: "What does JSON.stringify() do?", correct: "Converts a JavaScript object or value into a JSON-formatted string", options: ["Parses a JSON string into a JavaScript object", "Converts a JavaScript object or value into a JSON-formatted string", "Validates whether a string is properly formatted JSON"] },
  { cat: "JavaScript", q: "What does JSON.parse() do?", correct: "Converts a JSON string back into a JavaScript object", options: ["Converts a JavaScript object into a JSON string", "Converts a JSON string back into a JavaScript object", "Formats a JSON string with indentation for readability"] },
  { cat: "JavaScript", q: "What is the difference between null and undefined?", correct: "undefined means a variable was declared but not assigned; null is an intentional empty value", options: ["They are interchangeable and behave identically", "undefined means a variable was declared but not assigned; null is an intentional empty value", "null is a number type in JavaScript; undefined is a string type"] },
  { cat: "JavaScript", q: "What is the event loop in JavaScript?", correct: "The mechanism that moves callbacks from the task queue to the call stack when the stack is empty", options: ["A for-loop that repeats forever until manually stopped", "The mechanism that moves callbacks from the task queue to the call stack when the stack is empty", "A built-in requestAnimationFrame timer in the browser"] },
  { cat: "JavaScript", q: "What are arrow functions?", correct: "Concise function syntax that lexically inherits 'this' from the surrounding scope", options: ["Functions that only work inside class definitions", "Concise function syntax that lexically inherits 'this' from the surrounding scope", "Functions that must always explicitly return a value"] },
  { cat: "JavaScript", q: "What does the typeof operator return?", correct: "A string indicating the type of a value, e.g. 'string', 'number', 'object', 'undefined'", options: ["A boolean indicating whether a value exists", "A string indicating the type of a value, e.g. 'string', 'number', 'object', 'undefined'", "The constructor name of the value as a string"] },
  { cat: "JavaScript", q: "What is localStorage?", correct: "A browser API for persisting key-value string data that survives page reloads and browser restarts", options: ["A JavaScript array kept in memory for the current session only", "A browser API for persisting key-value string data that survives page reloads and browser restarts", "A server-side database built into modern browsers"] },
  { cat: "JavaScript", q: "What is sessionStorage?", correct: "Like localStorage but data is cleared when the browser tab is closed", options: ["Storage that syncs across all open tabs automatically", "Like localStorage but data is cleared when the browser tab is closed", "A more secure version of localStorage with encryption"] },
  { cat: "JavaScript", q: "What does Array.find() return?", correct: "The first element that satisfies the test function, or undefined if none found", options: ["An array of all matching elements", "The first element that satisfies the test function, or undefined if none found", "The index of the first matching element"] },
  { cat: "JavaScript", q: "What does Array.some() do?", correct: "Returns true if at least one element passes the test function", options: ["Returns true only if every element passes the test", "Returns true if at least one element passes the test function", "Returns a count of elements that pass the test"] },
  { cat: "JavaScript", q: "What does Array.every() do?", correct: "Returns true only if all elements pass the test function", options: ["Returns true if at least one element passes the test", "Returns true only if all elements pass the test function", "Returns the number of elements that fail the test"] },
  { cat: "JavaScript", q: "What is the difference between call, apply, and bind?", correct: "call invokes immediately with individual args; apply uses an array; bind returns a new function with this set", options: ["They are all identical — just different syntax for the same behavior", "call invokes immediately with individual args; apply uses an array; bind returns a new function with this set", "bind is deprecated and should not be used in modern JavaScript"] },
  { cat: "JavaScript", q: "What is a template literal?", correct: "A string delimited by backticks that supports interpolation with ${} and multi-line text", options: ["A predefined string stored in a constant", "A string delimited by backticks that supports interpolation with ${} and multi-line text", "A regex pattern used to format strings"] },
  { cat: "JavaScript", q: "What does the optional chaining operator (?.) do?", correct: "Safely accesses nested properties, returning undefined instead of throwing if a value is null or undefined", options: ["Checks whether a value is defined before assigning it", "Safely accesses nested properties, returning undefined instead of throwing if a value is null or undefined", "Short-circuits a boolean expression like &&"] },
  { cat: "JavaScript", q: "What does the nullish coalescing operator (??) do?", correct: "Returns the right-hand value only if the left-hand value is null or undefined", options: ["Returns the first truthy value between two operands", "Returns the right-hand value only if the left-hand value is null or undefined", "Merges two objects together, preferring the right side"] },
  { cat: "JavaScript", q: "What is the difference between forEach and map?", correct: "forEach iterates for side effects with no return value; map returns a new transformed array", options: ["forEach is faster; map creates a copy of the original array unchanged", "forEach iterates for side effects with no return value; map returns a new transformed array", "They are identical — map is just the modern alias for forEach"] },
  { cat: "JavaScript", q: "What is an IIFE?", correct: "An Immediately Invoked Function Expression — a function that runs as soon as it is defined", options: ["An inline if-else expression used in JSX", "An Immediately Invoked Function Expression — a function that runs as soon as it is defined", "An imported module that loads asynchronously"] },
  { cat: "JavaScript", q: "What does Object.keys() return?", correct: "An array of an object's own enumerable property names", options: ["An array of an object's values only", "An array of an object's own enumerable property names", "A boolean indicating whether the object has any properties"] },
  { cat: "JavaScript", q: "What is prototypal inheritance in JavaScript?", correct: "Objects inherit properties and methods from other objects via a prototype chain", options: ["A system where classes inherit from other classes like in Java", "Objects inherit properties and methods from other objects via a prototype chain", "A way to copy all properties from one object to another"] },
  { cat: "JavaScript", q: "What does the 'this' keyword refer to in a regular function?", correct: "The object that called the function at runtime — determined by how the function is invoked", options: ["Always the global window object regardless of context", "The object that called the function at runtime — determined by how the function is invoked", "The function itself"] },
  { cat: "JavaScript", q: "What is event bubbling?", correct: "When an event fired on a child element propagates up through its parent elements in the DOM", options: ["When multiple events fire on the same element simultaneously", "When an event fired on a child element propagates up through its parent elements in the DOM", "When an event is delayed until the next animation frame"] },
  { cat: "JavaScript", q: "What does preventDefault() do?", correct: "Stops the browser's default action for an event, like preventing form submission or link navigation", options: ["Stops the event from bubbling up to parent elements", "Stops the browser's default action for an event, like preventing form submission or link navigation", "Removes all event listeners from an element"] },

  // React (20)
  { cat: "React", q: "What is React?", correct: "A JavaScript library for building component-based user interfaces", options: ["A full-stack framework like Ruby on Rails", "A JavaScript library for building component-based user interfaces", "A CSS preprocessor for building UI themes"] },
  { cat: "React", q: "What is JSX?", correct: "A syntax extension allowing HTML-like code inside JavaScript, compiled to React.createElement calls", options: ["A version of JSON used exclusively by React", "A syntax extension allowing HTML-like code inside JavaScript, compiled to React.createElement calls", "A styling language unique to React components"] },
  { cat: "React", q: "What is the difference between props and state?", correct: "Props are read-only data passed from parent to child; state is mutable data managed within a component", options: ["Props are for styling; state is for layout", "Props are read-only data passed from parent to child; state is mutable data managed within a component", "They are the same concept with different names"] },
  { cat: "React", q: "What does the useState hook do?", correct: "Adds local reactive state to a functional component, triggering re-renders when updated", options: ["Fetches remote data when a component mounts", "Adds local reactive state to a functional component, triggering re-renders when updated", "Caches a computed value to avoid re-renders"] },
  { cat: "React", q: "What does the useEffect hook do?", correct: "Runs side effects after render — like data fetching, subscriptions, or DOM manipulation", options: ["Stores values that must never trigger a re-render", "Runs side effects after render — like data fetching, subscriptions, or DOM manipulation", "Replaces the need for useState in class components"] },
  { cat: "React", q: "What is the virtual DOM?", correct: "An in-memory representation of the real DOM that React diffs to calculate minimal updates", options: ["A hidden iframe React uses to sandbox components", "An in-memory representation of the real DOM that React diffs to calculate minimal updates", "The DOM rendered on the server during SSR"] },
  { cat: "React", q: "Why is the key prop important in React lists?", correct: "It lets React identify which items changed, were added, or removed for efficient re-rendering", options: ["It applies a unique CSS style to each list item", "It lets React identify which items changed, were added, or removed for efficient re-rendering", "It prevents duplicate items from being rendered"] },
  { cat: "React", q: "What is a controlled component?", correct: "A form input whose value is managed by React state via onChange and setState", options: ["A component that never re-renders after mounting", "A form input whose value is managed by React state via onChange and setState", "A component that controls its own child components"] },
  { cat: "React", q: "What does useCallback do?", correct: "Memoizes a function reference so it isn't recreated on every render", options: ["Runs a callback function after every render", "Memoizes a function reference so it isn't recreated on every render", "Replaces useEffect for async operations"] },
  { cat: "React", q: "What does useMemo do?", correct: "Memoizes an expensive computed value so it's only recalculated when its dependencies change", options: ["Memorises the previous state value before an update", "Memoizes an expensive computed value so it's only recalculated when its dependencies change", "Caches API responses between renders"] },
  { cat: "React", q: "What is the useRef hook used for?", correct: "Persisting a mutable value across renders without causing re-renders, often for DOM references", options: ["Creating a reactive variable that triggers re-renders", "Persisting a mutable value across renders without causing re-renders, often for DOM references", "Storing the previous value of a state variable"] },
  { cat: "React", q: "What is React Context?", correct: "A built-in way to share data across the component tree without prop drilling", options: ["A replacement for all useState calls in large apps", "A built-in way to share data across the component tree without prop drilling", "A third-party state management library for React"] },
  { cat: "React", q: "What is prop drilling?", correct: "Passing props through multiple intermediate components that don't use them, just to reach a deeply nested child", options: ["A performance optimization that skips unnecessary renders", "Passing props through multiple intermediate components that don't use them, just to reach a deeply nested child", "Accessing DOM nodes directly via refs"] },
  { cat: "React", q: "What does React.lazy() do?", correct: "Enables code-splitting by loading a component lazily when it is first rendered", options: ["Delays a component's state update by one render cycle", "Enables code-splitting by loading a component lazily when it is first rendered", "Wraps a component to prevent unnecessary re-renders"] },
  { cat: "React", q: "What is reconciliation in React?", correct: "The process React uses to diff the virtual DOM and determine the minimal changes to apply to the real DOM", options: ["The process of merging two component state objects", "The process React uses to diff the virtual DOM and determine the minimal changes to apply to the real DOM", "Re-running all useEffect hooks after a state change"] },
  { cat: "React", q: "What is a React Fragment?", correct: "A wrapper (<> </>) that groups multiple elements without adding an extra DOM node", options: ["A reusable snippet of JSX stored in a variable", "A wrapper (<> </>) that groups multiple elements without adding an extra DOM node", "A higher-order component for code reuse"] },
  { cat: "React", q: "What happens when you call setState in React?", correct: "React schedules a re-render of the component with the new state value", options: ["The DOM is immediately updated synchronously", "React schedules a re-render of the component with the new state value", "The component is unmounted and remounted fresh"] },
  { cat: "React", q: "What is a custom hook in React?", correct: "A reusable JavaScript function starting with 'use' that encapsulates stateful logic using built-in hooks", options: ["A hook created by overriding a built-in React hook", "A reusable JavaScript function starting with 'use' that encapsulates stateful logic using built-in hooks", "A class method used in React class components"] },
  { cat: "React", q: "When does useEffect run with an empty dependency array []?", correct: "Only once after the component first mounts", options: ["After every render regardless of what changed", "Only once after the component first mounts", "Whenever any state or prop in the component changes"] },
  { cat: "React", q: "What is the purpose of the Suspense component?", correct: "Displays a fallback UI while waiting for lazy-loaded components or async data to resolve", options: ["Prevents a component from rendering until all props are available", "Displays a fallback UI while waiting for lazy-loaded components or async data to resolve", "Catches JavaScript errors thrown inside child components"] },

  {
    cat: "JavaScript",
    q: "What is the difference between primitive and reference types?",
    correct: "Primitive types are stored by value while reference types are stored by reference",
    options: ["Primitive types are mutable while reference types are immutable", "Primitive types are stored by value while reference types are stored by reference", "Reference types only exist in arrays"],
  },
  {
    cat: "JavaScript",
    q: "Which of these is a primitive type in JavaScript?",
    correct: "string",
    options: ["array", "object", "string"],
  },
  {
    cat: "JavaScript",
    q: "What does Object.freeze() do?",
    correct: "Prevents modifications to an object",
    options: ["Deletes all object properties", "Prevents modifications to an object", "Converts an object into JSON"],
  },
  {
    cat: "JavaScript",
    q: "What does Object.assign() do?",
    correct: "Copies properties from one or more objects into another object",
    options: ["Deletes duplicate object properties", "Copies properties from one or more objects into another object", "Creates deep clones automatically"],
  },
  {
    cat: "JavaScript",
    q: "What is a deep copy?",
    correct: "A copy where nested objects are duplicated instead of referenced",
    options: ["A copy that only copies top-level properties", "A copy where nested objects are duplicated instead of referenced", "A frozen object copy"],
  },
  {
    cat: "JavaScript",
    q: "What is a shallow copy?",
    correct: "A copy where nested objects still reference the original memory",
    options: ["A copy with no properties", "A copy where nested objects still reference the original memory", "A copy created only with loops"],
  },
  {
    cat: "JavaScript",
    q: "What does Array.isArray() do?",
    correct: "Checks whether a value is an array",
    options: ["Checks whether a value is iterable", "Checks whether a value is an array", "Converts values into arrays"],
  },
  {
    cat: "JavaScript",
    q: "What is truthy and falsy in JavaScript?",
    correct: "Values evaluated as true or false in boolean contexts",
    options: ["Special boolean-only variables", "Values evaluated as true or false in boolean contexts", "Comparison operators only"],
  },
  {
    cat: "JavaScript",
    q: "Which value is falsy?",
    correct: "0",
    options: ["[]", "{}", "0"],
  },
  {
    cat: "JavaScript",
    q: "What does parseInt() do?",
    correct: "Converts a string into an integer",
    options: ["Converts a number into a string", "Converts a string into an integer", "Rounds decimal numbers automatically"],
  },
  {
    cat: "JavaScript",
    q: "What does parseFloat() do?",
    correct: "Converts a string into a floating-point number",
    options: ["Rounds decimals to integers", "Converts a string into a floating-point number", "Converts arrays into numbers"],
  },
  {
    cat: "JavaScript",
    q: "What does Number() do?",
    correct: "Converts a value into a number",
    options: ["Checks whether a value is numeric", "Converts a value into a number", "Rounds values automatically"],
  },
  {
    cat: "JavaScript",
    q: "What is coercion in JavaScript?",
    correct: "Automatic type conversion performed by JavaScript",
    options: ["Manual conversion using Number()", "Automatic type conversion performed by JavaScript", "Converting objects into arrays"],
  },
  {
    cat: "JavaScript",
    q: "What does the ternary operator do?",
    correct: "Provides a shorthand for conditional expressions",
    options: ["Loops through arrays", "Provides a shorthand for conditional expressions", "Creates template literals"],
  },
  {
    cat: "JavaScript",
    q: "What is recursion?",
    correct: "A function calling itself until a base condition is met",
    options: ["A loop running infinitely", "A function calling itself until a base condition is met", "A callback inside another callback"],
  },
  {
    cat: "JavaScript",
    q: "What does Array.sort() do?",
    correct: "Sorts array elements in place",
    options: ["Creates a sorted copy only", "Sorts array elements in place", "Filters arrays alphabetically"],
  },
  {
    cat: "JavaScript",
    q: "What does Array.reverse() do?",
    correct: "Reverses the order of elements in an array",
    options: ["Sorts arrays descending", "Reverses the order of elements in an array", "Creates mirrored arrays"],
  },
  {
    cat: "JavaScript",
    q: "What does Array.slice() do?",
    correct: "Returns a shallow copy of part of an array",
    options: ["Mutates the original array permanently", "Returns a shallow copy of part of an array", "Deletes elements from arrays"],
  },
  {
    cat: "JavaScript",
    q: "What does Array.splice() do?",
    correct: "Adds, removes, or replaces elements in an array",
    options: ["Creates copies of arrays only", "Adds, removes, or replaces elements in an array", "Reverses arrays permanently"],
  },
  {
    cat: "JavaScript",
    q: "What is destructuring with default values?",
    correct: "Assigning fallback values when destructured values are undefined",
    options: ["Replacing missing object keys automatically", "Assigning fallback values when destructured values are undefined", "Deleting undefined properties"],
  },
  {
    cat: "JavaScript",
    q: "What is rest syntax (...) used for?",
    correct: "Collecting multiple elements into a single array or object",
    options: ["Spreading arrays into elements", "Collecting multiple elements into a single array or object", "Stopping function execution"],
  },
  {
    cat: "JavaScript",
    q: "What is currying?",
    correct: "Transforming a function into multiple functions each taking one argument",
    options: ["Combining arrays together", "Transforming a function into multiple functions each taking one argument", "Executing nested loops"],
  },
  {
    cat: "JavaScript",
    q: "What is memoization?",
    correct: "Caching function results to improve performance",
    options: ["Storing values in localStorage", "Caching function results to improve performance", "Optimizing CSS rendering"],
  },
  {
    cat: "JavaScript",
    q: "What is debouncing?",
    correct: "Limiting how often a function executes after rapid events",
    options: ["Executing functions repeatedly forever", "Limiting how often a function executes after rapid events", "Preventing functions from returning values"],
  },
  {
    cat: "JavaScript",
    q: "What is throttling?",
    correct: "Ensuring a function runs at most once within a time interval",
    options: ["Stopping functions completely", "Ensuring a function runs at most once within a time interval", "Making functions asynchronous"],
  },
  {
    cat: "JavaScript",
    q: "What is the DOM?",
    correct: "A programming interface representing the HTML document as objects",
    options: ["A browser database", "A programming interface representing the HTML document as objects", "A CSS rendering engine"],
  },
  {
    cat: "JavaScript",
    q: "What does addEventListener do?",
    correct: "Attaches an event handler to an element",
    options: ["Creates new DOM elements", "Attaches an event handler to an element", "Removes events automatically"],
  },
  {
    cat: "JavaScript",
    q: "What does removeEventListener do?",
    correct: "Removes a previously attached event listener",
    options: ["Stops all browser events", "Removes a previously attached event listener", "Deletes DOM elements"],
  },
  {
    cat: "JavaScript",
    q: "What is bubbling phase in events?",
    correct: "The phase where events propagate from child to parent elements",
    options: ["Events propagating from parent to child", "The phase where events propagate from child to parent elements", "Preventing event execution"],
  },
  {
    cat: "JavaScript",
    q: "What is capturing phase in events?",
    correct: "The phase where events travel from parent to child before reaching the target",
    options: ["Events moving upward only", "The phase where events travel from parent to child before reaching the target", "Cancelling all events"],
  },
  {
    cat: "React",
    q: "What is component composition in React?",
    correct: "Building complex UIs by combining smaller reusable components",
    options: ["Using only one component per application", "Building complex UIs by combining smaller reusable components", "Rendering components without props"],
  },
  {
    cat: "React",
    q: "What is the difference between functional and class components?",
    correct: "Functional components are plain functions while class components use ES6 classes",
    options: ["Functional components cannot use state", "Functional components are plain functions while class components use ES6 classes", "Class components render faster always"],
  },
  {
    cat: "React",
    q: "What does lifting state up solve?",
    correct: "Sharing synchronized state between sibling components",
    options: ["Preventing component rendering", "Sharing synchronized state between sibling components", "Improving CSS performance"],
  },
  {
    cat: "React",
    q: "What is React.StrictMode?",
    correct: "A tool highlighting potential problems in development",
    options: ["A production-only optimization tool", "A tool highlighting potential problems in development", "A replacement for PropTypes"],
  },
  {
    cat: "React",
    q: "What is hydration in React?",
    correct: "Attaching React functionality to server-rendered HTML",
    options: ["Loading CSS styles dynamically", "Attaching React functionality to server-rendered HTML", "Refreshing React state automatically"],
  },
  {
    cat: "React",
    q: "What does ReactDOM.createRoot() do?",
    correct: "Creates a root for rendering React components",
    options: ["Creates new React hooks", "Creates a root for rendering React components", "Initializes React Router"],
  },
  {
    cat: "React",
    q: "Why should state updates be immutable?",
    correct: "Because React relies on reference changes to detect updates efficiently",
    options: ["Because JavaScript objects cannot mutate", "Because React relies on reference changes to detect updates efficiently", "Because immutable values use less memory always"],
  },
  {
    cat: "React",
    q: "What does useContext do?",
    correct: "Allows components to consume context values directly",
    options: ["Creates global CSS styles", "Allows components to consume context values directly", "Handles API requests automatically"],
  },
  {
    cat: "React",
    q: "What problem does Context API solve?",
    correct: "Avoiding excessive prop drilling across deeply nested components",
    options: ["Preventing API requests", "Avoiding excessive prop drilling across deeply nested components", "Replacing hooks entirely"],
  },
  {
    cat: "React",
    q: "What does React.memo do?",
    correct: "Prevents unnecessary re-renders by memoizing a component",
    options: ["Stores state permanently", "Prevents unnecessary re-renders by memoizing a component", "Converts components into hooks"],
  },
  {
    cat: "React",
    q: "What is lazy loading in React?",
    correct: "Loading components only when they are needed",
    options: ["Rendering components slowly intentionally", "Loading components only when they are needed", "Delaying state updates"],
  },
  {
    cat: "React",
    q: "What is state in React?",
    correct: "Data managed inside a component that can change over time",
    options: ["Props passed from parent components", "Data managed inside a component that can change over time", "Static configuration values"],
  },
  {
    cat: "React",
    q: "What are props in React?",
    correct: "Inputs passed from parent to child components",
    options: ["Internal component variables only", "Inputs passed from parent to child components", "Built-in React methods"],
  },
  {
    cat: "React",
    q: "What is conditional rendering?",
    correct: "Rendering UI differently based on conditions",
    options: ["Rendering components once only", "Rendering UI differently based on conditions", "Using CSS conditions"],
  },
  {
    cat: "React",
    q: "Why are keys important in lists?",
    correct: "They help React efficiently track list item changes",
    options: ["They apply styles automatically", "They help React efficiently track list item changes", "They make arrays immutable"],
  },
  {
    cat: "React",
    q: "What is the purpose of useReducer?",
    correct: "Managing complex state logic with reducer functions",
    options: ["Reducing bundle size", "Managing complex state logic with reducer functions", "Replacing useEffect entirely"],
  },
  {
    cat: "React",
    q: "What does dependency array in useEffect control?",
    correct: "When the effect should re-run",
    options: ["The component styling order", "When the effect should re-run", "The number of renders allowed"],
  },
  {
    cat: "React",
    q: "What happens if no dependency array is provided to useEffect?",
    correct: "The effect runs after every render",
    options: ["The effect runs only once", "The effect runs after every render", "The effect never runs"],
  },
  {
    cat: "React",
    q: "What is a side effect in React?",
    correct: "Operations interacting with systems outside rendering, like API calls or timers",
    options: ["Updating JSX only", "Operations interacting with systems outside rendering, like API calls or timers", "Rendering child components"],
  },
  {
    cat: "React",
    q: "What does preventDefault commonly do in React forms?",
    correct: "Prevents the browser's default form submission behavior",
    options: ["Stops state updates", "Prevents the browser's default form submission behavior", "Refreshes components automatically"],
  },
  {
    cat: "HTML",
    q: "What does the target='_blank' attribute do on links?",
    correct: "Opens the link in a new browser tab",
    options: ["Downloads the linked file", "Opens the link in a new browser tab", "Preloads the linked page"],
  },
  {
    cat: "HTML",
    q: "What is the purpose of the head element?",
    correct: "Contains metadata and resources for the document",
    options: ["Displays the visible page content", "Contains metadata and resources for the document", "Defines the website footer"],
  },
  {
    cat: "HTML",
    q: "What does the audio element do?",
    correct: "Embeds audio content into a webpage",
    options: ["Creates microphone input", "Embeds audio content into a webpage", "Generates sound effects automatically"],
  },
  {
    cat: "HTML",
    q: "What does the video element do?",
    correct: "Embeds video content into a webpage",
    options: ["Streams video calls automatically", "Embeds video content into a webpage", "Creates animations only"],
  },
  {
    cat: "CSS",
    q: "What does flex-wrap do?",
    correct: "Controls whether flex items stay on one line or wrap onto multiple lines",
    options: ["Adds spacing between items", "Controls whether flex items stay on one line or wrap onto multiple lines", "Changes flex direction"],
  },
  {
    cat: "CSS",
    q: "What does object-fit do?",
    correct: "Controls how images or videos resize inside containers",
    options: ["Changes image file size", "Controls how images or videos resize inside containers", "Applies filters to images"],
  },
  {
    cat: "CSS",
    q: "What does cursor: pointer do?",
    correct: "Shows a pointer cursor indicating an interactive element",
    options: ["Disables mouse interaction", "Shows a pointer cursor indicating an interactive element", "Creates drag-and-drop behavior"],
  },
  {
    cat: "CSS",
    q: "What does opacity control?",
    correct: "The transparency level of an element",
    options: ["The width of an element", "The transparency level of an element", "The stacking order"],
  },
  {
    cat: "CSS",
    q: "What does max-width do?",
    correct: "Sets the maximum width an element can grow to",
    options: ["Forces an exact width", "Sets the maximum width an element can grow to", "Centers elements automatically"],
  },
  {
    cat: "CSS",
    q: "What does vh stand for in CSS?",
    correct: "Viewport height",
    options: ["Variable height", "Viewport height", "Visible height"],
  },
];

// ─── HELPERS ──────────────────────────────────────────────────────────────────
function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function prepareSession(count = 40) {
  return shuffle(ALL_QUESTIONS).slice(0, count).map(item => ({
    ...item,
    options: shuffle(item.options),
  }));
}

const TOTAL = 40;
const TIME_PER_Q = 30;

const CAT_COLORS = {
  HTML:       { bg: "rgba(239,68,68,0.12)",   border: "#ef4444", text: "#fca5a5" },
  CSS:        { bg: "rgba(59,130,246,0.12)",   border: "#3b82f6", text: "#93c5fd" },
  JavaScript: { bg: "rgba(234,179,8,0.12)",    border: "#eab308", text: "#fde047" },
  React:      { bg: "rgba(139,92,246,0.12)",   border: "#8b5cf6", text: "#c4b5fd" },
};

// ─── MAIN COMPONENT ──────────────────────────────────────────────────────────
const Home = () => {
  const [phase, setPhase]       = useState("intro");
  const [questions, setQuestions] = useState([]);
  const [current, setCurrent]   = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore]       = useState(0);
  const [answers, setAnswers]   = useState([]);
  const [timeLeft, setTimeLeft] = useState(TIME_PER_Q);
  const [timedOut, setTimedOut] = useState(false);

  const startQuiz = useCallback(() => {
    setQuestions(prepareSession(TOTAL));
    setCurrent(0); setSelected(null);
    setScore(0); setAnswers([]); setTimeLeft(TIME_PER_Q); setTimedOut(false);
    setPhase("quiz");
  }, []);

  // Timer
  useEffect(() => {
    if (phase !== "quiz") return;
    if (timeLeft <= 0 && !timedOut && selected === null) {
      setTimedOut(true);
      // Record as wrong answer when timed out
      const isCorrect = false;
      if (isCorrect) setScore(s => s + 1);
      setAnswers(prev => [...prev, {
        q: questions[current].q, 
        cat: questions[current].cat,
        chosen: null, 
        correct: questions[current].correct, 
        timedOut: true,
        isCorrect: false
      }]);
      // Auto move to next question after timeout
      setTimeout(() => {
        if (current + 1 >= TOTAL) { 
          setPhase("result"); 
        } else { 
          setCurrent(c => c + 1);
          setSelected(null);
          setTimedOut(false);
          setTimeLeft(TIME_PER_Q);
        }
      }, 1500);
      return;
    }
    if (timedOut || selected !== null) return;
    const t = setTimeout(() => setTimeLeft(v => v - 1), 1000);
    return () => clearTimeout(t);
  }, [phase, timeLeft, timedOut, selected, current, questions]);

  const handleSelect = (opt) => { 
    if (selected === null && !timedOut) {
      setSelected(opt);
      // Auto-confirm and move to next immediately
      const isCorrect = opt === questions[current].correct;
      if (isCorrect) setScore(s => s + 1);
      setAnswers(prev => [...prev, {
        q: questions[current].q, 
        cat: questions[current].cat,
        chosen: opt, 
        correct: questions[current].correct, 
        timedOut: false,
        isCorrect: isCorrect
      }]);
      // Move to next question after a short delay
      setTimeout(() => {
        if (current + 1 >= TOTAL) { 
          setPhase("result"); 
        } else { 
          setCurrent(c => c + 1);
          setSelected(null);
          setTimedOut(false);
          setTimeLeft(TIME_PER_Q);
        }
      }, 300);
    }
  };

  return (
    <div style={s.page}>
      {phase === "intro"  && <Intro onStart={startQuiz} />}
      {phase === "quiz"   && (
        <Quiz
          q={questions[current]} current={current} total={TOTAL}
          selected={selected} timedOut={timedOut}
          timeLeft={timeLeft} score={score}
          onSelect={handleSelect}
        />
      )}
      {phase === "result" && (
        <Result score={score} total={TOTAL} answers={answers} onRetry={startQuiz} />
      )}
    </div>
  );
};

// ─── INTRO ────────────────────────────────────────────────────────────────────
const Intro = ({ onStart }) => (
  <div style={s.introCard}>
    <p style={s.eyebrow}>JUNIOR FRONTEND DEVELOPER</p>
    <h1 style={s.introTitle}>Dev Quiz</h1>
    <p style={s.introSub}>Test your skills across HTML, CSS, JavaScript & React</p>
    <div style={s.chipRow}>
      {["📋 40 questions", "⏱ 30s per question", "🔀 Random every attempt", "📚 200-question bank"].map(c => (
        <span key={c} style={s.chip}>{c}</span>
      ))}
    </div>
    <div style={s.catGrid}>
      {Object.entries(CAT_COLORS).map(([cat, col]) => (
        <div key={cat} style={{ ...s.catCard, background: col.bg, border: `1px solid ${col.border}` }}>
          <span style={{ color: col.text, fontWeight: 700, fontSize: 13 }}>{cat}</span>
        </div>
      ))}
    </div>
    <button style={s.startBtn} onClick={onStart}>Start Quiz →</button>
    <p style={s.introNote}>Questions and answer options are shuffled on every attempt</p>
  </div>
);

// ─── QUIZ ─────────────────────────────────────────────────────────────────────
const Quiz = ({ q, current, total, selected, timedOut, timeLeft, score, onSelect }) => {
  const progress = (current / total) * 100;
  const timerPct = (timeLeft / TIME_PER_Q) * 100;
  const timerColor = timeLeft <= 10 ? "#ef4444" : "#22d3ee";
  const cat = q?.cat || "HTML";
  const catCol = CAT_COLORS[cat] || CAT_COLORS.HTML;

  return (
    <div style={s.quizWrap}>
      {/* Top bar */}
      <div style={s.topbar}>
        <span style={s.topLabel}>Q {current + 1} / {total}</span>
        <div style={s.timerWrap}>
          <svg width="40" height="40" viewBox="0 0 40 40" style={{ transform: "rotate(-90deg)" }}>
            <circle cx="20" cy="20" r="17" fill="none" stroke="#1e293b" strokeWidth="3.5" />
            <circle cx="20" cy="20" r="17" fill="none" stroke={timerColor} strokeWidth="3.5"
              strokeDasharray={`${(timerPct / 100) * 106.8} 106.8`} strokeLinecap="round"
              style={{ transition: "stroke-dasharray 1s linear, stroke 0.3s" }} />
          </svg>
          <span style={{ ...s.timerNum, color: timerColor }}>{timeLeft}</span>
        </div>
        <span style={s.topLabel}>Score: <strong style={{ color: "#f1f5f9" }}>{score}</strong></span>
      </div>

      {/* Progress */}
      <div style={s.progBar}><div style={{ ...s.progFill, width: `${progress}%` }} /></div>

      {/* Card */}
      <div style={s.card}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
          <span style={{ ...s.catBadge, background: catCol.bg, border: `1px solid ${catCol.border}`, color: catCol.text }}>{cat}</span>
          <span style={s.qnum}>Question {current + 1}</span>
        </div>

        <p style={s.qtext}>{q.q}</p>

        <div style={s.options}>
          {q.options.map((opt, i) => {
            let extraStyle = {};
            if (timedOut) {
              // On timeout, show the correct answer
              if (opt === q.correct) {
                extraStyle = { background: "rgba(34,197,94,0.12)", border: "1.5px solid #22c55e", color: "#86efac" };
              }
            } else if (selected !== null) {
              // After selection, show if answer was correct or wrong
              if (opt === q.correct) {
                extraStyle = { background: "rgba(34,197,94,0.12)", border: "1.5px solid #22c55e", color: "#86efac" };
              } else if (opt === selected && opt !== q.correct) {
                extraStyle = { background: "rgba(239,68,68,0.12)", border: "1.5px solid #ef4444", color: "#fca5a5" };
              }
            } else if (selected === opt) {
              extraStyle = { background: "rgba(34,211,238,0.1)", border: "1.5px solid #22d3ee", color: "#67e8f9" };
            }

            // Disable all buttons after selection or timeout
            const isDisabled = selected !== null || timedOut;

            return (
              <button key={i} disabled={isDisabled}
                onClick={() => onSelect(opt)}
                style={{ ...s.optBtn, ...extraStyle }}>
                <span style={{ ...s.optLetter, color: selected === opt && selected === null ? "#22d3ee" : "#475569" }}>
                  {["A", "B", "C"][i]}
                </span>
                <span style={{ flex: 1, fontSize: 14, lineHeight: 1.55 }}>{opt}</span>
              </button>
            );
          })}
        </div>

        {timedOut && <p style={s.timeoutMsg}>⏱ Time's up! Moving to next question...</p>}
        {selected !== null && !timedOut && (
          <p style={s.feedbackMsg}>
            {selected === q.correct ? "✓ Correct!" : "✗ Incorrect!"} Moving to next question...
          </p>
        )}
      </div>
    </div>
  );
};

// ─── RESULT ───────────────────────────────────────────────────────────────────
const Result = ({ score, total, answers, onRetry }) => {
  const pct = Math.round((score / total) * 100);
  const grade =
    pct >= 85 ? { label: "Excellent! 🎉", color: "#22c55e" } :
    pct >= 70 ? { label: "Good job! 👏",  color: "#22d3ee" } :
    pct >= 50 ? { label: "Keep going 💪", color: "#f59e0b" } :
    { label: "Needs work 📚", color: "#ef4444" };

  // Category breakdown
  const cats = {};
  answers.forEach(a => {
    if (!cats[a.cat]) cats[a.cat] = { correct: 0, total: 0 };
    cats[a.cat].total++;
    if (a.isCorrect) cats[a.cat].correct++;
  });

  // Filter only incorrect answers (including timeouts)
  const incorrectAnswers = answers.filter(a => !a.isCorrect);

  return (
    <div style={s.resultCard}>
      <p style={{ ...s.gradeBadge, color: grade.color, borderColor: grade.color }}>{grade.label}</p>
      <div style={s.scoreBig}>{score}<span style={s.scoreOf}>/{total}</span></div>
      <p style={s.scorePct}>{pct}% correct</p>

      {/* Category breakdown */}
      <div style={s.catBreakdown}>
        {Object.entries(cats).map(([cat, data]) => {
          const col = CAT_COLORS[cat] || CAT_COLORS.HTML;
          const catPct = Math.round((data.correct / data.total) * 100);
          return (
            <div key={cat} style={{ ...s.catBreakCard, background: col.bg, border: `1px solid ${col.border}` }}>
              <span style={{ color: col.text, fontSize: 12, fontWeight: 700 }}>{cat}</span>
              <span style={{ color: "#f1f5f9", fontSize: 16, fontWeight: 800 }}>{data.correct}/{data.total}</span>
              <span style={{ color: "#64748b", fontSize: 11 }}>{catPct}%</span>
            </div>
          );
        })}
      </div>

      {/* Incorrect Answers Review Section */}
      {incorrectAnswers.length > 0 && (
        <>
          <p style={{ color: "#475569", fontSize: 12, marginBottom: 10, textAlign: "left" }}>
            INCORRECT ANSWERS & CORRECTIONS ({incorrectAnswers.length})
          </p>
          <div style={s.reviewList}>
            {incorrectAnswers.map((a, i) => {
              const borderColor = a.timedOut ? "#f59e0b" : "#ef4444";
              return (
                <div key={i} style={{ ...s.reviewItem, borderLeftColor: borderColor }}>
                  <div style={{ display: "flex", alignItems: "flex-start", gap: 8 }}>
                    <span style={{ ...s.catBadge, ...{ background: CAT_COLORS[a.cat]?.bg, border: `1px solid ${CAT_COLORS[a.cat]?.border}`, color: CAT_COLORS[a.cat]?.text, fontSize: 10, padding: "2px 7px", flexShrink: 0 } }}>{a.cat}</span>
                    <p style={s.reviewQ}>{i + 1}. {a.q}</p>
                  </div>
                  {a.timedOut ? (
                    <p style={s.reviewStatus}>⏱ Timed out — Correct answer: <strong style={{ color: "#86efac" }}>{a.correct}</strong></p>
                  ) : (
                    <p style={s.reviewStatus}>
                      ✗ You chose: <strong style={{ color: "#fca5a5" }}>{a.chosen}</strong><br />
                      ✓ Correct answer: <strong style={{ color: "#86efac" }}>{a.correct}</strong>
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </>
      )}

      {/* If all answers were correct */}
      {incorrectAnswers.length === 0 && (
        <div style={s.perfectScore}>
          <p style={{ color: "#22c55e", fontSize: 14, marginBottom: 16 }}>🎉 Perfect score! All answers correct! 🎉</p>
        </div>
      )}

      <button style={s.startBtn} onClick={onRetry}>Try Again →</button>
    </div>
  );
};

// ─── STYLES ───────────────────────────────────────────────────────────────────
const s = {
  page: { minHeight: "100vh", background: "#0a0f1e", display: "flex", alignItems: "flex-start", justifyContent: "center", padding: "1.5rem 1rem", fontFamily: "'DM Sans', system-ui, sans-serif" },

  // Intro
  introCard: { width: "100%", maxWidth: 540, background: "#0f172a", border: "1px solid #1e293b", borderRadius: 24, padding: "2.5rem 2rem", textAlign: "center", marginTop: "1rem" },
  eyebrow: { fontSize: 10, letterSpacing: "0.16em", color: "#22d3ee", fontWeight: 800, marginBottom: 12 },
  introTitle: { fontSize: 52, fontWeight: 800, color: "#f1f5f9", margin: "0 0 10px", letterSpacing: "-0.02em" },
  introSub: { color: "#64748b", fontSize: 14, lineHeight: 1.6, marginBottom: "1.25rem" },
  chipRow: { display: "flex", gap: 6, justifyContent: "center", flexWrap: "wrap", marginBottom: "1.25rem" },
  chip: { background: "#1e293b", border: "1px solid #334155", borderRadius: 99, padding: "5px 12px", fontSize: 11, color: "#94a3b8" },
  catGrid: { display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: 8, marginBottom: "1.75rem" },
  catCard: { borderRadius: 10, padding: "10px 8px", textAlign: "center" },
  startBtn: { background: "linear-gradient(135deg,#22d3ee,#818cf8)", border: "none", borderRadius: 12, padding: "13px 0", color: "#fff", fontWeight: 700, fontSize: 15, cursor: "pointer", fontFamily: "inherit", width: "100%", marginBottom: 12 },
  introNote: { color: "#334155", fontSize: 11 },

  // Quiz
  quizWrap: { width: "100%", maxWidth: 640, display: "flex", flexDirection: "column", alignItems: "stretch" },
  topbar: { display: "flex", alignItems: "center", justifyContent: "space-between", padding: "10px 0 8px", borderBottom: "1px solid #1e293b", marginBottom: 12 },
  topLabel: { color: "#64748b", fontSize: 12, fontWeight: 600 },
  timerWrap: { position: "relative", width: 40, height: 40, display: "flex", alignItems: "center", justifyContent: "center" },
  timerNum: { position: "absolute", fontSize: 11, fontWeight: 800 },
  progBar: { width: "100%", height: 3, background: "#1e293b", borderRadius: 2, marginBottom: 16 },
  progFill: { height: "100%", background: "linear-gradient(90deg,#22d3ee,#818cf8)", borderRadius: 2, transition: "width 0.4s" },
  card: { background: "#0f172a", border: "1px solid #1e293b", borderRadius: 20, padding: "1.75rem" },
  catBadge: { fontSize: 11, fontWeight: 700, borderRadius: 99, padding: "3px 10px", letterSpacing: "0.04em" },
  qnum: { fontSize: 11, color: "#475569", fontWeight: 600 },
  qtext: { fontSize: 17, fontWeight: 600, color: "#f1f5f9", lineHeight: 1.55, marginBottom: "1.5rem" },
  options: { display: "flex", flexDirection: "column", gap: 9 },
  optBtn: { display: "flex", alignItems: "flex-start", gap: 12, padding: "13px 15px", borderRadius: 12, cursor: "pointer", textAlign: "left", border: "1.5px solid #334155", background: "transparent", color: "#cbd5e1", fontFamily: "inherit", width: "100%", transition: "all 0.15s" },
  optLetter: { fontSize: 11, fontWeight: 800, minWidth: 18, paddingTop: 1 },
  timeoutMsg: { marginTop: 10, fontSize: 12, color: "#f59e0b", textAlign: "center" },
  feedbackMsg: { marginTop: 10, fontSize: 12, color: "#22d3ee", textAlign: "center" },

  // Result
  resultCard: { width: "100%", maxWidth: 600, background: "#0f172a", border: "1px solid #1e293b", borderRadius: 24, padding: "2rem 1.75rem", textAlign: "center", marginTop: "0.5rem" },
  gradeBadge: { fontSize: 12, fontWeight: 700, border: "1px solid", borderRadius: 99, display: "inline-block", padding: "4px 16px", marginBottom: 14, letterSpacing: "0.06em" },
  scoreBig: { fontSize: 68, fontWeight: 800, color: "#f1f5f9", lineHeight: 1 },
  scoreOf: { fontSize: 34, color: "#475569", fontWeight: 600 },
  scorePct: { color: "#64748b", fontSize: 14, margin: "6px 0 1.25rem" },
  catBreakdown: { display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 8, marginBottom: "1.5rem" },
  catBreakCard: { borderRadius: 10, padding: "10px 8px", display: "flex", flexDirection: "column", alignItems: "center", gap: 4 },
  reviewList: { textAlign: "left", display: "flex", flexDirection: "column", gap: 8, marginBottom: "1.5rem", maxHeight: 380, overflowY: "auto" },
  reviewItem: { background: "#0a0f1e", borderRadius: "0 10px 10px 0", padding: "10px 12px", borderLeft: "3px solid" },
  reviewQ: { fontSize: 12, color: "#94a3b8", marginBottom: 5, lineHeight: 1.5 },
  reviewStatus: { fontSize: 11, color: "#64748b", lineHeight: 1.7, marginTop: 4 },
  perfectScore: { textAlign: "center", marginBottom: "1.5rem" },
};

export default Home;