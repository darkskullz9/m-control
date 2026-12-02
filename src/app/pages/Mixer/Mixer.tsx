import styles from './Mixer.module.css';

function Mixer() {
    return (
        <section className={styles.container}>
            <header className={styles.header}>
                <h1>Mixer</h1>
            </header>

            <div className={styles.content}>
                <p>FL Studio Mixer Controller</p>
            </div>
        </section>
    );
}

export default Mixer;