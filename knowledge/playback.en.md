## hdr | Dolby Vision, HDR10, HDR10+
? Does Cinevia play Dolby Vision, HDR10 and HDR10+? | HLG | HDR support | colours look dull | washed out picture, pale colours in HDR films | washed out on a projector or TV without HDR, does Cinevia tone map? | tone mapping | SDR screen
@ AppFacade.swift:88-107, DolbyVision.swift, MediaLibrary.swift:171-178, Setup.swift:44-78
- **HDR10 and HLG:** yes.
- **Dolby Vision:** yes, profile 5 and 8 directly. Profile 7 from 4K discs is played as 8.1 from an MKV (without the enhancement layer); from a disc image we count on HDR10.
- **HDR10+:** plays as HDR10; the extra dynamic data is not used.

Requirement: a TV with this capability. On the Apple TV: Settings, Video and Audio, **Match Content**, "Match Dynamic Range" on. If HDR looks dull, choose a format with HDR under Video and Audio, Format, for example "4K HDR". On a screen without HDR, the system converts the picture.

**Washed out or pale, app or TV?** Play an HDR title of the demo or, on the Apple TV, another HDR film. If that is pale too, it is the setting of Apple TV or TV: Match Dynamic Range on, on the TV the HDMI input set to its extended or "enhanced" format, picture mode Cinema or Filmmaker. If only one film is pale, please report it ([[report-bug]]).

**Screen or projector without HDR:** the app does no tone mapping of its own and has no setting for it; Apple's system converts. Set the Apple TV to a format **without** HDR (Video and Audio, Format, for example "4K SDR") and leave "Match Dynamic Range" off if the projector reports HDR but shows it badly.

## sound-formats | Dolby Atmos, DTS, TrueHD
? Does Dolby Atmos or DTS-HD reach my receiver? | DTS on Apple TV | TrueHD | surround sound | passthrough | bitstream | 5.1 from the Mac over HDMI
@ AudioFormat.swift, AudioTrackChoice.swift:25-33, AppFacade.swift:98, docs/converter.md
- **Dolby Digital and Dolby Digital Plus:** yes, in full, as surround sound to the receiver or soundbar.
- **Dolby Atmos within Dolby Digital Plus:** the track plays; whether the Apple TV passes it on as Atmos we have not finally confirmed.
- **DTS and DTS-HD:** the app plays the DTS core as surround sound; the lossless part of DTS-HD is not used. It sounds audibly worse than the original, and the app marks it "Limited audio"; for good sound let the converter make a Dolby track. The receiver does not show "DTS", because the app decodes it itself.
- **TrueHD (also with Atmos):** only the Dolby Digital core that Blu-rays carry along. If it is missing, for example in an MKV, the track is silent without the converter.
- **PCM:** stereo yes, multichannel no.

There is no passthrough of DTS-HD or TrueHD; the Apple TV does not offer it to apps. The way out for best sound: the converter makes an additional Dolby Digital Plus track from DTS and TrueHD tracks once ([[converter]]); the original stays. **Atmos from TrueHD does not survive this:** the new track has at most 5.1 channels. So TrueHD Atmos from a disc does not reach your speakers as Atmos.

**Mac over HDMI:** the app passes all channels to macOS; whether 5.1 arrives depends on the format in "Audio MIDI Setup" and on the receiver or soundbar. We have not tested it.

## no-sound | No sound
? There is no sound. | Why do I hear nothing with DTS on the Apple TV? | silent film | sound missing
@ MediaLibrary.swift:203-210, PlayerPanels.swift:550,618
1. **Volume, other apps?** Does another film have sound? If none has: check TV, receiver and the Apple TV's audio output.
2. **Try another track:** in the player the button "Audio, Subtitles and Chapters". If another track has sound, it is the format.
3. **TrueHD or DTS-HD without a core:** the device cannot play these tracks. Install the converter ([[converter]]) and switch on "Companion audio automatically" in the browser under "Settings"; the server then makes a Dolby track once. **Multichannel PCM:** there is no way yet, choose another track.
4. **DTS** plays, but only as "Limited audio"; silent? Update app and server ([[app-update]], [[update-server]]). From app {{remoteApp}}: in the player **Repair Sound**, **Create Dolby Audio Now**; this needs the converter and the permission to maintain.
5. **Crackling or dropouts:** Settings, General, switch on "Diagnostics", then "Decode Dolby Digital in the app".

Still nothing? Tell me film format, audio track and device; I prepare a report ([[report-bug]]).

## voices-missing | Music and effects, but no voices
? I hear music and effects but no dialogue | voices too quiet | 5.1 on a 2.1 soundbar or stereo TV | dialogue missing, centre speaker
@ AudioFormat.swift:131-140; general advice on multichannel sound
In 5.1 sound the voices are in the **centre channel**. If only they are missing, a device usually expects a centre speaker that is not there. Cinevia passes on all channels and has no setting for the centre or for louder dialogue; the system mixes them down.

1. **Apple TV:** Settings, Video and Audio, Audio Format, "Change Format" on, choose **Stereo**. If the voices are back, it was this.
2. **TV and soundbar:** sound output to PCM or Stereo instead of Bitstream or 5.1; check the setting for the number of speakers and the centre.
3. **Another audio track** in the player ([[tracks]]); a track with music only or a commentary exists on some discs.
4. **Compare:** the same film on the iPhone with headphones. Voices there: it is the setting of TV or soundbar. Missing there too: probably the file; please report it ([[report-bug]]).

If voices are only quiet: Apple TV, Video and Audio, "Reduce Loud Sounds", or the speech mode of the soundbar.

## quality | Is the picture converted or made worse?
? Is the picture converted or made worse? | quality loss | compression | transcoding | original quality
@ README.md, docs/server.md
**No.** The server delivers the film file bit for bit as it is on your disk, and the app decodes the original. There is no quality level and no conversion while you watch.

Exceptions you decide on yourself: a **DVD** for Apple TV, iPhone and iPad is converted once to H.264; the original stays. An additional **Dolby track** for DTS or TrueHD is made once. **Motion smoothing** calculates intermediate pictures on the device, if active. In the browser, Safari gets the film repackaged but not re-encoded.

## dvd-on-big-tv | DVDs on a large TV
? My DVDs look bad on a big TV, can Cinevia improve them? | upscaling | blurry DVD | enhance picture
@ docs/converter.md; no upscaling in the source
A DVD has only 720 x 576 points (PAL), a 4K TV shows about twenty times as many. **Cinevia does not improve the picture and adds nothing;** Apple TV and TV enlarge it. What helps:

- Switch on "Match Content" on the Apple TV and a picture mode such as Cinema on the TV; high sharpness and motion smoothing usually make DVDs worse.
- Sit a little further away.
- For favourites buy the Blu-ray: five times as many points, often a new scan.

## combing | Fine combs on edges when something moves
? The picture has fine combs at the edges in pans, on old series DVDs | interlacing, deinterlace | jagged lines on DVDs | blocky dark scenes
@ Deinterlacer.swift:7-20, Telecine.swift:3-14, docs/converter.md:494-504
These are **half pictures (interlacing)**, common with television material on DVDs.

- **DVD image converted for Apple TV, iPhone, iPad:** the converter recognises half pictures and removes them. If you still see combs, please report the title ([[report-bug]]).
- **Directly on the Mac:** European (PAL) DVDs are smoothed; American (NTSC) video at 30 pictures is shown as it is. Remedy: let the server convert this DVD.
- **Own files (H.264 with half pictures):** Cinevia does not treat them itself. Convert them with HandBrake and the filter "Decomb" or "Yadif".

**Blocks in dark or grainy scenes** are usually in the file: a strongly compressed copy. Compare the same place in VLC; if it is the same there, read the disc again without compressing.

## picture-shape | Faces too wide, picture stretched
? Faces look stretched in my old DVDs | wrong aspect ratio 4:3 or 16:9 | picture too wide or squashed | anamorphic DVD
@ ProgramStreamDemuxer.swift:172-178, VideoConversion.swift:40,66,323
Cinevia takes the shape of the picture (4:3 or 16:9) from the DVD, when playing directly on the Mac as well as in the converted copy. If faces are too wide, usually one of these is the cause:

1. **The TV stretches 4:3 to 16:9.** Set its picture format to "Original", "Just Scan" or "Auto", not "Wide" or "Zoom". Old films in 4:3 belong with black bars left and right.
2. **Only this film?** Play it on another device or in VLC. Wrong there too: the disc or file carries the wrong shape; in MKV files it can be corrected without loss in MKVToolNix ("display width/height" or aspect ratio).
3. **Right in VLC, wrong in Cinevia?** That would be a fault of ours. Please report title, DVD or MKV, and device ([[report-bug]]).

## performance-check | Checking the speed of disk, server, network and device
? Is my network fast enough for 4K? | performance check | measure the speed | speed test | find the bottleneck | why does it buffer, where is the weak point | export the results
@ PerformanceRules.swift, PerformancePage.swift, protocol/openapi.yaml /performance
**From server {{timesServer}} and app {{timesApp}}:** in the app Settings, **Performance**, **Check Performance …**, **Start Check**. It takes about a minute, works only at home and only while no film is playing.

It measures disks, server, network and this device, one after the other and together with a film from your library. You see whether DVD, Blu-ray and 4K play smoothly, which part slows things down, and what helps. Do it on the device that stutters, at the place where it stands.

**Playback log:** every playback leaves a short note on your server: stalls with their cause and the seconds before. That shows what a single measurement misses. On by default, kept for 30 days, only on your own server; the switch is on the same page.

**Export:** PDF, picture, Excel, web page, text, JSON, CSV or everything as ZIP. On Apple TV a QR code appears; the phone fetches the files in the same network while the page is open. For a forum or our support switch on **Leave Out Names**.

An assistant connected with your server reads the results (`read_performance`), but cannot start a check.

## stutter | A film stutters
? Why does a film stutter? | judder | not smooth | buffering | film stops to load
@ Setup.swift:44-61, PlaybackView.swift:1181, docs/server.md
**First, from server {{timesServer}} and app {{timesApp}}:** let the app find the cause, Settings, **Performance** ([[performance-check]]).

**Slight, regular judder in camera pans:** the TV runs at 60 Hz and the film has 24 pictures. Apple TV: Settings, Video and Audio, **Match Content**, switch on "Match Frame Rate" and "Match Dynamic Range". In the app: Settings, Playback, "Match Frame Rate". The player explains it under "Why 60 Hz?".

**Stops to load:** the network is too slow. Server and Apple TV by cable; for testing play a Blu-ray instead of 4K ([[wifi-or-cable]]). Does it stop only at one spot? Then the file may be damaged there; the server finds such places itself.

**Only one film, throughout:** note format and pictures per second (film page) and report it ([[report-bug]]).

**Every few seconds, also with a cable, or everything stutters:** restart the Apple TV; check the server with `sudo cinevia-server diagnose`; is a converter or a backup running on it?

24 pictures per second always look a little less smooth than TV; that is part of the film.

## audio-sync | Picture and sound are not in step
? Picture and sound are not in sync, what do I do? | lip sync | audio delay | offset
@ OffsetSlider.swift:13-59, CHANGELOG 2.1.0
1. **Server up to date?** Before 2.1 sound could drift on 4K disc images in some playback paths. Update: [[update-server]].
2. **All films, also in other apps:** it is the TV or soundbar. Apple TV: Settings, Video and Audio, "Wireless Audio Sync"; switch the TV to game or film mode.
3. **Only this film:** in the player open the track list, **Offset**: move the sound in steps of 10 or 100 ms, up to 5 seconds. It is stored on the server for this version of the film and applies on all devices with the same profile; "Reset offset" undoes it. Subtitles have an offset of their own.
4. **Offset grows during the film:** that is no fixed offset but a fault; please report it with film format and time ([[report-bug]]).

## not-playable | "Not playable on this device"
? Why is the film not playable? | unsupported format | convert | greyed out film
@ MediaLibrary.swift:148-199, Availability.swift:16-23
The film page names the reason:

- **DVD on Apple TV, iPhone, iPad:** choose "Convert"; the server turns the image into H.264 once ([[converter]]). A Mac plays it at once.
- **"The server cannot convert this format":** for example AV1, MPEG-2 in an MKV or interlaced VC-1. Read the disc again as an image, or convert the file yourself, for example with HandBrake.
- **VC-1** (early Blu-rays, HD DVD): update the app to {{remoteApp}} or newer.
- **"This disc image is encrypted":** the copy still contains the copy protection. Read the disc again decrypted; another version of the film plays by itself.
- **"Image missing", "Source not reachable":** the disk is not connected ([[all-films-gone]]).
- **"Being copied":** wait until the file is complete.

Settings, "Not playable …" lists films whose file is missing, unreachable or still being copied; films in an unsuitable format are not in it.

## playback-failed | "Playback failed"
? The film does not start, it says playback failed | playback error for one film only | film opens and stops at once | The connection to the server was lost
@ PlaybackView.swift:808-831, PlaybackEngine.swift:1276-1293
The app shows this sentence when it knows no better one. **The technical reason is directly below it, in small print;** note it down or take a photo.

1. **"Try Again".** If it works now, network or disk was too slow for a moment.
2. **Another film?** If none plays, it is the connection: [[app-server-unreachable]].
3. **Only this one:** open the film page; it names formats that cannot play and offers "Convert" ([[not-playable]]). DVDs on Apple TV, iPhone and iPad must be converted once.
4. **Test the file** in VLC on a computer. If it stops there too, it is damaged: read the disc again.
5. Small print "needs converter" or "No playable track": picture format the device cannot decode; see [[formats]].

Otherwise send us the small print, format of the file and device ([[report-bug]]).

## tracks | Changing audio track and subtitles
? How do I change the audio track and subtitles? | switch language | subtitle size | playback speed
@ PlaybackView.swift:642,997-1070
During the film press OK (iPhone, iPad: tap; Mac: move the mouse), then the list symbol **Audio, Subtitles and Chapters**. There you choose the audio track, subtitles (choose the active one again to switch off), angle, speed, sleep timer, offset and the look of the subtitles. The film continues at the same spot.

The choice applies to this playback. What is chosen at every start you set under Settings, Playback, "Audio Language" and "Subtitles". By voice through an assistant on your server (server {{awayServer}} or newer): "Switch to the English sound with German subtitles".

## readability | Larger text, subtitle position, colours, VoiceOver
? Can I make the subtitles larger or move them? | subtitles in the black bar on a 21:9 screen | titles too small to read | colour blind, VoiceOver, accessibility
@ SubtitleStyle.swift:95-200, docs/accessibility.md, TouchSeeking.swift:4-13
- **Subtitles:** Settings, "Subtitle appearance": size 75 to 200 %, colour, background, position **Bottom** or **Top**; picture subtitles from discs up to 150 %. Only for the current film: in the track list. A free position, for example only inside a 21:9 picture, does not exist.
- **Posters and titles:** on iPhone and iPad they follow the system's text size (Settings, Display & Brightness, Text Size). On Apple TV and Mac the size is fixed; there the system's Zoom helps (Settings, Accessibility).
- **VoiceOver** is supported. **Colour vision:** whether every sign can be recognised without colour we have not checked systematically; the system's colour filters work. Tell us where it fails ([[suggest-idea]]).
- **Accidental skipping by touching the Siri Remote:** Cinevia has no switch for it. In the Apple TV's settings, Remotes and Devices, set the clickpad to "Click Only".

## subtitles-missing | Subtitles are not shown
? Subtitles are not shown. | no subtitles | only foreign parts translated | forced subtitles | Are picture subtitles from Blu-ray (PGS) shown, or do I need OCR? | PGS VobSub
@ SubtitleStore.swift:12-14, PlaybackEngine.swift:1232, PictureInPicture.swift
1. Choose one in the track list ([[tracks]]). None there? Then the file contains none; put one next to the film ([[own-subtitles]]).
2. **Only single lines appear:** those are forced subtitles for foreign-language parts. Choose the full track.
3. **ASS inside an MKV** is not read. As a separate `.ass` or `.srt` file next to the film it is.
4. **Picture in Picture** shows no subtitles.
5. **Separate file not found:** name exactly like the film, plus language, for example `Film (2001).en.srt`; then "Scan now".

**Picture subtitles from discs** (PGS on Blu-ray, VobSub on DVD) are drawn by the app directly; **no OCR is needed**. The converter can additionally make a text track from them, for browsers and other players; it is marked as recognised and may contain reading errors.

## chapters | Jumping to a chapter
? How do I jump to a chapter? | chapter list | skip forward | next chapter
@ PlaybackView.swift:753-755
In the player choose **Chapters**: they appear with name and picture, OK jumps there. From app {{remoteApp}}, **Scenes** shows pictures across the whole film ([[find-scene]]). If a file has no chapters, only "Scenes" is available. With an assistant on your server: "Jump to 1 hour 10".

## disc-menus | Disc menus
? Do the disc menus work? | Blu-ray menu | DVD menu | extras
@ ServerMessages.xcstrings:883
No. The app starts the main film directly; audio, subtitles and chapters are chosen in the player. Interactive menus and games of the disc do not exist. Extras on an image are generally not offered as titles; if they matter to you, store them as MKV files of their own.

## black-bars | Black bars
? Why does the picture have black bars? | aspect ratio | zoom | fill screen | picture cut off
@ no zoom function in the code; SettingsView.swift:170-187
That is right: most cinema films are wider (2.39:1) than a TV (16:9). The app shows the whole picture and cuts nothing off; there is no zoom button. Your TV may offer one.

**Bars on all four sides,** or edges missing: the TV scales. Set it to "Just Scan", "Full Pixel" or "16:9 1:1". To check: in the app Settings, General, switch on "Diagnostics", then "Check picture edges": during playback you can move, shrink or enlarge the picture there and save that for this device.

**Bars that are part of the film itself,** for example on older DVDs: enlarging in "Check picture edges" removes them; enlarging a wide film to full height, on the other hand, cuts off the left and right.

## frame-rate | Setting the refresh rate
? How do I set the refresh rate correctly? | 24 Hz | Match Content | 60 Hz | match frame rate
@ SettingsView.swift:129-135, Setup.swift:44-61
**Apple TV, once:** Settings, Video and Audio, **Match Content**: switch on "Match Dynamic Range" and "Match Frame Rate". Then the TV switches to 24 or 50 Hz for the film; a short black picture at the start is normal.

**In the app:** Settings, Playback, "Match Frame Rate" (on). **Mac:** in addition "Switch Display in Full Screen". iPhone and iPad choose by themselves.

## offline | Downloading for offline viewing
? Can I download on the iPhone and watch offline? | offline | airplane
@ no download function in the app code
No, there is no download in the app yet. Way around it: copy the film as a file (MKV or MP4) to the iPhone or iPad with Finder or the Files app and open it in Cinevia with "Address & Files", "Choose File …"; this works without a server and without a network. Mind the space: a Blu-ray has 25 to 50 GB.

With a connection you can watch away from home ([[away]]). Wish it? `send_feedback`.

## airplay | AirPlay and Picture in Picture
? Can I stream by AirPlay? | AirPlay | Picture in Picture | mirror to TV
@ no AirPlay control in the app code; PictureInPicture.swift:9-18
**AirPlay:** the app has no AirPlay button. Better is the app on the Apple TV: the same purchase, full quality, and the iPhone serves as a remote ([[iphone-remote]]). Screen mirroring of iOS we have not tested.

**Picture in Picture:** on iPhone, iPad and Mac, button in the player or by going to the Home Screen; without subtitles. Not on the Apple TV.

## converter | What the converter does
? What does the converter do and do I need it? | convert DVD | companion audio | Dolby track | ffmpeg | does the converter upscale DVDs to 1080p? | watch films while a DVD is being converted
@ docs/converter.md, docs/operations.md:914-992
> {{operationsGuide}}
An additional program beside the server that does work **once, beforehand**; it never touches the original:

- DVD images to H.264 for Apple TV, iPhone, iPad;
- Dolby Digital Plus from DTS and TrueHD tracks;
- text from image subtitles, small preview pictures.

**You need it if** you have DVD images and watch on the Apple TV, or films whose sound is only DTS, DTS-HD or TrueHD. For the sound also switch on "Companion audio automatically" in the browser under "Settings"; it is off at first. With Blu-rays and 4K with Dolby Digital you do not.

**Installing** on the server: `sudo apt update && sudo apt install -y ffmpeg curl`, then from the unpacked archive `sudo ./install-server.sh --converter --without-server`. On a Pi 5, a DVD runs at about 2.4 times normal speed, so a two-hour film takes about 50 minutes. You choose a night window under "Settings". On another machine: [[converter-elsewhere]].

**No upscaling:** a DVD keeps its 720 x 576 points. **Watching meanwhile** is possible; the converter runs with low priority.

## smoothing | Motion smoothing
? What is motion smoothing and how do I switch it on? | soap opera effect | 48 fps | frame interpolation
@ AutoSmoothing.swift, SettingsView.swift:253-296, docs/converter.md:41-100
It calculates additional pictures between the 24 of a film, so pans look calmer. Some like it, others find it looks like TV.

**In the app** it decides by itself after a test of the device whether it runs; never with Dolby Vision, VC-1 or from 48 pictures per second. To choose yourself, also to switch it off: Settings, General, switch on "Diagnostics", then **Motion Smoothing**.

**Beforehand on a Mac** (macOS 15.4 or newer) the converter can calculate a smoothed copy: on an M5 Max about an hour for a two-hour film in 1080p, three in 4K. Dolby Vision is lost in this copy; the original stays.

## start-remote | Starting and controlling a film by assistant
? Start a film in the living room. | Pause the film and skip ten minutes ahead. | voice control | play on Apple TV
@ protocol/mcp.md:80-82, CHANGELOG 2.2.0
This public help cannot do that: it has no access to your home. Your assistant can when it is connected to **your** server ([[connect-assistant]]), from server {{awayServer}}, with the permissions `read` and `control`. The Cinevia app must be open on the Apple TV.

Then just say: "Start Dune in the living room", "Pause", "Ten minutes ahead", "Switch to English". The assistant reports only what the app has confirmed.

Without an assistant: iPhone as a remote ([[iphone-remote]]).

## keyboard | Keys on the Mac
? Are there keyboard shortcuts in the Mac app? | space bar for pause, arrow keys for skipping | keyboard control
@ Keyboard.swift:250-350
During playback: **Space** pause and play, **left/right arrow** skip back and forward, with **Shift** 60 seconds, with **Cmd** previous and next chapter. **Up/down arrow** louder and quieter, **S** next subtitles, **A** next audio track, **Cmd T** list of audio, subtitles and chapters, **Cmd K** chapter bar, **F** full screen, **I** diagnostics, **Esc** ends playback. Cmd and comma opens the settings.

## playback-stops | The film stops in the middle
? The film breaks off in the middle. | connection lost | playback aborts
@ Connection.swift:7-13,346-372
The app reconnects by itself for up to 60 seconds and continues at the same spot. After that it says "The connection to the server was lost."; "Try Again" continues where you were.

1. **Always at the same place?** The file is probably damaged there. The server marks such films; in the app Settings, "Read again …" lists them (from app {{remoteApp}}). Read the disc again or check the disk.
2. **At different places?** Network: use a cable, restart the router. Pi: the power supply must be the right one; `vcgencmd get_throttled` should show `0x0`.
3. **Disk drops out?** `dmesg | tail -50` after the break; USB disks need enough power.
4. `journalctl -u cinevia-server --since "1 hour ago"` shows what the server noticed.
5. Away from home: the connection or your upload was too slow, or the access was ended.

## start-language | Which language and subtitles a film starts with
? How do I change the default audio language? | subtitles always come on automatically, switch off permanently | forced subtitles automatically | starts in German
@ SettingsView.swift:147-159, App.swift:501-544, AudioTrackChoice.swift
In the app: Settings, **Playback**. It applies to every film on this device.

- **Audio Language:** at first "Same as System", that is the language of the device. Choose a fixed one, for example English. If a film does not have it, the track marked as default plays. Commentary and audio description are passed over if they are named as such.
- **Subtitles:** "Off (forced only)", which is the default; "In the system language when the audio differs"; or a fixed language.
- **For a series,** from app {{kidsApp}}: if you choose another audio or subtitle language during an episode, the next episodes start with it, on this device and for this profile.

**Forced subtitles** (translations of foreign lines, for example of aliens) appear by themselves if the film contains them as a track marked as forced; this also holds with "Off", and there is no setting to suppress them. If they do not appear, the track is probably not marked: choose it by hand ([[tracks]]).

Subtitles still come on although "Off" is set? Then they are forced ones, or burnt into the picture.

## autoplay | Next episode by itself
? Can I switch off autoplay of the next episode? | stop after one episode | binge | are you still watching
@ NextEpisode.swift:5-13, SettingsView.swift:123
At the end of an episode a card counts down ten seconds, then the next one starts: "Play Now" or "Cancel". It does not happen after the last episode of a season, nor with films.

**Switch it off:** in the app Settings, Playback, **Autoplay Next Episode**; it applies to this device. There is no "Are you still watching?"; for the evening there is a sleep timer in the player ([[tracks]]).

## slow-seek | Skipping is slow
? Skipping forward takes ages, what can I do? | seeking slow | jump delay | rewind
@ app CHANGELOG 1.0.1, app docs/offen.md:4755
1. **Update the app:** {{remoteApp}} fetches the likely targets in advance and jumps much faster ([[app-update]]).
2. **Only one film, an MKV?** Its index is probably missing. Write it anew without loss: `mkvmerge -o new.mkv old.mkv` (package `mkvtoolnix`). Files from MakeMKV have an index and do not need this.
3. **All films, above all 4K:** network. Connect server and Apple TV by cable ([[wifi-or-cable]]).
4. **Only the first start after a pause is slow:** the disk was asleep and has to spin up ([[disk-sleep]]).

Still slow? Please report film format, device and app version ([[report-bug]]).

## black-picture | Black picture, but sound
? The picture stays black but there is sound | black screen | no picture
@ docs/device-test.md:758; no known cause documented
**Black for one or two seconds at the start:** normal, the TV switches to the film's frame rate and HDR.

**It stays black:** we know no general cause, so narrow it down:
1. Stop, start again; restart the Apple TV. Update the app ([[app-update]]).
2. Does another film of the same kind (4K, HDR, Blu-ray) show a picture? If all HDR or 4K films stay black: try another HDMI cable and TV input, and on the Apple TV for testing Settings, Video and Audio, "Match Dynamic Range" off or format "4K SDR".
3. Does the same film play on iPhone or Mac? Then it is the path to the TV; if not, the file.
4. Only this film: note the format on the film page (VC-1, HEVC, Dolby Vision, profile) and report it ([[report-bug]]).
