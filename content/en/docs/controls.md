# Controls

You can make a pedal or a key on your instrument do things in the app, such as start recording without touching the phone.

## Add a binding

A binding connects one control to one action.

1. Open **Settings** and tap **Controls**.
2. Tap **Add binding**.
3. Tap **Press a control now…** and then press the pedal or key. The app listens for about 20 seconds.
4. Choose a **Gesture** and an **Action**.
5. Tap **Save**. If the same control and gesture are already in use, the button says **Replace**, and it replaces the old binding.

If you prefer, turn on **Enter manually** and choose **Control Change** (pedals, buttons and knobs) or **Note** (a key), then give its number.

Use the switch on a binding to turn it off, tap the binding to edit it, or tap the bin icon to delete it.

<div class="shots" markdown>
![Three bindings in the Controls list](images/controls.webp)
![Editing a binding](images/controls-edit.webp)
</div>

## Actions

- **Start/stop recording**, **Start recording**, **Stop recording**. To cancel while the app waits for your first note, use **Stop recording**. **Start/stop recording** does not cancel the wait.
- **Play/pause**, **Stop playback**, **Next file**, **Previous file**. After the last file in the list, **Next file** continues from the first.
- **Metronome on/off**, **Tap tempo**
- **Panic (all notes off)**: silences hanging notes
- **Mark as favorite**: adds or removes the star on the file that is playing or paused. If there is none, it acts on the last take saved since you opened the app. During a take, this is the previous take, not the one you are playing

## Gestures

- **Tap**: press the control.
- **Double tap**: press twice quickly.
- **Hold**: keep it down for about 0.6 seconds.
- **Release**: let it go.

A tap acts at once, unless the same control also has a hold or double tap. A double tap delays a single tap by about 0.35 seconds. For starting and stopping recording, a plain tap is best.

A pedal counts as pressed when it is at least half way down.

## Which instrument

A binding works from any instrument on any MIDI channel. To limit it to one instrument, turn on **Only this device**. This is available when you added the control by pressing it.

## Keeping the message in the recording

A bound pedal or key is normally left out of recordings and chord analysis, so a key used as a button is not heard in the file. The instrument itself still reacts to it as usual. If you bind the sustain pedal, your pedalling is missing from the recordings too. Turn on **Also write to recordings** to keep it.
