const heading = React.createElement("h1", {id: "heading"}, "Hello World from React");
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(heading);

const heading2 = React.createElement("h2", {id: "heading2"}, "Hello World from React 2");
root.render(heading2);