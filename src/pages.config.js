import Home from './pages/Home';
import Participants from './pages/Participants';
import Register from './pages/Register';
import Rules from './pages/Rules';
import Sponsors from './pages/Sponsors';
import __Layout from './Layout.jsx';


export const PAGES = {
    "Home": Home,
    "Participants": Participants,
    "Register": Register,
    "Rules": Rules,
    "Sponsors": Sponsors,
}

export const pagesConfig = {
    mainPage: "Home",
    Pages: PAGES,
    Layout: __Layout,
};