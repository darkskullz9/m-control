import {useState} from 'react';

import Sidebar from './components/Sidebar/Sidebar';
import styles from './App.module.css';

type Page = "pads" | "mixer" | "jog-wheel" | "settings";

function App() {
	const [activePage, setActivePage] = useState<Page>("pads");

	const pageTitles: Record<Page, string> = {
		pads: "Pads",
		mixer: "Mixer",
		"jog-wheel": "Jog Wheel",
		settings: "Settings",
	};

	return (
		<div className={styles.app}>
			<Sidebar
				activePage={activePage}
				onPageChange={setActivePage}
			/>

			<main className={styles.main}>
				<h1>{pageTitles[activePage]}</h1>
			</main>
		</div>
	);
}

export default App;
