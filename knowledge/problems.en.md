## web-unreachable | The web interface cannot be reached
? The web interface is not reachable. | cannot open port 8443 | connection refused | .local not found | installed it, web page won't load | page does not open after installing | site can't be reached
@ docs/operations.md, docs/installation.md
1. **Address:** `https://` (not http), port `:8443`, `/web/` at the end: `https://<name>.local:8443/web/`.
2. **Name not found?** Use the number: on the machine `hostname -I`, then `https://192.168.x.x:8443/web/`. Windows and some Android devices do not know `.local`.
3. **Does the service run?** On the machine `systemctl status cinevia-server`. Not active: `sudo systemctl restart cinevia-server`, then `journalctl -u cinevia-server -n 30` ([[service-does-not-start]]).
4. **Does it answer locally?** `curl -k https://localhost:8443/api/v2/health`. Yes, but not from outside: firewall, `sudo ufw allow 8443/tcp`.
5. **Same network?** No guest Wi-Fi, VPN off.
6. **Docker:** `docker compose ps`, port `8443:8443` or `network_mode: host` set?
7. A message "only from your own network": the first setup works only from the home network, so do it from a device there; a proxy must pass on the visitor's address, and some VPNs (Tailscale) count as outside.

## pi-does-not-boot | The Raspberry Pi does not come up
? After a power cut the Pi is no longer reachable, the green LED blinks | Raspberry Pi does not boot | I wrote the SD card and see nothing | Pi not found in the network
@ general Raspberry Pi advice; docs/operations.md:1423
**First time, card just written?** A picture on a screen is not needed. Connect the network cable (or Wi-Fi entered in the Imager), wait three to five minutes, then on your computer open Terminal (Mac) or PowerShell (Windows): `ssh <user>@<name>.local`, answer `yes`, type the password; it stays invisible. Not found? Use the IP address from the router's device list. Then install: [[first-time-linux]].

**After a power cut:**
1. Take the power off for ten seconds, unplug USB disks, start again and wait five minutes. If it comes up now, the disk or its power supply is the cause.
2. Look in the router whether the Pi appears, perhaps with a new address.
3. Connect a screen: it shows how far the start gets.
4. A green LED that repeats the same number of flashes is an error code; the list is on raspberrypi.com under "LED warning flash codes".
5. Often the **microSD card** is damaged. Write a new one ([[pi-os]]), install Cinevia again and restore the backup ([[restore]]). **Your films on the disk are not affected.**

## service-does-not-start | The service does not start
? The service does not start after an update. | server crashes at startup | failed to start | roll back
@ Configuration.swift:172-186,263-265, docs/operations.md:724,893
1. `journalctl -u cinevia-server -n 50` names the reason, usually in the last lines; `sudo cinevia-server diagnose` helps too.
2. Frequent reasons:
   - **unknown key or typing mistake** in `/etc/cinevia/configuration.json` (comma, quotation marks): check with `python3 -m json.tool /etc/cinevia/configuration.json`;
   - **a film folder in `sources` does not exist**, because the disk is not mounted: `sudo mount -a`;
   - **port in use:** [[port-in-use]]; **drive full:** [[disk-full]].
3. After correcting: `sudo systemctl restart cinevia-server`.
4. **Back to the previous version:** `sudo /usr/local/share/cinevia/tools/update.sh --rollback`. Your data stay. From 2.x back to 1.x is not supported.

Docker: `docker compose logs --tail 50`; for going back enter the old version instead of `latest`. Paste the lines here and I help to read them (remove names and addresses first).

## damaged-catalog | The catalog database is damaged
? database disk image is malformed | sqlite error after a power cut, is everything gone? | catalog.sqlite damaged | repair the database
@ Backup.swift:20-35,384-432, docs/operations.md:1423-1538
**Your films are not affected;** only the catalog (matches, progress, watchlist, profiles) is in `/var/lib/cinevia/catalog.sqlite` (Docker: `/data/catalog.sqlite`). The server does not repair it by itself. Restore the last backup; with script or package:

```sh
sudo systemctl stop cinevia-server
sudo -u cinevia cinevia-server restore --data /var/lib/cinevia --from <backup folder> --without-configuration --probe   # only checks
sudo -u cinevia cinevia-server restore --data /var/lib/cinevia --from <backup folder> --without-configuration
sudo systemctl start cinevia-server
```

The backup folder is often `.cinevia-backup` in the film folder ([[backup]]). `--from` takes the folder (newest state) or a single `backup-…` in it; if the newest was made after the damage, take an older one. The damaged files are moved to `before-restore-<time>`, not deleted.

**No backup?** With the service stopped, move `catalog.sqlite`, `catalog.sqlite-wal` and `catalog.sqlite-shm` elsewhere and start again. The server builds a new catalog; confirmed matches come back from the small `.cinevia.json` files, progress, watchlist and profiles are lost. Then look for the cause: SD card, power supply, full disk ([[memory-sd-card]]).

## database-locked | SQLITE_BUSY: database is locked
? SQLITE_BUSY: database is locked is in the log | database is locked
@ Database.swift:37-38, Backup.swift:459
That is not a damaged catalog; do not restore anything. Something else held the database for longer than five seconds. Usual reasons: a program of yours has `catalog.sqlite` open (a database viewer, a copy job, a sync folder), the data folder lies on a network drive or a very slow card, or the disk is overloaded. Close the other program, put the data folder on a local disk, then `sudo systemctl restart cinevia-server`. If it comes back, please report it with the log ([[report-bug]]).

## data-folder-deleted | Data folder deleted by accident
? I deleted the server's whole data folder, what is lost? | /var/lib/cinevia gone | Docker volume deleted | watch history gone after an update
@ Backup.swift:147-155,323, SettingsStore.swift:67, docs/operations.md:1415-1453
**Your films are not affected.** Lost are catalog, progress, watchlist, profiles and the paired devices; confirmed matches are also in the small `.cinevia.json` files.

1. **Stop the server first** and **copy the newest good backup elsewhere.** It usually lies in `.cinevia-backup` on the film disk. Important: the daily backup keeps only seven; a new, empty server would push out the good ones within a week.
2. Restore: [[restore]]. Then start; devices stay paired, because keys and access come back with it.
3. **No backup?** Start the server; it reads all films in again. Create the first access and pair the devices again. If no backup folder was set, the backups lay inside the deleted folder and are gone too.

**Only the progress is gone after an update?** First check whether another profile or another server is selected in the app; with Docker, whether the volume at `/data` is still the same. A person helps at {{support}}.

## docker-data | Docker: the data folder is not writable
? Docker container keeps restarting with permission denied on /data | EACCES /data | Another server is already running with /data (lock server.lock) | container restart loop
@ Dockerfile.dist:20-28, Commands.swift:57-62
The server must be able to write to `/data`. In the ready image it runs as user **65532**.

- **Named volume** (as in our compose file, `data:/data`): Docker sets the owner by itself. This is the simplest way.
- **Folder of the host** (`./data:/data`): set the owner once, then start again:

```sh
docker compose down
sudo chown -R 65532:65532 ./data
docker compose up -d
docker compose logs --tail 50
```

An image you built yourself from the source uses 10001 instead. **"Another server is already running with /data (lock server.lock)"** may mean the same: not only a second server, but also a folder without write permission.

Film folders are a different matter: there reading is enough ([[folder-unreadable]]).

## port-in-use | Port 8443 is in use
? Port 8443 is in use. | address already in use | EADDRINUSE | another program uses the port
@ general Linux; docs/operations.md
Find out who: `sudo ss -ltnp | grep 8443`. The program's name is at the end of the line.

- **`cinevia-server` itself:** it is already running, perhaps twice (service and Docker). Stop one: `sudo systemctl disable --now cinevia-server` or `docker compose down`.
- **Another program** (UniFi, for example, uses 8443): give Cinevia another port, for example 9443: [[change-port]].

## app-server-unreachable | "Server unreachable" although it is running
? The app says "server unreachable" although it is running. | connection lost to server | server not available
@ Connection.swift, SECURITY.md:19-29
1. On the same device open `https://<name>.local:8443/web/` in the browser. Does not work: [[web-unreachable]].
2. It works there, but not in the app:
   - iPhone, iPad, Mac: is the permission "Local Network" on ([[app-does-not-find-server]])?
   - Has the server's **address** changed? In the router always assign it the same one; in the app Settings, "Library Server", "Choose Server …".
   - Server **installed anew** without a backup? Then it has a different key, and the app refuses it on purpose. Pair again.
   - Is the device **revoked**? Pair again.
3. Close the app completely and open it, restart the Apple TV.
4. **Server just restarted?** Wait a minute, the app reconnects by itself.

## all-films-gone | All films are missing
? All films have been missing since yesterday. | library empty | titles gone | disk not mounted
@ docs/server.md:817-827, Catalog.swift:655-668
Almost always the disk is not mounted. **The films are not deleted, Cinevia deletes none.**

1. `findmnt` and `ls /srv/films`: empty? Then the disk is missing.
2. `lsblk -f`: is it visible? No: check cable, power supply, another USB port. Yes: `sudo mount -a` and check for messages; permanently: [[mount-disk]].
3. Then `sudo systemctl restart cinevia-server` or in the browser "Sources", "Scan now".
4. The titles come back, with matches and progress: the server keeps them for a year and recognises the films by the small `.cinevia.json` files. If the folder itself was missing, nothing is lost even without these files; if files vanished from an existing folder and there are none: from a backup ([[restore]]).

Is the disk there and everything still empty? `sudo -u cinevia cinevia-server diagnose --data /var/lib/cinevia` shows missing permissions; and in the app check whether another server, another profile or a filter is selected.

## new-path | Films moved to another disk or path
? I moved my films to a new drive with a different mount path, do I have to match everything again? | change film folder | new hard disk, same server | path changed
@ docs/server.md:817-930, Catalog+Move.swift:99-104
No, if you do it in one of these ways. The server recognises each film by its size and a checksum, not by its path; matches, progress and watchlist stay.

1. **Simplest:** mount the new disk at the **old path** ([[mount-disk]]). Nothing else to do.
2. **New path, in the browser:** under "Sources" add the new folder **first** and wait for the scan. Only when all films have moved, take out the old folder; there is no button for that yet: delete it under `sources` in `/etc/cinevia/configuration.json` and restart the server, or call `DELETE /api/v2/sources/<id>`.
3. **New path, in the file:** in `/etc/cinevia/configuration.json` replace the path under `sources`, then `sudo systemctl restart cinevia-server` once.

Copy the small `.cinevia.json` files along with the films. They matter if the old folder is already gone for a while: with them everything returns within a year, without them the films count as new.

Another machine as well: [[move-machine]].

**A second, additional disk** is no move: mount it at a path **of its own** (for example `/srv/films2`, never at the path of the first disk, that would hide its films), add this folder under "Sources" and leave the old one.

## failing-disk | The film disk clicks or fails
? The hard disk makes clicking noises | disk is dying, half the library is gone | does Cinevia delete the entries when files vanish? | SMART errors
@ docs/server.md:817-930, Catalog.swift:655-668; general advice on failing disks
**First save what cannot be replaced:** clicking usually means the disk is failing. Do not scan or watch; copy the important files to another disk now, the most important first, for example with `rsync -a`, or with `ddrescue` if there are read errors. For irreplaceable data without a copy: switch off and ask a data recovery service. RAID or a second copy protects next time; you can also read your discs again.

**Cinevia deletes no films.** If the whole folder is unreachable, the titles stay and are marked. If files vanished from a folder that is still there, their titles disappear, but the server keeps matches, progress and watchlist for a year; if the same files return with their small `.cinevia.json` files, all that comes back.

**The catalog** normally lies on the system drive, not on the film disk. If its backup is on the failing disk (`.cinevia-backup`), copy that too ([[backup]]). New disk at the same path: [[new-path]].

## app-crash | The app crashes
? The app crashes, how do I report that? | crash | app closes by itself | freezes
@ Keyboard.swift:382-384, SUPPORT.md
1. Restart the device, update the app.
2. Does it always happen with the same film or the same step? That is the most important information.
3. **Report:** tell me device, system version, app version, what you did and what happened; I pass it on with `send_feedback` after your yes. Or on GitHub: {{repoApp}}/issues.
4. **Useful in addition:** iPhone, iPad: Settings, Privacy & Security, Analytics & Improvements, "Share With App Developers" on; then Apple sends us crash reports. Mac: Help, "Export Diagnostics …" creates a file you can attach on GitHub.

The app itself sends nothing.

## install-failed | The installation stopped with an error
? The installation stopped with an error, what do you need from me? | install.sh error | installation aborted
@ install.sh:78-107, docs/operations.md
Send me the **last 20 lines** in the terminal (without passwords) and the output of:
`uname -m; cat /etc/os-release | head -3; systemctl --version | head -1; df -h /usr/local /var/lib; free -h`

Frequent reasons:
- `armv7l`: a 32-bit system; the Pi needs the 64-bit version ([[pi-os]]).
- "Cinevia as a service runs on Linux": the script does not run on Mac or Windows; use the Pi or Docker.
- less than 200 MB free: [[disk-full]].
- **"checksum … is wrong" or "did NOT match":** do not continue with this file; the installer stops by itself. Delete the download and fetch it again; if it stays wrong, report it.
- **404 at the download:** a mistyped or old address; the current command is in [[install-script]].
- no network: try again; `curl -I https://github.com` must answer.
- "please run with sudo": put `sudo` in front.

You can simply start the installer again after correcting; it continues without damaging anything. What it already set up is shown by `systemctl status cinevia-server`.

## download-errors | curl: could not resolve host, certificate not yet valid
? curl: (6) Could not resolve host | curl: (60) certificate is not yet valid, the Pi's clock says 1970 | the Pi has no internet during installation
@ general Linux behaviour; no Cinevia-specific code
**Could not resolve host: github.com** on the Pi: the Pi is in your network but does not get out or cannot look up names. `ping -c1 1.1.1.1` works but `ping -c1 github.com` does not: DNS is missing; restart the Pi and router, and check the DNS server in the router. If the name in the message ends in `.local`, use the IP address instead.

**Certificate is not yet valid:** the clock is wrong. `timedatectl` shows it; `sudo timedatectl set-ntp true` sets it from the internet. If that does not work: `sudo date -s "2026-12-31 12:00"` with today's date and time, then install again.

## lost-access | Lost access to the web interface
? I have lost access to the web interface. | already set up | web-link | new browser | admin access lost | forgot admin password | reset password | administrator password
@ docs/installation.md:82-83
On the server machine: `sudo cinevia-server web-link`

It shows a link that is valid once for 15 minutes; open it in the browser you want to use, and you are administrator again. With Docker: `docker compose exec cinevia /opt/cinevia/cinevia-server web-link --data /data` (`cinevia` is the service name in your compose file; in `compose.example.yml` it is `server`). Without `network_mode: host`, replace the address in the link with that of your machine.

Films, matches and paired devices are not affected. The message "already set up" on another browser is normal: there pair it like a device or use such a link too.

## linux-start-messages | Linux messages about program and service
? Unit cinevia-server.service could not be found | exec format error | curl: command not found | Start request repeated too quickly | permission denied docker.sock
@ install.sh:78-81, cinevia-server.service; general Linux
- **"Unit cinevia-server.service could not be found":** the service is not installed on this machine. Did the installer stop with an error ([[install-failed]])? Are you logged in to the right machine (`hostname`)? With Docker there is no service: `docker compose ps`.
- **"exec format error":** wrong processor type. Cinevia exists only for 64-bit: `uname -m` must show `aarch64` or `x86_64`. A Pi 3, 4 or 5 with a 32-bit system needs the 64-bit one ([[pi-os]]); Pi 1, Pi 2 (first version) and Zero (first version) do not work.
- **"curl: command not found":** `sudo apt update && sudo apt install -y curl`, then repeat the command.
- **"Start request repeated too quickly":** the service failed several times in a row; the reason stands further up: `journalctl -u cinevia-server -n 50`. After correcting it: `sudo systemctl reset-failed cinevia-server && sudo systemctl start cinevia-server` ([[service-does-not-start]]).
- **"permission denied … docker.sock":** put `sudo` in front, or `sudo usermod -aG docker $USER` and log in again (this user can then do anything on the machine).
- **"spawn git ENOENT" with `npx`:** `git` is missing: `sudo apt install -y git`, on a Mac `xcode-select --install`.

- **"Unit … is masked":** `sudo systemctl unmask cinevia-server && sudo systemctl enable --now cinevia-server`. If it says the file does not exist, install Cinevia again ([[install-script]]).
- **"Main process exited, status=1/FAILURE":** only says that it stopped; the reason stands in the lines before: `journalctl -u cinevia-server -n 50`. Usual causes: [[service-does-not-start]].

## linux-disk-messages | Linux messages about disks and shares
? You are in emergency mode after editing fstab | wrong fs type, bad superblock | mount error(13): Permission denied | ENOSPC file watchers reached
@ Observer.swift:12-229; general Linux
- **"You are in emergency mode"** after a change to `/etc/fstab`: log in at screen and keyboard, `sudo mount -o remount,rw /`, `sudo nano /etc/fstab`, put `#` before the new line, save, `sudo reboot`. Without a screen: put the SD card into another Linux computer and change `etc/fstab` there. Then enter the line again with `nofail` ([[mount-disk]]).
- **"wrong fs type, bad option, bad superblock":** `lsblk -f` shows the real file system; enter exactly that and mount the partition (`sda1`), not the disk (`sda`). NTFS: `ntfs3`; exFAT: `sudo apt install exfatprogs`. If it is right, `sudo dmesg | tail` names the reason; do not format, that deletes everything.
- **"mount error(13): Permission denied"** (SMB share): user or password is not accepted. Check the credentials file (`username=`, `password=`, no spaces around `=`), whether this user may open the share on the NAS, and try `vers=3.0` ([[network-share]]).
- **"ENOSPC … file watchers"** or "folders not observable": harmless, the disk is not full. New films then appear up to 10 minutes later instead of at once. To raise the limit: `echo fs.inotify.max_user_watches=524288 | sudo tee /etc/sysctl.d/60-watches.conf && sudo sysctl --system`.
