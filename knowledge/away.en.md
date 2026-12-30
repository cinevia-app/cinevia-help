## away | Watching away from home
? Can I watch away from home? | remote access | access from the internet | on holiday | mobile data | How do I get at my films from a hotel or on the road? | I am already on holiday and did not set anything up
@ docs/remote-access.md, CHANGELOG 2.2.0
> {{repo}}/blob/main/docs/remote-access.md
**Yes, from server {{awayServer}} and app {{remoteApp}}**, directly from your server, without a detour through anyone else. Off by default. If `latest_version` shows older versions, only the way by VPN is available today ([[vpn]]).

1. Browser: "Pair", **Access from the internet**, switch on. The server opens a second port, usually **48443**, for watching only.
2. Router: forward TCP port 48443 to the server ([[port-forward]]).
3. "Test access" checks from outside whether it arrives.
4. Enter your address, best a DynDNS name.
5. **Invite a device away from home:** a link for one device, 7 days ([[invite]]). **Your own devices need no invitation:** tick "Also away" under "My devices" and open Cinevia on the device once at home.

The app changes between home and away by itself. No forward possible: [[ds-lite]]. How good it looks: [[away-bandwidth]].

**Already away and nothing prepared?** Then your films cannot be reached from there, whatever their quality. Someone at home would have to switch the access on, or an existing VPN to your home network helps ([[vpn]]).

## port-forward | Port forwarding on the FRITZ!Box and other routers
? Which port forwarding do I need on the FRITZ!Box? | open port in router | port 48443 | UniFi
@ docs/remote-access.md
> {{repo}}/blob/main/docs/remote-access.md
**Forward only TCP 48443 to the Cinevia server. Never port 8443**, which is for administration at home.

**FRITZ!Box:** Internet, Permit Access, tab "Port Sharing", "Add Device for Sharing", choose the server, "New Sharing", "Port Sharing": application "Other application", name Cinevia, protocol TCP, port to device 48443 through 48443, port externally 48443, "Enable sharing", OK. Assign the server "always the same IPv4 address" under Home Network, Network.

**UniFi:** Settings, Policy Engine, Port Forwarding: external port 48443, address and port of the server, TCP. **Others:** look for "port forwarding", "virtual server" or "NAT".

As the address, a name that follows the changing IP: at the FRITZ!Box MyFRITZ! or DynDNS. Then in Cinevia "Test access".

## ds-lite | DS-Lite and CGNAT
? My provider uses DS-Lite or CGNAT, what now? | no public IPv4 address | port forward does not work
@ docs/remote-access.md
Then you share an IPv4 address with others, and a forward cannot arrive. Signs: the router shows a DS-Lite tunnel, or another internet address than a "what is my IP" page.

1. **Ask the provider** for a public IPv4 address or "dual stack"; some give it free on request, some only in certain contracts.
2. **IPv6:** works if both sides have it. Open the port for the IPv6 address of the server in the router and use a name that leads to it. There is only the invitation link then, no code, and the test does not cover it.
3. **A VPN that needs no forward,** such as Tailscale ([[vpn]]).

If your router is behind another router, the outer one must forward to the inner one.

## vpn | VPN, Tailscale, WireGuard
? Does it work through VPN, Tailscale or WireGuard? | FRITZ!Box VPN | without port forwarding | Do I need port forwarding with a VPN?
@ docs/remote-access.md (WireGuard); Tailscale not tested by us
Yes. With a VPN the device is as if at home, and you need no forward to Cinevia and no invitation; it also works with older server versions.

- **WireGuard,** built into many routers, for example the FRITZ!Box (Internet, Permit Access, VPN): set up the connection, install the WireGuard app on the iPhone, scan the QR code. Your router must be reachable from outside, so with DS-Lite or CGNAT it usually does not work.
- **Tailscale:** install it on the server and the device (there is an app for Apple TV too); helps with DS-Lite. We have not tested it ourselves.

Pair the device at home first. If the app does not find the server away from home, enter the address by hand ([[app-does-not-find-server]]), with Tailscale the one beginning with 100. The upload of your line limits the quality here too.

## travel-server | Taking the server along: motorhome, boat, holiday home
? We take the Pi in the motorhome with its own router and no internet, will it work? | camper without internet | other router, pairing stays | own Apple TV in the holiday flat
@ SECURITY.md:19-27, docs/operations.md:521, Invitations.swift:51-88
**With the server along, no internet is needed,** only a router or Wi-Fi of its own. The pairing hangs on the server's key, not on the address, so it survives another router. If the app does not find the server: "Connect Server …" and type its address. Posters and descriptions fetched at home are on the server; browse the library once before leaving. New films get their data when there is internet again. We have not tested a whole journey.

**The server stays at home, an Apple TV is in the holiday flat:** switch on access from the internet ([[away]]) and, before you take it along, tick "Also away" for this Apple TV under "My devices" and open Cinevia on it once at home. Then it works there by itself, with the same profile and progress. Is it already in the flat? Then invite it with a link ([[invite]]) and choose your own profile.

**From an office or hotel network** the access can be blocked, because it uses an unusual port; then try the mobile network or a VPN ([[vpn]]).

## away-bandwidth | Bandwidth away from home
? What bandwidth do I need away from home? | upload speed | data volume | quality away from home | slow internet on the road, no transcoding
@ docs/remote-access.md
**Both ends count: the upload of your line at home, and the network where you are.** The slower one decides. The film comes in the original; it is not made smaller.

- DVD: about 5 to 10 Mbit/s; typical Blu-ray: 20 to 35 Mbit/s; 4K disc: often more than 60 Mbit/s.
- On mobile data, a Blu-ray uses about 12 GB per hour.

With an upload of 10 Mbit/s only DVDs and small files run; with 40 Mbit/s Blu-rays. `"awayMbits"` in the configuration limits the use to, say, 80 % of your upload, so the rest of the household is not slowed down. There is no smaller version of a film for being away. Too slow at your holiday place or at home? The film then stops to load. Way out: copy the film files onto the device before you leave; the app itself has no download button ([[offline]]).

## away-security | Is access from the internet safe?
? Is access from the internet safe? | open port risk | hacking | security of remote access | Can someone on the internet reach my server? | check whether it is exposed
@ SECURITY.md:87-100, docs/remote-access.md
Every open port is a contact surface; that is why it is off by default. What protects you:

- **Own port only for watching:** no setup, administration, pairing, MCP or web interface there.
- **Only invited devices:** each invitation works once, for one device, and expires. Whoever is not invited gets nothing, not even titles.
- **Encrypted** with TLS; the app checks the key of your server and refuses a wrong one.
- **"End access"** stops a device at once, also in the middle of a film.
- Limits against trying out, and a log of access.

What you should do: never forward 8443, install updates, send an invitation only to the person it is for. No independent security audit has taken place. If you prefer no open port, use a VPN ([[vpn]]).

**Is my server reachable from outside right now?** Look in the router under port forwarding: without a forward (and without an opening for IPv6) nothing gets in from the internet. A forward to 48443 is for watching away; one to **8443 should be deleted**. After the installation alone, nothing is open.

