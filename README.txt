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

DOG OF THE DAY, QUICK START, SOCIAL PICTURES
--------------------------------------------
Dog of the day: one picture a day, the same for everyone, picked by date from
Wikimedia Commons' "Quality images of dogs". The day changes at midnight UTC.
Quick start: the next few pictures are written down and shown at once on the
next visit.
Social pictures: posts people liked on Bluesky, Mastodon, Pixelfed, Lemmy and
Misskey, with their like counts. Open Information > "Check the sources" to see
which networks answer in your browser.

POSTS FROM INSTAGRAM, FACEBOOK, THREADS, X, TIKTOK, YOUTUBE
-----------------------------------------------------------
These networks do not let an app look for dog posts, so posts come in by link.
- In the app: "Add a post" and paste the link of a single public post.
- On Android, with the app installed: use the Share menu of Instagram, TikTok
  and so on, and choose Doggregator.
- To show posts to EVERYONE who uses your copy: put their links into posts.txt
  in this folder, one link per line, and upload the folder again. In the app,
  "Add a post" > "Copy the list" gives you the lines. A changed posts.txt
  reaches a phone on the second opening after the upload.
Each post is shown in the network's own frame, and only after the viewer allows
that network, because showing it connects their device to that network.
