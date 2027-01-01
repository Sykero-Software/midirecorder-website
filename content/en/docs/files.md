# Files

Every take is a `.mid` file that you can use in other music software.

## Where recordings are

- (Android) In the folder you chose, shown in **Settings** under **Output Directory**. You can change it there. The list shows the MIDI files directly in that folder, not in its subfolders.
- (iOS) In the app's own folder, which you can see in the Files app. The folder is named **MidiRecorder**.

If you add files to the folder with another app, they appear in the list after you restart MIDI Recorder.

New files are named with the date and time, followed by `Recording`. Each file holds a track per instrument, named after the instrument. This is the multi-track MIDI format (Format 1). Software that reads only single-track files may not open it.

## The list

Each row shows the name, date, size, length and number of notes. If you do not see the list, switch on **Recordings** in [Panels](getting_started.md#arrange-the-main-screen). The newest is at the top. New recordings from the current session are highlighted.

## Favorites

Tap the star on a row to mark it as a favorite. Tap it again to remove the mark. The app saves the list of favorites in a file named `.favorites.json` next to your recordings.

## Rename

Open the three-dot menu on a row and tap **Rename**. The date and time at the start of the file name are kept, and you edit the rest. If the name has no date, for example in an imported file, the app adds one. Renaming a file that is playing stops it.

## Share and save a copy

Open the row's menu and tap **Share** to send the file to another app. (Android) **Save a copy** writes a copy to a place you choose. (iOS) Use the share sheet to save the file to another place.

<div class="shots" markdown>
[![The menu of one recording](images/file-menu.webp){ .crop style="aspect-ratio: 300 / 299; object-position: 0 80%" }](images/file-menu.webp)
</div>

## Import

Open the three-dot menu at the top right, tap **Import MIDI files…** and pick one or more files. You can also send a MIDI file to MIDI Recorder from another app, using **Open with** or **Share** (Android) or by choosing to open it in MIDI Recorder from the share sheet (iOS). In that case the app asks before it copies the file. The original is not changed.

The imported file appears in the list but does not start playing. If you already have the same file with the same name, it is not copied again. If the name is the same but the content is different, the app adds a number to the new name. Files over 16 MB are refused.

## Select several

Press and hold a row, or choose **Select** from its menu. Tap more rows to add them, or tap the select all icon at the top. Then share or delete them together with the icons next to it. Tap the cross to leave the selection.

<div class="shots" markdown>
![Two recordings selected](images/file-selection.webp)
</div>

## Delete

Choose **Delete** from a row's menu and confirm. Deleting cannot be undone. You cannot delete a file that is playing, paused or still being recorded.
