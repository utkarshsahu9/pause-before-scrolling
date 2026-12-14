# Pause

A breathing pause that opens instead of Instagram. You take one slow breath, say why you came, then close it, do something else, or allow a few timed minutes. When the minutes are up, Pause comes back with a "Time's up" screen.

Live page: https://utkarshsahu9.github.io/pause-before-scrolling/

Your history stays in Safari on your phone. Nothing is sent anywhere.

## Set up on iPhone

Pause needs two shortcuts in the Shortcuts app (iOS 27).

### 1. Allow Instagram

Pause's "Open Instagram" button runs this shortcut, passing in the number of minutes. Keep the name exactly `Allow Instagram`.

1. **Get Numbers from** Shortcut Input.
2. **If** Numbers *has any value* → **Get Numbers from** Numbers. **Otherwise** → **Ask for Number** ("How many minutes?"). **End If**.
3. **Adjust Date**: Add *If Result* minutes to Current Date.
4. **Format Date**: Adjusted Date, Custom format `yyyyMMddHHmmss`.
5. **Save File**: Formatted Date to the Shortcuts folder, subpath `pause-until.txt`, Ask Where to Save off, Overwrite on.
6. **Start Timer** for *If Result* minutes.
7. **Open App**: Instagram.
8. **Calculate** *If Result* × 60 → **Wait** *Calculation Result* seconds → **Open URLs** `https://utkarshsahu9.github.io/pause-before-scrolling/#timeup`.

### 2. Pause Gate

This shortcut runs every time Instagram opens.

1. Trigger, at the top: **When Instagram is Opened**, Automation on, Notify off. Add it from the Automation category in the action library.
2. **Get File** from the Shortcuts folder at path `pause-until.txt`, Error If Not Found off.
3. **Text**: `0` followed by File.
4. **Get Numbers from** Text.
5. **Format Date**: Current Date, Custom format `yyyyMMddHHmmss`.
6. **Calculate**: Numbers − Formatted Date.
7. **If** Calculation Result *is greater than* 0 → nothing. **Otherwise** → **Open URLs** with the Pause link. **End If**.

During the allowed time Instagram opens as normal. Outside it, Pause opens.

### 3. Make the habit harder

- Add Pause to your Home Screen from Safari (Share → Add to Home Screen) with **Open as Web App** off, so it shares its history with the automation.
- Move Instagram off your Home Screen into the App Library.
- Set Settings → Screen Time → App Limits → Instagram to your daily budget. This is the hard stop.
- Turn off Instagram notifications.

## Limits

- Pause records what you choose on the page: walk-aways, opens, allowed minutes, reasons and the lines you write. Your actual time in Instagram is in Screen Time.
- The time's-up step relies on the shortcut waiting in the background. iOS may stop a long wait, so the Clock timer still rings as a backup.
- Clearing Safari's website data erases your history. Use "Copy backup" on the page now and then.
