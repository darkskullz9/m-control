import { useState } from 'react';
import Midi, { type MidiDevice } from '../../../platform/midi/midi';

import styles from './Settings.module.css';

function Settings() {
    const [devices, setDevices] = useState<MidiDevice[]>([]);
    const [isScanning, setIsScanning] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [hasScanned, setHasScanned] = useState(false);

    async function scanMidiDevices() {
        setIsScanning(true);
        setError(null);

        try {
            const result = await Midi.getDevices();

            setDevices(result.devices);
            setHasScanned(true);
        } catch (error) {
            console.error('Error scanning MIDI devices:', error);

            setError(error instanceof Error
                ? error.message
                : "Unable to connect MIDI devices."
            );
        } finally {
            setIsScanning(false);
        }
    }

    return (
        <section className={styles.container}>
            <header className={styles.header}>
                <h1>Settings</h1>
            </header>

            <div className={styles.content}>
                <div className={styles.midiDiagnostic}>
                    <h2>MIDI Diagnostic</h2>

                    <p className={styles.description}>
                        Detect MIDI devices connected to Android.
                    </p>

                    <button
                        type="button"
                        onClick={scanMidiDevices}
                        disabled={isScanning}
                    >
                        {isScanning ? "Scanning..." : "Scan MIDI Devices"}
                    </button>

                    {error && (
                        <p className={styles.error}>
                            {error}
                        </p>
                    )}

                    {hasScanned && (
                        <div className={styles.results}>
                            <p>
                                {devices.length} MIDI device(s) found.
                            </p>

                            {devices.length > 0 && (
                                <ul>
                                    {devices.map((device) => (
                                        <li key={device.id}>
                                            <strong>
                                                {device.name || `Device ${device.id}`}
                                            </strong>

                                            <span>
                                                Manufacturer: {device.manufacturer || "Unknown"}
                                            </span>

                                            <span>
                                                Product: {device.product || "Unknown"}
                                            </span>

                                            <span>
                                                Inputs: {device.inputPorts}
                                            </span>

                                            <span>
                                                Outputs: {device.outputPorts}
                                            </span>
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </div>
                    )}

                    {!hasScanned && !error && (
                        <p className={styles.placeholder}>
                            No scan performed yet.
                        </p>
                    )}
                </div>
            </div>
        </section>
    );
}

export default Settings;