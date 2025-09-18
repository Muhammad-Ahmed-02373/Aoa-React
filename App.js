const heading = React.createElement("h1",{id: "heading", xyz: "abc"},"Hello world from react!");
// Above line just creates a react element which is not an h1 tag but rather a js object

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(heading);
// Above line render function is responsible for taking that react element and then converting it into the h1 tag and putting it into the root div

const parent = React.createElement("div",
    {id: "parent"},
    [React.createElement("div",
        {id: "child"},
        [React.createElement("h1",
            {},
            "I am an h1 tag"),
        React.createElement("h2",
            {},
            "I am an h1 tag's brother")]),
    React.createElement("div",
        {id: "child2"},
        [React.createElement("h1",
            {},
            "I am an h1 tag"),
        React.createElement("h2",
            {},
            "I am an h1 tag's brother")])]
);
root.render(parent);
// Above line the render function REPLACES whatever is inside of the div with the id root