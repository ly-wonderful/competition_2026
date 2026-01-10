import Home from './pages/Home';
import Register from './pages/Register';
import Participants from './pages/Participants';
import Rules from './pages/Rules';
import __Layout from './Layout.jsx';


export const PAGES = {
    "Home": Home,
    "Register": Register,
    "Participants": Participants,
    "Rules": Rules,
}

export const pagesConfig = {
    mainPage: "Home",
    Pages: PAGES,
    Layout: __Layout,
};