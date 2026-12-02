import {Disc3, Grid2X2, Settings, SlidersVertical} from 'lucide-react';
import styles from './Sidebar.module.css';

type Page = "pads" | "mixer" | "jog-wheel" | "settings";

interface SidebarProps {
    activePage: Page;
    onPageChange: (page: Page) => void;
}

const navigationItems = [
	{
		id: "pads",
		label: "Pads",
		icon: Grid2X2,
	},
	{
		id: "mixer",
		label: "Mixer",
		icon: SlidersVertical,
	},
	{
		id: "jog-wheel",
		label: "Jog Wheel",
		icon: Disc3,
	},
] as const;

function Sidebar({activePage, onPageChange}: SidebarProps) {
    return (
        <aside className={styles.sidebar}>
            <nav className={styles.navigation} aria-label="Main navigation">
                {navigationItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = activePage === item.id;

                    return (
                        <button
                            key={item.id}
                            type="button"
                            className={`${styles.navButton} ${isActive ? styles.active : ""}`}
                            aria-label={item.label}
                            aria-current={isActive ? "page" : undefined}
                            title={item.label}
                            onClick={() => onPageChange(item.id)}
                        >
                            <Icon size={22} strokeWidth={1.8} />
                        </button>
                    );
                })}
            </nav>

            <button
                type="button"
                className={`${styles.navButton} ${activePage === "settings" ? styles.active : ""}`}
                aria-label="Settings"
                aria-current={activePage === "settings" ? "page" : undefined}
                title="Settings"
                onClick={() => onPageChange("settings")}
            >
                <Settings size={22} strokeWidth={1.8} />
            </button>
        </aside>
    )
}

export default Sidebar;