# Getting started

This page takes you from installing the app to hearing your first recording played back.

## Install

- (Android) Install [MIDI Recorder from Google Play](https://play.google.com/store/apps/details?id=fi.sykero.midirecorder).
- (iOS) Install [MIDI Recorder from the App Store](https://apps.apple.com/us/app/midi-recorder-bluetooth-piano/id6784191099).

## Connect your instrument

Turn the instrument on.

**Android**

1. If an **App Permissions** card is shown, tap **Bluetooth Permissions** and allow access. You need this for Bluetooth instruments. If the card has an **Enable Bluetooth** button, tap it and turn Bluetooth on in the phone's settings.
2. Tap **Open device settings** on the **Device not connected** card.
3. Tap the **+** button (**Add device**).
4. For Bluetooth, choose the **BLE** tab and tap your instrument. For USB, plug in the cable, choose the **USB** tab and tap **Add USB MIDI slot**.
5. Go back to the main screen.

**iOS**

1. Plug in a USB instrument. It appears in the app by itself.
2. For Bluetooth, tap **Open device settings** on the **Device not connected** card. The system's Bluetooth MIDI list opens. Tap your instrument there. If another instrument is already connected, the card is not shown: tap the app name at the top and then the Bluetooth icon.

When the instrument is connected, its name is shown under the app name at the top. See [Connecting instruments](connecting.md) if it does not appear.

## Choose a folder (Android)

The app needs a folder where it saves your recordings.

1. Tap **Storage Permissions** on the **App Permissions** card.
2. Pick a folder, or create one, and allow the app to use it.

You can change it later in **Settings** under **Output Directory**.

On iOS there is nothing to choose. Recordings go to the app's own folder, which you can open in the Files app.

## Make your first recording

1. Tap the round button with the red dot, next to the text **Start recording**.
2. The app shows **Waiting for first note…**. Nothing is recorded yet.
3. Play. Recording starts at your first note.
4. Tap the stop button when you are done.

The recording appears in the file list. Its name is **Recording**, with the date, time, size, length and number of notes below it.

<div class="shots" markdown>
![The main screen with the record button, the staff and the file list](images/main.webp)
![A take in progress, with the time, the number of notes and the chord](images/recording.webp)
</div>

## Play it back

Tap the recording in the list. It starts playing on your instrument. Use the pause and stop buttons that appear under the record button. The app does not make the sound itself, so keep the instrument connected and its volume up.

## Arrange the main screen

The main screen is made of panels. Open the three-dot menu at the top right and tap **Panels** to choose which ones you see: **Chord Analysis**, **Metronome**, **Recordings** (the file list) and **MIDI Event Log** (a list of incoming and outgoing MIDI messages). The **Recording** panel is always shown. To change the order, hold the phone upright and drag a panel by the handle on its left. Tap the cross to return.

<div class="shots" markdown>
![The three-dot menu](images/menu.webp)
![The Panels view, where each panel has a switch and a handle](images/menu-panels.webp)
</div>

## Next steps

- Turn on [auto-record](recording.md#auto-record) so you do not need to press anything.
- [Mark the good ones as favorites](files.md#favorites).
