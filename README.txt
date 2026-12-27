Doggregator - phone app files
=============================

What is in this folder
  index.html             the whole app (also works on its own, opened in a desktop browser)
  manifest.webmanifest   tells a phone the name, colours and icon of the app
  sw.js                  lets the app start without a connection once installed
  icons/                 the app icon in the sizes phones ask for

To use it as an app on a phone
  1. Put this whole folder on any web host that serves it over https.
     All four items must stay together, with index.html at the top.
  2. Open that web address on the phone.
     iPhone or iPad (Safari): Share button, then "Add to Home Screen".
     Android (Chrome): menu, then "Add to Home screen" or "Install app".
  3. Start Doggregator from its home-screen icon. It opens full screen, without browser bars.

Good to know
  - Likes and votes are stored on the device, per web address. They do not carry over from
    the file you opened on your computer, and they are not shared between devices.
  - This is an installable web app. It is not an App Store or Play Store download.

SHARING
-------
Every picture has a Share button (under the picture and in the Liked dogs list):
WhatsApp, Telegram, Signal, Email, Copy, and on phones "Other apps".
Once this folder is on the web, shared links open that very dog in Doggregator
for the person who receives them. Opened as a file on a computer, the link goes
to the picture's original page instead.
