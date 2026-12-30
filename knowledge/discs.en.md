## dvd | Getting DVDs into Cinevia
? How do I get my DVDs into Cinevia? | rip DVD | copy DVD | libdvdcss | dvdbackup
@ cinevia-sichern docs/dvd.md, docs/software.md
> {{repoDiscs}}/blob/main/docs/dvd.md
You need a Mac or Linux computer with any DVD drive.

1. Install the programs (Mac with Homebrew): `brew install libdvdcss dvdbackup cdrtools ffmpeg`; and `git clone {{repoDiscs}}`.
2. In the folder `cinevia-sichern`, once: enter the target in `~/.config/cinevia-sichern/config`, `LIBRARY="/Volumes/Films"` or `LIBRARY="<user>@<name>.local:/srv/films"` (needs an SSH key, [[ssh-key]]).
3. Read: `tools/rip.sh the-matrix "The Matrix (1999)"` (15 to 30 minutes, image 4-8 GB).
4. Check and copy to the server: `tools/verify.sh the-matrix`, `tools/file.sh the-matrix`.

Alternative with windows instead of commands: MakeMKV reads DVDs free of charge into an MKV; name it `The Matrix (1999).mkv` and copy it into your film folder.

**Playing:** the Mac app plays DVDs directly. For Apple TV, iPhone and iPad the server converts a DVD image once; this needs the converter ([[converter]]). It converts only images (ISO), not DVD video in an MKV, so take the image if you want to watch on the Apple TV.

## blu-ray | Getting Blu-rays into Cinevia
? How do I get Blu-rays into Cinevia? | rip Blu-ray | MakeMKV
@ cinevia-sichern docs/blu-ray.md, docs/software.md
> {{repoDiscs}}/blob/main/docs/blu-ray.md
You need a Mac or Linux computer (with MakeMKV alone also Windows), any Blu-ray drive and MakeMKV (free to try, then a purchased key or the makers' temporary free beta key: [[disc-software]]).

- **As a complete image** (all versions, chapters, extras): `tools/rip.sh the-matrix "The Matrix (1999)"` from {{repoDiscs}}, then `tools/verify.sh the-matrix` and `tools/file.sh the-matrix` (first set the target as in [[dvd]]). 30 to 90 minutes, 25-50 GB.
- **As an MKV** (only the main film, simpler): in MakeMKV open the disc, select the longest title with the tracks you want, "Make MKV", name it `The Matrix (1999).mkv` and copy it into your film folder.

Both keep picture and sound bit for bit. Then the film appears by itself.

## uhd | Getting 4K UHD discs into Cinevia
? How do I get 4K UHDs into Cinevia and which drive do I need? | rip 4K | LibreDrive | UHD drive
@ cinevia-sichern docs/4k-uhd.md, docs/drives.md
> {{repoDiscs}}/blob/main/docs/4k-uhd.md | https://forum.makemkv.com/forum/viewtopic.php?f=16&t=19634
**The drive decides.** An ordinary Blu-ray drive is not enough; it has to read BDXL and work in "LibreDrive" mode:
- Pioneer BDR-S12, BDR-212, BDR-S13 or X12/X13 with firmware from before December 2022 work as they are;
- LG WH16NS40/WH16NS60, BU40N, ASUS BW-16D1HT need another firmware version first.
The MakeMKV forum keeps the list. Check yours: `makemkvcon info disc:0 | grep -i libredrive`.

**Reading:** as with Blu-ray, `tools/rip.sh dune "Dune (2021)"`, up to two hours, 50-100 GB, temporarily twice that. For very new discs MakeMKV may not know the key yet; the guide describes what to do then.

Dolby Vision and HDR stay in the copy. As an MKV, Dolby Vision from discs plays as Dolby Vision; from an image we count on HDR10. Preparing the target folder: as in [[dvd]].

## hd-dvd | Reading HD DVDs
? How do I read HD DVDs? | Xbox 360 HD DVD drive | HD DVD rip
@ cinevia-sichern docs/hd-dvd.md
> {{repoDiscs}}/blob/main/docs/hd-dvd.md
1. **Drive:** an HD DVD drive, usually the external one of the Xbox 360, second hand. It is an ordinary USB drive with its own power supply. Blu-ray drives do not read HD DVDs.
2. **Right side:** combo discs have the HD DVD on one side and an ordinary DVD on the other; the HD side faces the laser. The folder `HVDVD_TS` is the HD version, `VIDEO_TS` only the DVD.
3. **Read** with MakeMKV and `tools/rip.sh miami-vice-hddvd "Miami Vice (2006)"`, about an hour, 15-30 GB. Result: raw image plus MKV.
4. **Name:** the MKV must end in `HD DVD`: `Miami Vice (2006) HD DVD.mkv`. Then it stands next to a DVD or Blu-ray of the same film.

**Playing:** many HD DVDs use VC-1; that needs app {{remoteApp}} or newer. DTS and TrueHD: [[sound-formats]].

## legal | May I copy my discs?
? May I copy my discs? | Is ripping legal? | copy protection law | private copy
@ cinevia-sichern docs/legal.md (as of December 2026)
> {{repoDiscs}}/blob/main/docs/legal.md
A summary, not legal advice:

- **Germany:** a private copy is allowed (§ 53 UrhG), circumventing copy protection is prohibited (§ 95a); not a criminal offence for exclusively private use (§ 108b), civil claims are possible.
- **Austria:** private copy allowed; circumvention: civil claims (§ 90c UrhG) and, at the request of the injured party, a criminal offence (§ 91), with an exemption for copying for one's own use.
- **Switzerland:** private use allowed; the ban on circumvention cannot be enforced for permitted uses (Art. 39a para. 4 URG).
- **USA:** no private-copy exception for films, circumvention prohibited (17 U.S.C. § 1201).
- **United Kingdom:** no private-copy exception; civil claims for circumvention.

Nearly all film discs are protected. Passing on or offering copies is not covered anywhere. Details with the law texts are in the guide. Cinevia itself decrypts nothing and contains no keys; whether you copy your discs is your decision.

Cinevia itself does not decrypt anything. That is done beforehand by the reading programs: MakeMKV for Blu-ray, 4K and (as MKV) DVD, or `libdvdcss` for DVD images ([[dvd]]).

## disc-software | Programs for reading discs, and what they cost
? What software do I need to read discs and what does it cost? | MakeMKV price | beta key | tools
@ cinevia-sichern docs/software.md
> https://www.makemkv.com/buy/ | {{repoDiscs}}/blob/main/docs/software.md
- **MakeMKV:** DVDs free. Blu-ray, 4K UHD and HD DVD free during the trial, then with a purchased key (current price: https://www.makemkv.com/buy/) or the free beta key from the maker's forum, which has to be renewed every one to two months.
- **libdvdcss, dvdbackup, cdrtools or genisoimage, ffmpeg:** free and open source. Mac: `brew install libdvdcss dvdbackup cdrtools ffmpeg`. Debian/Ubuntu: `sudo apt install dvdbackup genisoimage ffmpeg` and `libdvd-pkg` for libdvdcss.
- **cinevia-sichern** ({{repoDiscs}}): our free guide with small tools that call these programs, check and file.

## drive-on-server | Reading discs directly on the Raspberry Pi
? Can I put a disc into a drive on the Pi and it is read automatically? | disc drive on the server | automatic ripping | does Cinevia rip discs by itself
@ cinevia-sichern README, docs/software.md:37-62; no udev rule in the source
**No, not automatically.** The server only plays files; nothing starts when you insert a disc. You read a disc with MakeMKV or our free scripts from {{repoDiscs}}, started by hand, for example `tools/rip.sh <short-name> "Title (Year)"`.

**Can the drive be on the Pi?** Probably: the scripts are written for Linux and macOS, and MakeMKV can be built for 64-bit ARM. We have not tested it on a Raspberry Pi with a real disc. The proven way is a Mac or PC with the drive, and copying the finished file to the server ([[upload]]). Per kind of disc: [[dvd]], [[blu-ray]], [[uhd]], [[hd-dvd]].

## formats | Supported file formats
? Which file formats are supported? | containers | codecs | MKV, MP4, ISO, AVI | Can it play AV1? | BDMV folder, unpacked disc
@ Responses.swift:45-46, AppFacade.swift:96, VideoDecoderSupport.swift
**Files:** MKV, MP4, M4V, MOV, M2TS/TS, VOB and disc images ISO/IMG/UDF of DVD, Blu-ray and 4K UHD. AVI, WMV and WebM appear in the library, but the app does not promise to play them. An HD DVD goes in as an MKV.

**Picture:** H.264 and HEVC everywhere, up to 4K 60; VC-1 from app {{remoteApp}} (not interlaced); MPEG-2 (DVD) directly only in the Mac app, elsewhere after conversion. **Not:** AV1.

**HDR:** [[hdr]]. **Sound:** [[sound-formats]]. **Subtitles:** PGS, VobSub, SRT, and files next to the film ([[own-subtitles]]).

Put Blu-rays and DVDs in as an image or MKV, not as an unpacked folder (`BDMV`, `VIDEO_TS`): the server sees only single clips there.

## old-formats | AVI, WMV, MPG, digitised VHS
? Can Cinevia play AVI files? | avi | wmv, mpg, vob | digitised VHS tapes and Laserdiscs
@ MediaDemuxer.swift:62-95, Negotiate.swift:375-377, Match.swift:35-40, Transcoding.swift:16-28
- **AVI and WMV:** appear in the library but do not play in the app.
- **MPG (MPEG-2):** plays only on the Mac. Our converter handles DVD images only, no loose files.

**So convert them yourself first,** for example with the free HandBrake: H.264 in MKV or MP4, for VHS with deinterlacing ("Decomb" or "Yadif"). If the AVI already contains H.264, `ffmpeg -i old.avi -c copy new.mkv` is enough, without loss. Name the new file `Title (Year).mkv`; endings such as `.avi` can also disturb the matching. All formats: [[formats]].

## mkv-or-iso | MKV or image (ISO)?
? Should I archive as MKV or ISO? | image or MKV, which is better | rip whole disc or main film
@ dvd.md, blu-ray.md, 4k-uhd.md, AppFacade.swift, DolbyVision.swift
Both keep picture and sound exactly as on the disc.

- **MKV:** only what you choose, smaller, plays almost everywhere, one file per film. **Better for 4K with Dolby Vision:** from an MKV it plays as Dolby Vision, from an image we count on HDR10.
- **Image (ISO):** the complete disc with all versions and extras, for the archive; larger. Cinevia plays the main film from it, without disc menus. **Needed for DVDs** that are to play on Apple TV, iPhone or iPad, because only images are converted.
- **TrueHD** without its Dolby Digital core, as usual in an MKV, is silent without the converter ([[sound-formats]]).

In short: DVD as an image, Blu-ray as you like, 4K as an MKV, HD DVD as an MKV. If you want to keep everything, take both.

## film-names | Naming films
? How must films be named? | file names | folder structure for movies | year in the name | director's cut and theatrical version of the same film
@ docs/server.md:1095-1133, cinevia-sichern docs/filing.md
> {{repoDiscs}}/blob/main/docs/filing.md
**`Title (Year).ext`**, for example `The Matrix (1999).mkv`. The year is important: it separates remakes and films of the same name. It must be in the **file name**: the folder name is not read, so `The Matrix (1999)/movie.mkv` (as in Kodi) is not recognised, and several files called `movie.mkv` can even be merged into one title. How you arrange the folders is up to you.

- Certain match, without guessing: add the TMDB number, `Amélie (2001) {tmdb-194}.mkv`; `{imdb-tt0211915}` works too.
- Dots instead of spaces are fine: `The.Matrix.(1999).mkv`.
- What follows the year is ignored: `Dune (2021) - HDR10.mkv`.
- HD DVD: `Miami Vice (2006) HD DVD.mkv`.
- Files that start with a dot or end in `.part` are skipped, practical while copying.

Trailers and extras in a film folder, also in subfolders such as `Extras`, appear as titles of their own (several with the same name as one); keep them outside the folders you added.

## split-film | One film on two discs or in two files
? How do I name a film that is spread over two discs? | CD1 CD2, part 1 and part 2 | does Cinevia join two parts? | long film on two discs
@ docs/server.md:1278-1288, Lookup.swift:496-519, Catalog+Merge.swift:8,142-153
Cinevia **does not join parts and does not play them one after the other**; each file is a title of its own.

- **Best:** join both into one file beforehand, for example free of charge and without loss in MKVToolNix ("append"), and name it `Title (Year).mkv`.
- **Leave them separate:** `Title (1999) - disc1.mkv` and `Title (1999) - disc2.mkv`. The server then recognises them as parts by their common running time. Both titles carry the same name. If the server asks under "Review" whether they are the same film, choose **Different films**, not "Merge".

## makemkv-names | Files called title_t00.mkv
? My files are all called TITLE_t00.mkv, do I have to rename them? | MakeMKV file names | rename many files at once | generic file names
@ Match.swift:42-47,199-298, Catalog+Merge.swift:5-13,83-96
Such names say nothing about the film, so no match can be expected; the folder name is not read. **Rename before you add the folder:** files with the same name in different folders can otherwise end up as versions of one title. Cinevia never renames files itself. You have three ways:

- **Rename on the computer** to `Title (Year).mkv` ([[film-names]]); on a Mac select several in the Finder and choose "Rename".
- **A list instead of renaming:** put a text file `existing.csv` in the film folder, separated by semicolons. The first column is the file name without ending, or the name of the folder the file is in. Then restart the server.

```
short_name;title
the-matrix;The Matrix (1999)
```

- **One by one afterwards:** in the app "Change Identification", or let an assistant on your server do it ([[correct-match]]). No renaming needed.

## series-names | Naming and filing series
? How must series be named and filed? | TV shows | episodes | season folder | S01E01 | order of episodes
@ docs/server.md:1095-1133, cinevia-sichern docs/series.md
> {{repoDiscs}}/blob/main/docs/series.md
**One episode per file:** `The X-Files S01E05.mkv`. `1x05` works too. With a year if there are several series of that name: `Battlestar Galactica (2004) S01E01.mkv`. Folders such as `The X-Files/Season 1/` are fine, but the series name must be in the **file name**.

**A double episode:** `The X-Files S01E01-E02.mkv`.

**A whole disc as an image:** `The X-Files S01E01-E04.iso`. Cinevia splits it into episodes if the disc contains exactly as many suitable pieces (15 to 90 minutes each); otherwise it stays one title. On some discs the order of the pieces differs from that of the episodes: compare the first ones.

Special episodes: `S00E01` is accepted as season 0; discs with extras only are best left out.

## plex-library | Using an existing Plex library
? Can I keep using my existing Plex library? | migrate from Plex, Jellyfin, Kodi | Trakt, watch history, poster.jpg | NFO files
@ docs/server.md, code search for NFO
Yes, the **files** as they are: add the same folder as a source. Plex **file** names (`Film (Year).mkv`, `S01E05`) and markers such as `{tmdb-...}` and `{imdb-...}` are understood. Nothing is renamed or moved, and Plex can continue to use the same folder.

**Not taken over:** watched status, playlists, collections, posters you chose, `poster.jpg`, `fanart.jpg` and NFO files (also those of Kodi). Series need their name in the file name; a file called only `S01E05.mkv` in a series folder should be renamed, and so should `Film (Year)/movie.mkv`: the folder name is not read. A mark `{edition-...}` is ignored. There is no import from Trakt either.

Tip: point Cinevia at the folder read-only first and look at the result.

**From Jellyfin or Emby** the same: markers such as `[tmdbid-…]` are understood too. Unpacked disc folders (`BDMV`, `VIDEO_TS`), which Jellyfin plays, Cinevia does not; make an MKV or image from them: `makemkvcon mkv --minlength=3600 file:/path/to/folder all /target`.

## several-versions | Several versions of the same film
? What do I do with several versions of the same film? | director's cut and theatrical version | Blu-ray and 4K of the same film
@ CHANGELOG 2.1.0, docs/server.md, Matching.swift:594
Simply put them all in. **DVD, Blu-ray, 4K UHD and HD DVD stay visible side by side**, each with its label, so you choose which one plays.

A disc image and the MKV made from the same disc become one title with a choice of version on the film page. If two entries belong together, the app asks "Same movie?": **Merge** or **Keep Separate**; in the browser on the page "Review".

Director's cut and theatrical version: what follows the year in the file name is not shown as a label. So three cuts are three titles; the running time on the film page tells them apart. If the app asks "Same movie?", choose **Keep Separate**; it remembers that.

## itunes-drm | Purchased iTunes films
? Can I play purchased iTunes films? | DRM | Apple TV purchases | Amazon downloads | protected files
@ no DRM support in the source, checked 2026-12-29
No. Films bought from Apple, Amazon and others are copy-protected and play only in the apps of those shops. Cinevia plays files without DRM. Your purchases remain available in the Apple TV app on the same device.

## files-unchanged | Does Cinevia change my files?
? Does Cinevia change my files? | does it modify, rename, move or delete films
@ docs/server.md:979, docs/converter.md, Help.swift privacy
**No film file is changed, renamed, moved or deleted.** What Cinevia puts next to your films if the folder is writable:

- `<film>.cinevia.json`: a small file with the match and a number for the title. By it the same server finds progress and watchlist again after a move of the file; for a new server you need the backup ([[backup]]). Off with `"sidecars": false`.
- with the converter: an additional sound file or a converted copy of a DVD. The original remains.
- on request a folder for the backup of the catalog.

If you want to be sure, mount the films read-only; everything works except these additional files.

## own-subtitles | Adding your own subtitles
? Can I add my own subtitles? | SRT file | external subtitles | subtitle file name
@ SubtitleFiles.swift
Yes: put the file next to the film with the same name plus language: film `Dune (2021).mkv`, subtitles `Dune (2021).en.srt`. Formats: **SRT, ASS, SSA, VTT**. Markers: `Dune (2021).en.forced.srt` for forced ones, `.en.sdh.srt` for the hard of hearing. At most 32 files per film, 8 MB each.

After the next scan they are in the track list of the film. With ASS, the text comes across, not the special styling. `.sup` and `.idx/.sub` as separate files are not read; inside an MKV they are.

## upload | Uploading films from phone or computer
? Can I upload films from my phone or computer? | copy films to the server | transfer files
@ docs/operations.md, cinevia-sichern docs/filing.md:113-130
There is no upload in the app or browser. You copy the files to the server's disk:

- **Mac or Linux:** `rsync -a --partial --progress "Dune (2021).mkv" <user>@<name>.local:/srv/films/` (continues after an interruption).
- **Windows:** WinSCP with SFTP, or `scp` in PowerShell.
- **Network drive:** share the folder on the server with Samba, or put the disk into the computer directly.

Your user needs write access to the folder. New files on a local disk are noticed by themselves once they have stopped growing; on network drives within 10 minutes, or at once with "Sources", "Scan now". Single files can also be opened in the app on iPhone, iPad and Mac without a server.

## music-photos | Music and photos
? Can I manage music or photos? | audio library | home videos | live TV
@ Responses.swift:45-46
No. Cinevia is only for films and series; it does not manage music, photos, live TV or recordings. Home videos in a supported video format work: they appear under their file name, without a match.

## read-errors | The disc cannot be read completely
? Disc is scratched, reading stops at 73 % | read error | damaged disc | reading aborts
@ cinevia-sichern docs/dvd.md:96-98, checking.md:19-24, drives.md:119-135, software.md:128
1. **Clean:** soft cloth, from the centre outwards, never in circles. Read again.
2. **Another drive** often reads what the first one does not. That is the most effective step.
3. **Read slowly and calmly:** short cable, no hub, own power supply for the drive, let it cool down.
4. **Blu-ray, 4K:** keep the first attempt and read again under another short name; the faults are often in other places, and the good files of both attempts can be combined ([guide]({{repoDiscs}}/blob/main/docs/checking.md)).
5. **DVD:** `ddrescue` reads around damaged places and tries them again later.

The script `tools/rip.sh` stops with a message and keeps what it has read. An incomplete copy is not worth filing: the film would stop at that place. If nothing helps, a second-hand copy of the disc is usually the cheapest way.

## check-rip | Is the copy complete and correct?
? How can I verify that a rip is good? | bit for bit | checksum | keep the discs or sell them
@ cinevia-sichern tools/verify.sh:1-20, tools/common.sh:103-125, docs/drives.md:153
1. **While reading:** no read errors in the log is the most important sign. With errors: [[read-errors]].
2. **Later:** `tools/verify.sh` from {{repoDiscs}} compares the image with the checksum stored when it was made. So you notice damage on the disk; it does not prove that the film plays.
3. **Playing:** watch the beginning, middle, a chapter near the end and the last minutes. The server lists damaged files it noticed (assistant: `search_titles` with `damaged`).
4. Keep the discs: they are the best backup copy and the proof that you own them. What applies after selling depends on your country's law; we give no legal advice ([[legal]]).

**Two drives at once:** set the drive for each run with `DRIVE="/dev/sr1"` and `MAKEMKV_SOURCE="disc:1"`; never two programs on one drive. We have not tested two runs at the same time.

**Commentary tracks and chapters** are kept in an image, by `remux.sh` and by our DVD conversion. In MakeMKV tick the tracks yourself.

## which-title | Many titles of the same length on a disc
? A disc shows 60 titles of the same length, which is the real film? | decoy playlists | fake playlists | which title in MakeMKV
@ cinevia-sichern docs/blu-ray.md:125-161, tools/playlists.py
Dozens of titles with nearly the same length are a copy protection: only one has the pieces in the right order. Length and size do not show which.

1. `tools/playlists.py <disc folder>` from {{repoDiscs}} marks repetitions (`loop`) and copies.
2. Look in the MakeMKV forum for the title; the right playlist number (such as `00800.mpls`) is usually known.
3. Or play the disc with a licensed player that shows the running playlist.
4. Write this playlist: `tools/remux.sh --playlist <number>`, or choose it in MakeMKV. Then check some places: if scenes jump, it was the wrong one.

**As a complete image** you can also leave the choice to Cinevia; it takes the main film automatically, usually but not always the right one ([[extras-branching]]).

## disc-not-opened | MakeMKV: "Failed to open disc"
? My UHD is not recognised, MakeMKV says Failed to open disc | MakeMKV does not see the disc | drive cannot read 4K discs | new disc has no key
@ cinevia-sichern docs/4k-uhd.md, docs/software.md; general MakeMKV experience
Narrow it down in this order:

1. **Does another disc work?** An ordinary Blu-ray: if that opens, drive and cable are fine. If none opens: another USB port, no hub, its own power supply; on Linux the user must be in the group `cdrom`.
2. **Only 4K discs fail:** the drive is usually the cause. It must be able to read UHD in a way MakeMKV supports ("LibreDrive"); MakeMKV shows this in the drive information. Not every Blu-ray drive can, even if it says "4K" ([[uhd]]).
3. **Only this one disc:** clean it, wipe from the centre outwards. For a very new title the key may be missing: update MakeMKV and its key file ([[uhd]]), or try again some weeks later.
4. **MakeMKV itself:** current version? Beta key expired? Then it says so in the log.

Read errors in the middle of the disc: [[read-errors]].

## episode-order | Episodes in the wrong order, or shown as films
? The episodes on the Blu-ray are in the wrong order | episodes appear as films instead of a series | wrong episode number
@ cinevia-sichern docs/series.md:18-48,180-187; Matching.swift:204-252,873-906
**Wrong order from a disc image:** Cinevia numbers the episodes in the order of the disc's playlists, and that is not always the order of broadcast. Compare running times and first scenes with an episode list. Then either
- **correct it in the app** (administrator access): on the page of the episode "Change Identification", type episode, set series, season and episode; for each one concerned; or
- **write each episode as its own file** with the right name: `tools/remux.sh --to-library --playlist 3 --title "Show S02E01" show-s02-d1` from {{repoDiscs}}. This is the clearest way.

**Episodes shown as films:** the file name lacks season and episode. `Show S01E05.mkv` is recognised, the folder name is not read. Rename, then "Sources", "Scan now" in the browser. Series without seasons (such as Tatort): use season and episode as TMDB lists them; or correct them one by one as above ([[series-names]]).

## extras-branching | Extras, trailers, seamless branching
? What happens to the extras on a disc? | bonus material | seamless branching discs, hiccups | wrong main film chosen
@ spike-2-udf.md:80-172, Match.swift:404-446
**Extras:** from a disc image Cinevia shows only the main film, or the episodes of a series. Extras are not offered. If you want one, write it as an MKV with a name of its own; it then appears as a separate title. The same goes for extras and trailers that lie as files in a film folder, also in a subfolder such as `Extras`: each shows up as a title of its own. If you do not want that, keep them outside the folders you added.

**Seamless branching** (the film consists of many pieces, so that several cuts fit on one disc): Cinevia follows the disc's playlist and plays the pieces as one film. We have not tested every such disc; if one hesitates or the sound clicks at a join, please report title and time ([[report-bug]]).

**Wrong film or order from an image:** the main film is chosen automatically and cannot be changed in the app. The way out: write the right playlist as an MKV, with MakeMKV or `tools/remux.sh --playlist <number>` from {{repoDiscs}}.

## imports-3d | 3D discs, region codes, PAL and NTSC
? Do 3D Blu-rays play? | region code, discs from the USA, region A | PAL and NTSC DVDs | imported discs
@ BlurayStructures.swift:216,300, cinevia-sichern docs/dvd.md:39-42, docs/blu-ray.md:70-71, docs/converter.md:494-504
- **3D Blu-ray:** no 3D. The film should appear in 2D, because Cinevia ignores the picture for the second eye; we have not tested it with a real 3D disc.
- **Blu-ray region A, B, C:** no obstacle when reading. Only player software checks the region; the copy has none. 4K discs have no region at all.
- **DVD region:** the drive itself remembers one region and allows only about five changes. The usual reading programs get around it, but the drive must have some region set. Leave it as it is.
- **PAL and NTSC:** both work, nothing to set. When converting, PAL keeps 25 pictures per second, and films on NTSC discs get back their 24.

