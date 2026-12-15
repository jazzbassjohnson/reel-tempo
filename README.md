# Reel Tempo

Reel Tempo adds 0.25×, 0.5×, 0.75× and 1× controls to an Instagram Reel that's already playable in your browser. It doesn't download videos, change the original file, or work inside the Instagram app.

## Desktop Chrome

1. Unzip this package. In Chrome, open `chrome://extensions` and turn on Developer mode.
2. Click **Load unpacked** and choose the `extension` folder. This is an unpacked extension, not a Chrome Web Store listing.
3. Open an Instagram Reel and start playback. You can try [this public NASA Reel](https://www.instagram.com/reel/DXFcqzcD_k3/). If Instagram shows a dismissible prompt, use its own close button. If it requires sign-in, sign in normally.
4. Click **Reel Tempo** under Chrome's Extensions menu, or press Alt+Shift+Y if Chrome assigned the shortcut. Pick a speed. Close the panel to restore any speed it changed.

## iPhone Safari: experimental, not device-tested

1. In the Shortcuts app, create a shortcut named **Reel Tempo** and add **Run JavaScript on Webpage**.
2. Replace the sample code with the contents of `iphone-shortcut.js`. Turn on **Show in Share Sheet**, then set it to receive only **Safari webpages**.
3. In Settings, under Shortcuts → Advanced, turn on **Allow Running Scripts**. Read the permission prompt before allowing it. [Apple's setup instructions](https://support.apple.com/guide/shortcuts/use-the-run-javascript-on-webpage-action-apdb71a01d93/ios) cover device and settings details.
4. In Safari (not the Instagram app), start a Reel. Tap **Share → Reel Tempo** and pick a speed on the page. If Safari can't play the Reel, the Shortcut won't make it available.

## Privacy and permissions

The Chrome extension uses `activeTab` and `scripting` only after you click its button or activate its shortcut. It runs only on an exact Instagram hostname over HTTPS. Reel Tempo changes the playback rate of the visible HTML video. It makes no network requests, reads no credentials, and stores nothing. It does not dismiss Instagram dialogs or make blocked content available.

## Verified scope

Tested end to end in desktop Chrome 159 using a public NASA Reel and measured actual playback time at each speed. The in-page controls and the full unpacked extension action were tested. The Apple Shortcuts installation and playback on real iPhone hardware have not been verified.
