import { registerPlugin } from '@capacitor/core';

export interface MidiDevice {
    id: number;
    type: number;
    name: string | null;
    manufacturer: string | null;
    product: string | null;
    inputPorts: number;
    outputPorts: number;
}

interface MidiPlugin {
    getDevices(): Promise<{
        devices: MidiDevice[]
    }>;
}

const Midi = registerPlugin<MidiPlugin>('Midi');

export default Midi;