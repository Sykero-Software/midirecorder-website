# Recording

A recording is also called a take. The app saves each take as its own MIDI file when it ends.

## Start and stop

Tap the round button with the red dot. The app shows **Waiting for first note…**. The take begins at your first note, so there is no silence at the start. Tap the stop button to end it. If you stop before playing, nothing is saved.

While recording you see the elapsed time and the number of notes. When auto-record is off, there is also an orange button, **Stop and Wait for Next Note**. It saves the take and waits for the next one.

If all instruments disconnect, the take is ended and saved.

## Auto-record

Turn on **Auto-Record on MIDI Activity** in **Settings**, or use the round icon next to the record button. A take then starts whenever you play a note, without pressing anything.

Auto-record also ends takes after silence, as described below.

## Auto-stop on silence

Turn on **Stop recording after silence** and set **Silence timeout (s)**. The default is 30 seconds. The take ends when you have played no notes and held no keys for that long.

With auto-record on, the timeout applies even if this switch is off. To change the time, turn the switch on to see the field.

## Skip short takes

Turn on **Skip saving short recordings** to throw away false starts. Set **Min duration (s)** and **Min events**. The defaults are 30 seconds and 500. **Min events** counts the notes you played. A take that is below either limit is not saved. The duration includes any silence before auto-stop ended the take.

## Event filters

MIDI sends more than notes: pedals, sound changes, pitch bend and so on. Under **MIDI Event Type Filters** you choose which kinds are written to the file. All are on by default.

System Exclusive (SysEx) messages, which are instrument-specific data, are currently not recorded, whatever the switch says. Timing signals such as MIDI clock are not recorded either.

The **MIDI Event Log** panel shows incoming messages. **Hide filtered events in MIDI log** only changes what the log shows.

## Metronome and count-in

Show the metronome from the menu: **Panels**, then **Metronome**. Set the tempo (30 to 300 BPM), tap the tempo with **TAP**, and pick a time signature. The metronome panel is shown only when an instrument is connected.

In **Settings** under **Metronome**:

- **Output**: **MIDI** plays the click on your instrument, on MIDI channel 10. If no instrument is connected, it uses the phone speaker. **Speaker** always uses the phone. **Silent (visual only)** shows the beats without sound.
- **Start recording after 1 bar**: you get one bar of count-in. It works when the metronome panel is visible and you start with the record button.
- (Android) **Start metronome with recording**: the metronome starts and stops with the take.

(iOS) Stop the metronome with its own button after a count-in.

!!! note
    The metronome tempo is not saved in the file. Recordings always use 120 BPM as their file tempo. The timing of your playing is kept, but bar lines in other software do not follow the metronome.

## Recording in the background (Android)

A take that is running continues when you switch to another app or turn the screen off. A notification shows that it is recording and has buttons to **Stop**, **Stop+★** (save as a favorite) and **Stop+Del** (discard). While the app is on screen during a take, the screen stays on.

With auto-record on and an instrument connected, the notification shows **Ready to record**. Play and the take starts.

If the instrument is connected while the app is in the background, Android may limit the app. **Settings** then shows a hint under the auto-record switch. Follow it: turn on [auto-wake](connecting.md#auto-wake-android) for a Bluetooth instrument, or turn off battery optimization for the app. If you see **Background recording may stop**, tap it to open the app.

Phone makers limit background apps in different ways. Try it with your own phone before you rely on it.

## Recording in the background (iOS)

Keep the app open on screen while you record. The app stops the screen from locking during a take.

Recording with a locked screen or with another app in front is not reliable. Do not count on it for anything you want to keep.

## Widget and Pebble (Android)

A home screen widget shows the recording status and lets you **Start** and **Stop** a take. **Next** saves the take and waits for the next one.

If you have a Pebble watch, turn on **Pebble status** in **Settings** and install the MIDI Recorder watchapp. It shows the status and starts and stops recording.
