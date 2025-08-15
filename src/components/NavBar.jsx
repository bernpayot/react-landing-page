import Hamburger from '../assets/nav-bar/hamburger.svg'
import Logo from '../assets/nav-bar/yt-logo.svg'
import SearchBtn from '../assets/nav-bar/search-btn.svg'
import CreateVideo from '../assets/nav-bar/create-video.svg'
import Notification from '../assets/nav-bar/notification-bell.svg'
import Avatar from '../assets/nav-bar/account-avatar.svg'
import './NavBar.css'

function NavBar() {
    return(
        <nav className="nav-bar">
            <div className="left-side">
                <img src={Hamburger} alt="Menu" />
                <img src={Logo} alt="YouTube" />
            </div>
            <div className="search-tab">
                <input type="text" id="search" placeholder="Search" />
                <button type="button" aria-label="Search">
                    <img src={SearchBtn} alt="Search" />
                </button>
            </div>
            <div className="right-side">
                <button className="icon-button" aria-label="Create">
                    <img src={CreateVideo} alt="Create" />
                </button>
                <button className="icon-button" aria-label="Notifications">
                    <img src={Notification} alt="Notifications" />
                </button>
                <button className="avatar-button" aria-label="Account">
                    <img src={Avatar} alt="Account" />
                </button>
            </div>
        </nav>
    );
}

export default NavBar