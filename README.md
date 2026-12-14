# Pause

A breathing pause that opens instead of Instagram. You take one slow breath, say why you came, then close it, do something else, or allow a few timed minutes. When the minutes are up, the Clock timer rings, and the next time you open Instagram, Pause comes back.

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

## Modes

Pause switches to **Work mode** during your work hours, which you set on the page. In Work mode it leads with a real break, such as your watch list or a short walk, instead of Instagram, and it suggests 3 minutes if you still open the app. Tap the mode at the top of the page to switch by hand.

A Focus shortcut can also open the page with `#work` or `#free` at the end of the link to set the mode for that visit.

## Watch list

Pause shows videos from your own YouTube playlists, so a break can be one video you chose rather than the feed.

1. In YouTube, create a playlist and set it to **Unlisted** or **Public**. Watch Later is private, so it can't be used.
2. Add its ID (the part after `list=` in the playlist link) to `watchlist.config.json`:

   ```json
   { "playlists": [{ "id": "PLxxxxxxxx", "label": "Breaks" }] }
   ```

3. Save videos to that playlist from the YouTube app. Every hour, a GitHub Action reads the playlist's public feed and republishes the page with the list. The feed includes the playlist's first 15 videos.

The list is published with the page, so anyone with the link can see the video titles.

## Limits

- Pause records what you choose on the page: walk-aways, opens, allowed minutes, reasons and the lines you write. Your actual time in Instagram is in Screen Time.
- There is no "timer ended" trigger, and a shortcut left waiting in the background stops the Instagram automation from firing, so Allow Instagram ends as soon as Instagram opens. When time is up, the Clock timer rings; close Instagram, and Pause appears the next time you open it.
- Clearing Safari's website data erases your history. Use "Copy backup" on the page now and then.
