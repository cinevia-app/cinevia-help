## first-access | Opening the web interface and creating the first access
? How do I open the web interface and why does the browser warn? | How do I create the first access? | certificate warning | ERR_CERT_AUTHORITY_INVALID, connection is not private | not secure | login
@ SECURITY.md:19-29,156-159, docs/installation.md
1. On a device in the **same home network** open `https://<name>.local:8443/web/` (or `https://<IP address>:8443/web/`; the IP is shown on the machine by `hostname -I`).
2. **The browser warns because the server made its certificate itself;** no public authority issues one for a machine in your home. The connection is encrypted all the same. Accept once: Safari "Show Details", "visit this website"; Chrome "Advanced", "Proceed"; Firefox "Advanced", "Accept the Risk". Do this only for your own server's address. To be certain, compare the certificate's SHA-256 fingerprint in the browser with the line "TLS fingerprint" in the server's log ([[logs]]).
3. **Create access.** That works exactly once and only from the home network: whoever is first becomes administrator. So do it right after installing.
4. The page guides through folders, conversion and backup, and pairing.

There is no user name and no password: this browser stays signed in. If you lose this access: [[lost-access]].

## choose-folders | Choosing the film folders
? How do I choose my film folders? | How do I add another folder? | add source | remove a folder
@ docs/operations.md:113-116, docs/server.md:168
**In the browser:** "Setup", step 2 "Folders", "Search again", tick the folders, "Add". Scanning starts at once, no restart. 

If a folder is missing in the list, enter its full path in the app (with administrator access): Settings, "Server Status …", "Add Source", for example `/srv/films`; or use the configuration file. Folders inside one another are refused, as are system folders.

**In the configuration file** instead: `"sources": ["/srv/films", "/srv/series"]` in `/etc/cinevia/configuration.json`, then `sudo systemctl restart cinevia-server`. Every folder there must exist, otherwise the server does not start. With Docker, first mount the folder in the compose file as a further volume.

**Removing** a folder has no button yet: folders from the configuration file by deleting the entry and restarting; others with `DELETE /api/v2/sources/{id}`. The files remain.

## folder-unreadable | Folder not shown or not readable
? My film folder is not shown or not readable, what do I do? | permission denied | permissions | 500 file_unreadable
@ docs/operations.md:1139-1151
The server runs as its own user `cinevia`, who must be allowed to read the folder.

1. What does the server say? `sudo -u cinevia cinevia-server diagnose --data /var/lib/cinevia` names the folder and the reason (with plain `sudo` it checks as root and misses this).
2. Is the disk there? `ls /srv/films` and `findmnt`. If not: [[mount-disk]].
3. Test: `sudo -u cinevia ls /srv/films`. "Permission denied"? Then allow it:
   `sudo apt update && sudo apt install -y acl && sudo setfacl -R -m u:cinevia:rX /srv/films && sudo setfacl -R -d -m u:cinevia:rX /srv/films`
4. The folders above must be accessible too, typically with disks under `/media/<user>`: better mount them under `/srv` than open them.
5. exFAT and NTFS know no such permissions: there `uid=cinevia,gid=cinevia` belongs in the mount options.
6. Then in the browser "Sources", "Scan now".

For the small `.cinevia.json` files the server also needs write permission: `rwX` instead of `rX`. Docker: the user is 65532 instead of `cinevia`.

## mount-disk | Mounting a disk permanently
? How do I mount a disk permanently? | fstab | disk disappears after restart | USB disk
@ install-server.sh:246-308
**Simplest:** connect the disk and run the installer again; it finds disks and mounts them under `/srv/cinevia/<name>`, without formatting.

**By hand:**
1. Find it: `lsblk -f` shows name, file system and UUID.
2. `sudo mkdir -p /srv/films`
3. A line in `/etc/fstab` (`sudo nano /etc/fstab`):
   ext4: `UUID=<uuid> /srv/films ext4 defaults,nofail,noatime 0 2`
   exFAT: `UUID=<uuid> /srv/films exfat defaults,nofail,noatime,uid=cinevia,gid=cinevia,umask=0002 0 0`
   NTFS: the same with `ntfs3` instead of `exfat`.
4. `sudo systemctl daemon-reload && sudo mount -a`, then `ls /srv/films`.

`nofail` matters: without it the machine does not start if the disk is missing. The server starts after the disks in `fstab`; if one is late or missing, see [[disk-late]].

## first-scan | How long the first scan takes
? How long does the first scan take? | scanning, indexing | films do not appear yet | where does the recently added row come from, it shows old films
@ docs/server.md "Gentle ingest", docs/operations.md:95
Films appear one after another; you can already watch. Measured on a Raspberry Pi with hard disks: technical data of 235 files in 33 seconds. For a few thousand films expect a few minutes. Posters and descriptions follow, slower because Wikidata allows only one query per second.

While someone is watching, the server reads more slowly on purpose. Reading every file once for damage runs in the background for days with large collections; it does not disturb. Progress: "Sources" in the browser, or ask an assistant connected to your server.

**"Recently added"** in the app goes by the day on which the server first took up a title, not by the date of the file or of the film. So after a new installation, or when files come back as new titles, old films appear there too; they move back as new ones arrive.

## slow-scan | The scan takes very long or hangs
? The scan has been running for hours, is that normal? | scan stuck | scanning slow | 900 files 3 hours
@ docs/server.md:1311-1316,1525-1586
**Hours are not normal** for a few hundred films. Measured on a Raspberry Pi: 235 new files in 33 seconds; 146 files in about 7 minutes while a film was playing.

1. **Does it move?** Browser "Sources": does the number rise? Then only wait.
2. **Is a film playing?** Then the server reads on purpose very slowly in the background.
3. **Network drive or old USB disk?** Disc images need several seconds each; slow drives multiply that.
4. **Is it stuck?** `journalctl -u cinevia-server -n 50` names the last file; `sudo dmesg | tail` shows disk errors (I/O error: [[failing-disk]]). A single damaged file: move it away for a test.
5. `sudo systemctl restart cinevia-server` is safe; the scan then begins again.

Checksums over whole files, if you requested them, take about three hours per terabyte.

## start-scan | Starting a scan, also by command or at night
? Can I start a scan with a cron job or on the command line? | scan interval | rescan command | how often does the server look for new films
@ Configuration.swift:39,86, openapi.yaml:4293-4345
Usually you need nothing: new files on local disks are noticed at once, and **every 10 minutes** the server looks through all folders. At once: browser, "Sources", "Scan now".

- **Other interval:** `"ingestAllSeconds": 3600` in the configuration ([[settings]]); 0 = only at the start (network drives still every 10 minutes).
- **By command:** there is no command line program for it, but a call, with a token that has `read,maintain`:

```sh
S=https://<name>.local:8443/api/v2; T='Authorization: Bearer <token>'
curl -sk -H "$T" $S/sources                              # shows the id of each folder
curl -sk -X POST -H "$T" $S/sources/<id>/scan            # starts the scan
```

- **An assistant** on your server does it with `scan_source`.

## setup-complete | How to tell that everything is ready
? How do I know that everything is set up? | checklist | finished
@ docs/operations.md, Diagnosis.swift
1. `sudo cinevia-server diagnose` reports "All fine" or "0 problems"; hints are not errors. If you switched the backup on in the browser, ignore the hint "no daily backup configured".
2. In the browser under "Titles" your films appear, "Server" shows no warnings.
3. The app shows the same films, and one plays with picture and sound.
4. Under "Settings" a backup is active ([[backup]]).
5. After a restart of the machine (`sudo reboot`) everything is back within two minutes.

Optional: TMDB key for posters ([[tmdb-key]]), converter ([[converter]]), access from outside ([[away]]).

## tmdb-key | Getting and entering a TMDB key
? How do I get a TMDB key and where do I enter it? | posters missing | API key | movie data
@ reference-web settings, docs/server.md:1343
> https://www.themoviedb.org/settings/api
Without a key, Cinevia uses Wikidata: good for titles and people, but almost never with posters. For posters:

1. Create a free account at https://www.themoviedb.org, then Settings, "API", request a key (for private use).
2. Copy either the "API Key" or the "API Read Access Token"; both work.
3. In the browser: "Settings", "Film data from TMDB (optional)", paste, **Save key**. Posters follow with the next scan.

Enter it yourself and do not paste the key into a chat; an assistant cannot set it, on purpose. Cinevia comes with no key because every user should have their own access to TMDB.

## description-language | Language of descriptions
? How do I set the language of the descriptions? | metadata language | German titles
@ docs/server.md:1433-1435, Lookup.swift:441
There is no switch. The server stores texts in German and English and delivers the language of the device or browser: a device set to English gets English texts where they exist, otherwise German. So change the language of the device or, in the browser, the switch at the top. Other languages are not fetched.

## several-folders | Several film folders on different disks
? Can I use several film folders on different disks? | volume1 and volume2 | add a folder later | second disk
@ Commands.swift:37-38, SourceManagement.swift:24-87
Yes, any number, also on different disks, and at any time later. A folder inside another source is refused.

- **Later, simplest:** in the browser "Setup", step 2, or "Sources" ([[choose-folders]]). So you can leave the installer's question "Folder:" empty if the disk is not connected yet; without films the server simply waits.
- **When installing:** give `--source` several times.
- **Docker:** mount every folder and name every one:

```yaml
    command: ["start", "--data", "/data", "--source", "/films1", "--source", "/films2"]
    volumes:
      - /volume1/films:/films1:ro
      - /volume2/films:/films2:ro
      - data:/data
```

## disk-late | The disk is missing or comes late after a restart
? Library empty after a restart because the disk was not mounted | Dependency failed for /srv/films | mount before Cinevia starts
@ cinevia-server.service:16-28, Observer.swift:134-138, Catalog.swift:757-860
The server already starts after the disks in `/etc/fstab`. If a disk is missing or slow, nothing is lost: the titles disappear for the time being, match, progress and watchlist are kept for a year.

1. Is it mounted? `findmnt /srv/films`. No: `sudo mount -a` shows the reason; `lsblk -f` whether the machine sees the disk at all; `journalctl -b | grep -i mount`.
2. "Dependency failed for /srv/films" means the disk did not appear in time: cable, power supply, or a changed UUID in `/etc/fstab` ([[mount-disk]]).
3. When it is back, the server finds it at the next pass, at most 10 minutes later; quicker in the browser: "Sources", "Scan now".

**Force the order** (then the server does not start without the disk): `sudo systemctl edit cinevia-server`, enter these lines, save:

```
[Unit]
RequiresMountsFor=/srv/films
```
