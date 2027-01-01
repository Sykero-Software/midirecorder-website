# Connecting instruments

MIDI Recorder works with Bluetooth Low Energy (BLE) MIDI and USB MIDI instruments. The app remembers the instruments you have used.

## Open the device list

Tap the app name at the top of the main screen. You can also open **Settings** and tap the **Devices** card. The dot next to each instrument is green when it is connected, yellow when it is found but not connected, and grey when it is not found. The dot flashes when the instrument sends something.

## Bluetooth (Android)

1. Turn the instrument on.
2. In the device list, tap **+** (**Add device**).
3. Choose the **BLE** tab. The app scans while you wait (**Scanning…**).
4. Tap your instrument. It is added to the device list, and the app connects to it.

## USB (Android)

1. Connect the instrument with a cable. Your phone may need a USB adapter.
2. In the device list, tap **+** (**Add device**), choose the **USB** tab and tap **Add USB MIDI slot**.

There is one USB slot. It is not tied to a particular instrument, so it works with whichever USB instrument you plug in. Only one USB instrument can be used at a time.

## Bluetooth and USB (iOS)

USB instruments are added to the list as soon as you plug them in.

For Bluetooth, open the device list and tap the Bluetooth icon at the top right. The system's Bluetooth MIDI list opens. Connect your instrument there.

To remove an instrument, disconnect it first. Then open the three-dot menu on its row and tap **Forget device**. You cannot rename instruments in the iOS version.

<div class="shots" markdown>
![The device list with one connected instrument (Android)](images/device-list.webp)
![Adding the USB slot (Android)](images/add-device-usb.webp)
</div>

## Auto-connect (Android)

The switch on each row of the device list turns the instrument on or off for the app. It is the same setting as **Auto-connect** on the instrument's own screen. When it is on, the app connects to the instrument when it finds it.

Tap a row to change the **Display name**, the **MIDI port** and the switches, or to use **Remove device**.

## Auto-wake (Android)

**Auto-wake** lets Android wake the app when you turn a Bluetooth instrument on. It needs Android 13 or newer. It is not available for USB instruments or on Android 12.

Open the instrument's screen and turn on **Auto-wake**. Android asks you to confirm the pairing with the instrument. The instrument has to be on and not connected to anything else.

iOS has no auto-wake. If a Bluetooth instrument does not come back by itself, connect it again from the Bluetooth list.

## Several instruments

You can connect several instruments and record them at the same time. Each one gets its own track in the recording, and the MIDI channels stay as your instrument sends them. A channel is a number from 1 to 16 that separates parts, for example the manuals of an organ.

## MIDI ports

Each saved instrument has a **MIDI port** number from 1 to 128. The app assigns it automatically. The port is used at playback to choose which instrument plays each track. With only one instrument to play on, every track plays on it. See [track routing](playback.md#several-instruments).

The port is a role in your setup. If you replace an instrument, give the new one the same port and it plays the old one's tracks. If you choose a port that is already in use, the app asks whether to **Swap ports**.

You cannot change ports or remove instruments while recording or playing.

!!! note
    These port numbers belong to the app. They are not the physical connectors of an instrument or USB interface. (Android) If a USB device has several MIDI connectors, the app uses only the first one.

## Bluetooth permissions (Android)

The app needs permission to find and connect to nearby devices. Tap **Bluetooth Permissions** on the main screen. The app does not use your location. Some phones still find Bluetooth instruments only when location is switched on. The app shows **Open location settings** whenever location is off. If your instrument is found without it, or you use only USB, you can ignore the button.

The iOS version asks for Bluetooth access through the usual system prompt.

## If your instrument is not found

- Check that the instrument is on and its Bluetooth MIDI function is enabled. Some instruments turn it off after a while.
- Make sure it is a MIDI connection. Bluetooth audio, used for speakers, is not the same thing.
- Close other apps and disconnect other phones or computers from the instrument. It usually accepts only one connection.
- (Android) Check the Bluetooth permission, that Bluetooth is on, and that location is on.
- Turn the instrument off and on again, then open the device list.
- (USB) Check that the cable carries data, not only power, and that your adapter supports it.
