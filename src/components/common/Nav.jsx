
import { useEffect, useState } from "react";
import Icons from "./Icons";
import Logo from "/assets/images/svg/logo.svg";

const Nav = () => {
    const MENU_FILTER_LIST = [
        { title: "Works", link: "/profile" },
        { title: "Blog", link: "/billing" },
        { title: "Contact", link: "#support" },
    ];
    const [isNavOpen, setIsNavOpen] = useState(false);

    useEffect(() => {
        if (isNavOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
    }, [isNavOpen]);
    return (
        <div className="max-w-295 w-full py-5.75 px-5  relative  mx-auto  flex justify-between items-center  ">
  <a href="/"><img src={Logo} alt="logo" width={70} height={70}  /></a>
            <ul className={`flex gap-8 items-center max-lg:fixed max-lg:flex-col max-lg:px-4 max-lg:justify-center max-lg:items-center max-lg:w-full max-lg:h-full max-lg:bg-white max-lg:top-0 duration-300 ease-linear transition-all max-lg:z-10  ${isNavOpen ? "max-lg:right-0 " : "max-lg:-right-full"} `}>
                {MENU_FILTER_LIST.map((item, i) => (
                    <li key={i} className="relative">
                        <a href=""
                            aria-label="nav links"
                            to={item.link}
                            className={` text-black  text-xl hover:text-sky-blue font-medium  duration-300 ease-linear transition-all relative after:left-0 cursor-pointer z-20 after:duration-300 after:-bottom-0.5 after:transition-all after:right-full hover:after:right-0 after:h-0.5 after:absolute after:bg-sky-blue after:rounded-md `}
                        >
                            {item.title}
                        </a>
                    </li>
                ))}
            </ul>
          
            <div className="lg:hidden z-50 text-white text-2xl cursor-pointer" onClick={() => setIsNavOpen(!isNavOpen)}>
                {isNavOpen ? <Icons icon="closeIcon" /> : <Icons icon="menuIcon" />}
            </div>
        </div>
    );
}

export default Nav;