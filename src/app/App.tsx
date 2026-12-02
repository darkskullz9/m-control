import {useState} from 'react';

import Sidebar from './components/Sidebar/Sidebar';
import Pads from './pages/Pads/Pads';
import Mixer from './pages/Mixer/Mixer';
import JogWheel from './pages/JogWheel/JogWheel';
import Settings from './pages/Settings/Settings';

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
				{activePage === "mixer" && <Mixer />}
				{activePage === "jog-wheel" && <JogWheel />}
				{activePage === "settings" && <Settings />}
			</main>
		</div>
	);
}

export default App;
