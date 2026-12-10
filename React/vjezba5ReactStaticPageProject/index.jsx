import { react } from "react";
import {createRoot} from "react-dom/client"
import { Fragment } from "react";
import Header from "./Header";
import MainContent from "./MainContent";
import Footer from "./Footer";
import VolimNoru from "./VolimNoru";

const root = createRoot(document.getElementById("root"))

root.render(
    <main>
        <Page/>
    </main>
)

function Page() {
  return (
    <>
        <Header/>
        <MainContent/>
        <VolimNoru/>
        <Footer/>
    </>
  )
}











