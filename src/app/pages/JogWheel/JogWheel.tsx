import styles from './JogWheel.module.css';

function JogWheel() {
    return (
        <section className={styles.container}>
            <header className={styles.header}>
                <h1>Jog Wheel</h1>
            </header>

            <div className={styles.content}>
                <p>Jog Wheel Controller</p>
            </div>
        </section>
    );
}

export default JogWheel;