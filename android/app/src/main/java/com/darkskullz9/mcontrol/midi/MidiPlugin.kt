package com.darkskullz9.mcontrol.midi

import android.media.midi.MidiDeviceInfo
import android.media.midi.MidiManager
import android.os.Build

import com.getcapacitor.JSArray
import com.getcapacitor.JSObject
import com.getcapacitor.Plugin
import com.getcapacitor.PluginCall
import com.getcapacitor.PluginMethod
import com.getcapacitor.annotation.CapacitorPlugin

@CapacitorPlugin(name = "Midi")
class MidiPlugin : Plugin() {
    @PluginMethod
    fun getDevices(call: PluginCall) {
        val midiManager = context.getSystemService(MidiManager::class.java)

        if (midiManager == null) {
            call.reject("MIDI not supported on this device")
            return
        }

        val devices = if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
            midiManager.getDevicesForTransport(
                MidiManager.TRANSPORT_MIDI_BYTE_STREAM
            ).toList()
        } else {
            midiManager.devices.toList()
        }

        val result = JSArray()

        devices.forEach { device ->
            val item = JSObject().apply {
                put("id", device.id)
                put("type", device.type)
                put("name", device.properties.getString(MidiDeviceInfo.PROPERTY_NAME))
                put("manufacturer", device.properties.getString(
                    MidiDeviceInfo.PROPERTY_MANUFACTURER
                ))

                put("product", device.properties.getString(
                    MidiDeviceInfo.PROPERTY_PRODUCT
                ))

                put("inputPorts", device.inputPortCount)
                put("outputPorts", device.outputPortCount)
            }
            result.put(item)
        }

        val response = JSObject().apply {
            put("devices", result)
        }

        call.resolve(response)
    }
}