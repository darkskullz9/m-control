package com.darkskullz9.mcontrol.midi

import android.media.midi.MidiDevice
import android.media.midi.MidiDeviceInfo
import android.media.midi.MidiInputPort
import android.media.midi.MidiManager
import android.media.midi.MidiOutputPort
import android.os.Build
import android.os.Handler
import android.os.Looper

import com.getcapacitor.JSArray
import com.getcapacitor.JSObject
import com.getcapacitor.Plugin
import com.getcapacitor.PluginCall
import com.getcapacitor.PluginMethod
import com.getcapacitor.annotation.CapacitorPlugin

@CapacitorPlugin(name = "Midi")
class MidiPlugin : Plugin() {
    private var midiDevice: MidiDevice? = null
    private var midiInputPort: MidiInputPort? = null
    private var midiOutputPort: MidiOutputPort? = null
    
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
    
    @PluginMethod
    fun openDevice(call: PluginCall) {
        val deviceId = call.getInt("deviceId")
        
        if (deviceId == null) {
            call.reject("A MIDI device ID is required.")
            return
        }
        
        val midiManager = context.getSystemService(MidiManager::class.java)
        
        if (midiManager == null) {
            call.reject("MIDI not supported on this device")
            return
        }
        
        val devices = if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
            midiManager.getDevicesForTransport(
                MidiManager.TRANSPORT_MIDI_BYTE_STREAM
            )
        } else {
            midiManager.devices.toSet()
        }
        
        val deviceInfo = devices.findOrNull { 
            it.id == deviceId 
        }
        
        if (deviceInfo == null) {
            call.reject("Device not found")
            return
        }
        
        if (deviceInfo.inputPortCount == 0 || deviceInfo.outputPortCount == 0) {
            call.reject("Device has no available ports")
            return
        }
        
        closeActiveDevice()
        
        midiManager.openDevice(
            deviceInfo,
            { device -> 
                if (device == null) {
                    call.reject("Failed to open device")
                    return@openDevice
                }
                
                val inputPort = device.openInputPort(0)
                val outputPort = device.openOutputPort(0)
                
                if (inputPort == null || outputPort == null) {
                    inputPort?.close()
                    outputPort?.close()
                    device.close()
                    
                    call.reject("Unable to open MIDI ports.")
                    return@openDevice
                }
                
                midiDevice = device
                midiInputPort = inputPort
                midiOutputPort = outputPort
                
                val response = JSObject().apply {
                    put("deviceId", deviceId)
                    pu
                }
            }
        )
    }
}