## profiles | Profiles for the family
? Can everyone in the family have their own profile? | user accounts | several users | separate progress
@ Profiles.swift, protocol/openapi.yaml /profiles
**Yes.** Each profile has its own progress, "Continue Watching" and watchlist, on request an age rating and a PIN. With more than one profile the app asks at the start "Who's watching?"; changing: Settings, **Switch Profile…**.

**For a child,** from server {{kidsServer}} and app {{kidsApp}}: Settings, **Kids** ([[child-profile]]). **Creating** one for an adult has no button in the app or browser yet; it works through the server's interface, also described there. From server 2.3.0 an assistant on your server can prepare it (`prepare_action`), and you confirm in the browser.

## parental-control | Parental control by age rating
? Is there parental control by age rating? | FSK | block films for children | PG, PG-13, MPAA, allow only certain films | PIN | keep my daughter from seeing horror films | only certain films for the kids | viewing times, nothing after 7 pm | screen time
@ AgeRating.swift:29-30,228-380
**Yes.** Levels: 0, 6, 12, 16, 18, the German FSK.

- **Kids area, from server {{kidsServer}} and app {{kidsApp}}, the best way:** each child gets its own view with films for its age, or only what you release. Leaving it takes your parent PIN. Set up in the app: [[child-profile]].
- **Per device, quickest:** in the app on the child's device Settings, **Age Rating**, "Set Up…", set "Highest Rating" to the highest level the child may see (for example 6) and a PIN of 4 to 8 digits.
- **Per profile:** the limit applies wherever the child chooses its profile ([[child-profile]]).

Films above the limit are not shown; opened directly they are locked. With the device limit, "Unlock with PIN" opens a film until the app is restarted. If both are set, the stricter one applies. After 5 wrong PINs the device waits 60 seconds, then longer and longer; a profile is locked for 15 minutes.

The rating is only the German FSK from Wikidata; **American and other ratings (PG, R) are not converted**, and it cannot be entered by hand. In the kids area you can release or hide single films and shows instead. Films without an FSK rating are hidden unless you allow them: in the kids area one by one ("Titles Without a Rating"), on the device with "Show titles without a rating", for a profile with `show_without_fsk`. Check once what is shown before you rely on it. The web interface and other apps are not blocked by the device setting.

**Only certain films:** in the kids area set the child's "Visible" to "Only What I Release", then choose **For Kids** on the page of each film or show. Older versions cannot do that. **Not possible:** blocking by genre (all horror films).

**Viewing times and an amount per day** (nothing after 7 pm, two episodes a day): in the kids area, from server {{timesServer}} and app {{timesApp}} ([[time-rules]]).

## time-rules | Time rules for children
? Can I limit how long my child watches? | screen time | viewing times, nothing after 7 pm | only two episodes a day | bedtime | more time today | movie night
@ protocol/openapi.yaml KidsTimes, KidsTimeViews.swift
**Yes, from server {{timesServer}} and app {{timesApp}},** per child and off by default: in the app Settings, **Kids**, choose the child, **Time Rules**.

- **Per day:** films and episodes, or minutes. **From, Until:** the hours in which watching is allowed. Both separately for school days and the weekend.
- **Never in the middle of a scene:** an episode runs to its end, a film to the end of the chapter, at most 15 minutes longer. The film goes on there the next day.
- **An exception for today:** on the child's device Settings, **For Parents**, parent PIN: 30 more minutes, one more episode, no limit today, or watching together without counting.

It counts over all devices of the child, but only in Cinevia; other apps are not limited. On iPhone, iPad and Mac Apple's Screen Time can do that. Cinevia keeps no list of what the child watched for it, only what is used up today.

**Your own profile on the same device:** with **PIN at Every Start** (Settings, Kids) it opens only with the parent PIN.

Older versions have no time rules. First set up the child: [[child-profile]].

## child-profile | Creating a child's profile
? How do I create a child's profile? | add profile | kids profile | set up the kids area | child cannot leave its profile | release a film for my child
@ protocol/openapi.yaml:1263-1330,6561
**From server {{kidsServer}} and app {{kidsApp}}:** in the app Settings, **Kids**. Enter name and age, choose a parent PIN of 4 to 8 digits, and "Start as … on This Device". The child then sees only the library with titles for its age, no settings. Back for you: the Settings tab, **For Parents**, PIN. The web interface respects it too.

- **Release or hide** a single film or show: **For Kids** on its page. Titles without an age rating are hidden until you go through them: Settings, Kids, **Titles Without a Rating**.
- **New devices** start as the youngest child until somebody chooses another profile with the PIN.
- **Turn off:** Settings, Kids, **Turn Off Kids**; children and releases are kept.

**Older versions:** set the age rating directly on the child's device ([[parental-control]]).

**A plain profile,** also for adults, through the server's interface, on the server machine:

1. `T=$(sudo -u cinevia cinevia-server token create --data /var/lib/cinevia --name profiles --permissions read,maintain | grep -o 'mh1_[A-Za-z0-9_-]*')`
2. `curl -k https://localhost:8443/api/v2/profiles -H "Authorization: Bearer $T" -H "Content-Type: application/json" -d '{"name":"Kids","color":"#33AA55","symbol":"star","fsk":6}'`

In the app the profile then appears under "Who's watching?". The child's profile needs no PIN. Give **every other** profile one (`PATCH /api/v2/profiles/<id>` with `{"pin":"…"}`, 4 to 8 digits), and switch the device back to the child's profile after you have watched: the profile in use stays open without a PIN. Safer on a shared device: the age rating of the device. Afterwards revoke the token: `token list`, `token revoke`.

**From server 2.3.0:** an assistant connected to your server prepares the profile with name and age rating (`prepare_action`) and gives you a link; you confirm it in the browser. The PIN you still set yourself.

## change-profile | Changing or deleting a profile, "Who's watching?"
? The Apple TV asks every time who is watching, can I turn that off? | delete a profile | rename a profile | change the age limit of an existing profile
@ openapi.yaml:1342-1430, Profiles.swift:60-62,117-161, TopShelf.swift:14-105
**"Who's watching?"** appears at every start as soon as there is more than one profile. It cannot be switched off; the Back button closes it and keeps the last profile. If you live alone, delete the extra profile and the question is gone.

A child is changed or deleted in the app: Settings, **Kids** (from app {{kidsApp}}). Otherwise app and browser can only switch profiles. **Changing and deleting** goes through the interface, with a token that has `maintain` ([[permissions]]); `GET $S/profiles` lists the numbers:

```sh
S=https://<name>.local:8443/api/v2; T='Authorization: Bearer <token>'; J='Content-Type: application/json'
curl -sk -X PATCH -H "$T" -H "$J" -d '{"name":"Mia"}' $S/profiles/pro-2    # rename
curl -sk -X PATCH -H "$T" -H "$J" -d '{"fsk":12}' $S/profiles/pro-2        # age limit: 0, 6, 12, 16, 18 or null
curl -sk -X DELETE -H "$T" $S/profiles/pro-2                               # delete, with its progress and watchlist
```

The default profile cannot be deleted; make another one the default first (`{"standard":true}`).

**Posters of adult films on the Apple TV's home screen:** the row there shows the profile used last in the app. Open Cinevia once with the child's profile.

## forgotten-pin | PIN forgotten
? I have forgotten the PIN, what do I do? | reset PIN | parental PIN
@ AgeRating.swift:238, openapi.yaml ProfileChange
**Parent PIN of the kids area:** on the server machine `sudo cinevia-server kids pin <new PIN>`, or in the web interface under "Pair" with an administrator's access.

**PIN of a profile:** it can be replaced on the server. With a token as in [[child-profile]], find the profile's number: `curl -k https://localhost:8443/api/v2/profiles -H "Authorization: Bearer $T"`, then remove the PIN: `curl -k -X PATCH https://localhost:8443/api/v2/profiles/pro-2 -H "Authorization: Bearer $T" -H "Content-Type: application/json" -d '{"pin":null}'`.

**PIN of the age rating on a device:** the app has no reset; every change needs the old PIN. After 5 wrong tries there is a growing pause. The PIN is in the device's keychain, so deleting and reinstalling the app does not reliably remove it. If you cannot remember it, write to {{support}} or `send_feedback`.
