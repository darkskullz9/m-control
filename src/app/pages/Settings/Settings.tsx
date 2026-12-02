import styles from './Settings.module.css';

function Settings() {
    return (
        <section className={styles.container}>
            <header className={styles.header}>
                <h1>Settings</h1>
            </header>

            <div className={styles.content}>
                <p>Application settings</p>
            </div>
        </section>
    );
}

export default Settings;