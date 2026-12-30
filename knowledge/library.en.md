## correct-match | Correcting a wrong match
? A film was recognised wrongly, how do I correct it? | wrong poster | change identification | wrong movie matched | wrong cover and wrong title, does the correction stick | matched the remake instead of the original
@ Localizable.xcstrings:2648,3282, protocol/mcp.md
- **In the app:** open the film, **Change Identification**, search, choose the right one. If the suggestion is right but unconfirmed: "Confirm Identification".
- **By file name, permanent:** put the TMDB number into it, `Film (2001) {tmdb-194}.mkv`. The number is in the address of the film's page on themoviedb.org.
- **With an assistant** connected to your server: "The film X is wrong, it is Y from 2005" (tools `set_match`, `confirm_match`).

In the browser you can look at open suggestions ("Review"), but not change a match there. Needs the permission `maintain`.

**Does it stay?** Yes. A match you confirmed or changed is not overwritten by later scans; with companion files (`<film>.cinevia.json`) it also survives moving the file. **To avoid it:** title and year in the file name, `The Thing (1982).mkv`; the year separates remakes.

## missing-film | A film is missing in the library
? Why is a film missing in the library? | film does not appear | new film not shown | new film has been in the folder since yesterday and does not show up | copied new films into the folder but they do not appear, how do I start the scan? | scan now | rescan
@ docs/server.md, docs/operations.md:1139
1. **Just copied?** A file is taken in only when it has stopped growing; on network drives at the regular scan, every 10 minutes. Browser: "Sources", "Scan now".
2. **In the right folder?** "Sources" shows the folders and files the server sees.
3. **Readable?** `sudo cinevia-server diagnose` names unreadable files ([[folder-unreadable]]).
4. **Format?** See [[formats]]. Names beginning with a dot or ending in `.part` are skipped.
5. **Under another name?** Search for part of the file name; perhaps the film was matched wrongly ([[correct-match]]) or merged with another version.
6. **Hidden?** An age rating in the profile or on the device hides films above the limit ([[parental-control]]); also check filters.
7. **Space?** With less than 1 GB free on the server's own drive it takes in nothing.

All films gone at once: [[all-films-gone]].

## no-poster | A film has no poster
? A film has no poster, what do I do? | missing cover | change poster | own artwork
@ docs/server.md:1337-1343
Usually the TMDB key is missing: without it, Cinevia uses Wikidata, which rarely has posters. Enter one: [[tmdb-key]].

With a key and only single films without a poster: the film is probably not or wrongly matched, correct it: [[correct-match]]. Rare titles may have no poster at TMDB either; then the app shows its own placeholder. Choosing a poster yourself or putting a `poster.jpg` next to the film is not possible yet. Cinevia has no list of films without a poster; an assistant connected to your server can go through your titles for you.

## unreviewed | Titles not yet checked
? Which titles are still unreviewed? | open matches | review list | confirm matches
@ reference-web #/review, protocol/mcp.md
- **Browser:** page "Review" shows open suggestions with reasons.
- **App** (permission `maintain`): titles with an open match are marked on the film page, "Confirm Identification".
- **Assistant** connected to your server: "Which films are still unconfirmed?" It lists them with the reason for each suggestion and confirms only what you approve.

This public help does not see your library; connect the assistant with your own server for that: [[connect-assistant]].

## search-people | Searching by actor or director
? How do I search by actor or director? | search | find films with | plot search | how does the search work
@ Localizable.xcstrings "Search looks at"
Just type the name into **Search** in the app. It looks at title, original title, series, episodes, cast, director and plot, and forgives a small typing mistake. Requirement: the film is matched, because cast and director come from TMDB or Wikidata.

With an assistant on your server you can also combine: "Which films with X from the 90s do I have?"

## filter-4k | Finding films in 4K, HDR or on Blu-ray
? Which films do I have in 4K? | filter | format | genre | decade
@ LibraryView.swift:41-49,2400-2495
In the app under "Library" choose the format: **4K UHD, Blu-ray, DVD** (HD DVD from app {{remoteApp}}); in addition genre and decade, sorted by name, year, date added or running time. In the browser under "Titles": search, genre and sorting.

An assistant connected to your server answers it as a list, also with HDR or Dolby Vision ("Which films do I have in 4K with Dolby Vision?").

## filter-language | Finding films by audio language
? Which films do I have with German sound? | audio language filter | films in English
@ no such filter in LibraryView.swift
There is no filter by audio language in the app or browser yet. The audio tracks are on each film page. An assistant connected to your server can go through your titles and look at the tracks; for large collections that takes a while.

If you want this filter, tell us with `send_feedback`.

**From server 2.3.0** an assistant on your server finds this in one step: `search_titles` with `audio_language` ("all films with French sound") or `without_audio_language` ("films without German sound").

## suggest-tonight | A suggestion for tonight
? Suggest something for tonight from my collection, two hours at most. | what should I watch | recommendation
@ protocol/mcp.md
For this the assistant has to see your collection, so it must be connected to **your** server ([[connect-assistant]]); this public help knows no libraries. Then just ask: "Something funny for tonight, at most two hours, that I have not seen." It searches by running time, genre and watched status, suggests, and starts the film on the Apple TV if you like (server {{awayServer}} or newer).

Without an assistant: in the app under "Library" sort by running time and choose a genre.

## duplicates | Films you have twice
? Which films do I have twice? | find duplicates | same film two times
@ reference-web #/review, protocol/mcp.md
- **Browser:** page "Review" shows entries that are probably the same film, with "Merge" or "Different films".
- **App:** on the film page, "Same movie?".
- **Assistant** on your server: "Which films do I have twice?"

DVD, Blu-ray, 4K and HD DVD of a film are deliberately not reported as duplicates; they stay side by side. Merging deletes no file; it puts the versions into one title. To free space, delete the file yourself on the disk.

## watchlist | The watchlist
? How does the watchlist work? | favourites | remember for later
@ MediaLibrary, reference-web
On a film page choose the heart **Watchlist** (browser: "Add to watchlist"). The films are on the start page under "Watchlist" on all your devices. Each profile has its own. A finished film stays on it until you take it off. With an assistant: "Put X on my watchlist".

## continue-watching | What you started last
? What did I start last, where did I stop? | continue watching | resume | progress | next episode of my series
@ MediaLibrary.swift:271, app start page
The start page of the app shows **Continue Watching**: films you started and the next episode of a series. Choose one, and it goes on at the same place, on every device. From 92 % a film counts as watched. The position is saved about every 30 seconds and on stopping; each profile has its own.

An assistant connected to your server sees the progress of single titles, so ask "Where did I stop in film X?" or "What is the next episode of series Y?". This public help does not know your progress.

**From server 2.3.0** the assistant also lists everything you have started (`continue_watching`).

## mark-watched | Marking as watched, clearing Continue Watching
? How do I mark a film as watched? | remove a film from Continue Watching | my child watched something and it is in my list | reset progress | fell asleep, episodes marked as watched, how do I undo that?
@ MediaLibrary.swift:96-114,271, openapi.yaml:4846-4925
**From app {{kidsApp}}:** press and hold a card or an episode (or "More" on the film's page) and choose **Mark as Watched**, **Mark as Unwatched** or **Remove from Continue Watching**. A film then forgets its position on every device; a series is only hidden on this device until you go on watching it. The browser has no button for it. In older versions:

- **Way around in the app:** jump close to the end (past 92 %) and let it run for a moment. The film then counts as watched and leaves "Continue Watching"; for a series the next episode appears.
- **By command,** with a token that has `play` ([[permissions]]). `tit-12` is the number of the title:

```sh
S=https://<name>.local:8443/api/v2; T='Authorization: Bearer <token>'
curl -sk -X DELETE -H "$T" $S/progress/tit-12     # forgets the position
```

- **So that it does not happen again:** a profile for each person; each has its own progress and its own list ([[profiles]]). An entry cannot be moved to another profile.

**Several episodes watched by accident (fell asleep)?** Mark each as unwatched. Without the button the same command removes the mark. You find the number with `curl -sk -H "$T" "$S/progress"`: newest first, so the episodes of last night are at the top. Then one DELETE for each. To avoid it: [[autoplay]].

## remove-film | Removing a film
? How do I remove a film from the library? | delete a film | hide
@ docs/operations.md:129-138
Cinevia deletes no films. Remove or move the file on the disk yourself, for example `rm "/srv/films/Film (2001).mkv"` or in the file manager. Then the title disappears at the next scan.

If a companion file `<film>.cinevia.json` stays, the title is shown as "Image missing"; delete it as well or use in the browser "Sources", "Preview", "Clean up". "Clean up" leaves titles with progress or on the watchlist in the list; if you delete the companion file yourself, they go too. If the file comes back within a year with its companion file, progress and watchlist return too.

Hiding a film without deleting it is only possible by moving it out of the source folder.

## collections | Collections and playlists
? Can I create collections or playlists? | group films | film series
@ no such function in the app code
No, not yet. There is the watchlist and, automatically, series with their seasons. Films of a saga you find through the search. If you miss it, tell us with `send_feedback`.

## play-queue | Several films one after the other
? Can I queue up several short films? | play queue | playlist | marathon
@ facts from AppFacade.swift:1210-1215; no queue in the user interface
No, there is no queue and no playlist for films. Only the next episode of a series starts by itself ([[autoplay]]). Way around: file the short films as episodes of a series of your own, `Shorts S01E01.mkv`, `Shorts S01E02.mkv`; they then follow one another. We have not tried this with invented series. If you would like a queue, tell us ([[suggest-idea]]).

## home-videos | Home videos, concerts, documentaries, hiding titles
? Can my own recordings have their own section, without posters being searched? | show documentaries and concerts separately | hide a few titles for the evening | films no database knows, type in title and year myself
@ GenreFamilies.swift:26-46, Catalog+Lookup.swift, Matching.swift:204-252,873-945
- **Own sections or hiding single titles:** do not exist. Help yourself with the filter by genre ("Documentary", "Music"; only for recognised titles), or with a profile with an age limit when guests are there ([[child-profile]]).
- **Home videos** appear under their file name. The server looks each name up like a film, in Wikidata; it can only be switched off for everything (`"lookup": false`, then no film gets new data).
- **Unknown film:** in the app "Change Identification", type title and year yourself, then "Confirm Identification". Description, poster and age rating cannot be typed in.
- **Digitised VHS or Laserdisc films** are treated like any film: name them `Title (Year).mkv`. Best as H.264 in MKV or MP4 ([[old-formats]]).

## library-size | How many films, how large
? How many films do I have and how large is the collection? | statistics | library overview
@ reference-web #/sources, protocol/mcp.md
- **Browser:** "Titles" shows the number of titles, "Sources" the number of files per folder.
- **Assistant** on your server: "How many films do I have and how large is the collection?"
- **Size, on the machine:** `du -sh /srv/films`.

This public help does not see your library.

## export-list | A list of my films, for example for the insurance
? Can I export the library as a list or CSV? | list of all films for the insurance | print my collection | export catalog
@ CommandsExport.swift:6-37, openapi.yaml:1627-1875
There is **no button and no CSV export**. These ways exist:

- **Assistant on your server:** "List all my films with title and year as a table" ([[connect-assistant]]). The simplest way.
- **By command** (needs `curl` and `jq`; a token with `read`, see [[permissions]]):

```sh
S=https://<name>.local:8443/api/v2; T='Authorization: Bearer <token>'
curl -sk -H "$T" "$S/titles?kind=movie&sort=name&limit=500" | jq -r '.items[] | [.title, .year] | @csv' > films.csv
```

  500 per call; for more repeat with `&after=` and the value `next` from the answer.
- **Only the file names:** `ls -R /srv/films > films.txt`.

`cinevia-server export` writes a JSON file for moving to another server; it is not meant for reading. For the insurance, photos of the shelves and receipts help as well.

## find-scene | Finding a particular scene
? How do I find a particular scene in a film? | scene search | chapters | jump to scene | find a line of dialogue
@ PlaybackView.swift:753-755, PlayerPanels.swift
While the film is playing, from app {{remoteApp}}: **Scenes** shows 24 pictures across the whole film. OK on a picture zooms into that part, OK again jumps there (on iPhone, iPad and Mac the first tap selects a picture, the second opens it). **Chapters** shows the chapters with their names and pictures.

There are no scene pictures for films in VC-1. Searching by description ("the scene with the train") does not exist in Cinevia; only the search in titles, people and plot. Nor can an assistant search for a spoken line: dialogue and subtitles are not searchable.
