// Uvozi React biblioteku - potrebna za JSX sintaksu
import {React} from "react";

// createRoot je API za renderiranje React aplikacije u browser
import {createRoot} from "react-dom/client";

// createRoot() pretvara običan HTML element u React kontejner
const root=createRoot(document.getElementById("root"))

const reactElemet=<h1>Hello from JSX</h1>
console.log(reactElemet)
root.render(
    reactElemet
)