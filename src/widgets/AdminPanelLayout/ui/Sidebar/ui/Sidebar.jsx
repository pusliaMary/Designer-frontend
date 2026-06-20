import { adminPanelNavigation } from "../lib/tabs";
import logo from "@/shared/assets/images/logo.webp";
import { getStyles } from '@/shared/lib';
import { Button } from "@/shared/ui/Button";
import { Stack } from "@/shared/ui/Stack";
import { useAuth } from "@/features/AdminAuth";
import { useToggle } from "@/shared/lib";
import { BurgerButton } from "@/shared/ui/BurgerButton";
import { useWindowWidth } from "@techlabteam/useful-hooks";
import { useNavigate } from "react-router";
import style from "./Sidebar.module.scss";
import { getRouteAuth } from "@/shared/lib";

export const SideBar = ({ activeFeature, onTabClick }) => {
    const sidebarTabs = Object.values(adminPanelNavigation).map(({ key, label }) => ({ key, label }));

    const { isOpen, toggle, close } = useToggle();
    const width = useWindowWidth();
    const isMobile = width <= 768;


    const { logout } = useAuth();

    const navigate = useNavigate();

    const handleLogout = async () => {
        try {
            await logout();
            navigate(getRouteAuth());
        } catch (error) {
            console.error("Logout error", error);
        }
    };

    return (
        <>
            {isMobile && (
                <Stack max className={style.burger}>
                    <BurgerButton
                        isOpen={isOpen}
                        toggleMenu={toggle}
                        ariaLabel="Toggle Sidebar"
                    />
                </Stack>

            )}

            <Stack tag="aside" direction="column"
                align="center" justify="between"
                className={getStyles(style.sidebar, { [style.open]: isOpen }, [])}
            >
                <img src={logo} alt="Logo" className={style.logo} />

                <ul className={style.menu}>
                    {sidebarTabs.map(({ key, label }) => (
                        <li key={key}>
                            <Button
                                onClick={() => {
                                    onTabClick(key);
                                    close();
                                }}
                                className={getStyles(style.link,
                                    { [style.active]: activeFeature === key }, [])}
                            >
                                {label.toUpperCase()}
                            </Button>
                        </li>
                    ))}
                </ul>

                <Button
                    size="sm"
                    variant='primary'
                    onClick={handleLogout}
                >
                    Sign Out
                </Button>
            </Stack>
        </>
    );
};
