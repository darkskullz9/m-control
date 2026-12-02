import {useState} from 'react';

import Sidebar from './components/Sidebar/Sidebar';
import Pads from './pages/Pads/Pads';

import styles from './App.module.css';

type Page = "pads" | "mixer" | "jog-wheel" | "settings";

function App() {
	const [activePage, setActivePage] = useState<Page>("pads");

	return (
		<div className={styles.app}>
			<Sidebar
				activePage={activePage}
				onPageChange={setActivePage}
			/>

			<main className={styles.main}>
				{activePage === "pads" && <Pads />}
				{activePage === "mixer" && <div><h1>Mixer</h1></div>}
				{activePage === "jog-wheel" && <div><h1>Jog Wheel</h1></div>}
				{activePage === "settings" && <div><h1>Settings</h1></div>}
			</main>
		</div>
	);
}

export default App;
