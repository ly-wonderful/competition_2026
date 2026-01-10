import Register from './pages/Register';
import Participants from './pages/Participants';
import Rules from './pages/Rules';
import Home from './pages/Home';
import __Layout from './Layout.jsx';


export const PAGES = {
    "Register": Register,
    "Participants": Participants,
    "Rules": Rules,
    "Home": Home,
}

export const pagesConfig = {
    mainPage: "Home",
    Pages: PAGES,
    Layout: __Layout,
};