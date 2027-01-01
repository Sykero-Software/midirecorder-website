# Playback

The app plays recordings by sending MIDI back to your instrument. The instrument makes the sound. The app has no built-in sounds, so you cannot listen to a recording without a connected instrument that accepts MIDI.

## Play a file

Tap a file in the list. Playback starts at once. The playback controls appear under the record button while a file is playing or paused: pause or continue, stop, speed and autoplay. They disappear when playback ends. You cannot jump to another point in the file. If no instrument can receive MIDI, tapping a file shows it, but the play button is disabled.

A recording also contains the pedal, sound change and other messages you recorded. Playing it can therefore change settings on your instrument, such as the selected sound.

When you pause or stop, the app releases the sustain pedal and stops the notes that are sounding. If notes still hang, use the [panic action](controls.md).

(Android) Playback continues in the background, with pause and stop buttons in the notification.

(iOS) Keep the app open while playing.

## Playback speed

Start a file and tap the speed button (**1.00×**) to choose a speed from 0.50× to 2.00×. Use the slider or a preset. The pitch does not change, only the tempo. **Reset to 1×** restores the original speed, and so does a long press on the speed button. The app remembers the speed.

<div class="shots" markdown>
[![The playback speed sheet, with a slider and presets](images/playback-speed.webp){ .crop style="aspect-ratio: 300 / 278; object-position: 0 100%" }](images/playback-speed.webp)
</div>

## Autoplay

The button with the music list icon is among the playback controls. Each tap changes the mode:

- Grey icon: autoplay is off.
- Arrow down: from newest to oldest, down the list.
- Arrow up: from oldest to newest, up the list.

After a file ends, the next one in the list starts. Autoplay stops at the end of the list.

## Several instruments

With one instrument to play on, all tracks play on it. Tracks that were recorded on the same channel can then affect each other, for example through a pedal or sound change.

With several, each track plays only on the instrument that has the same [MIDI port](connecting.md#midi-ports). The app tells you if some ports are missing. Those tracks are skipped. If no port matches, playback does not start. Assign the ports in the device list and try again.

(iOS) If two instruments have exactly the same name, the app may not be able to tell their outputs apart. It says so. Connect only one of them for playback.

## Files from other apps

Imported files and old recordings without port information play like this:

- (Android) Channel 1 goes to the instrument on port 1, channel 2 to port 2, and so on up to 16. Other channels go to the first available instrument.
- (iOS) The whole file plays on one instrument.

See [Files](files.md#import) to add files.
