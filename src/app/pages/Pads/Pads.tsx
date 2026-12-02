import styles from './Pads.module.css';

function Pads() {
    return (
        <section className={styles.container}>
            <header className={styles.header}>
                <h1>Pads</h1>
            </header>

            <div className={styles.content}>
                <p>Pad controller</p>
            </div>
        </section>
    );
}

export default Pads;