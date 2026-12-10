# 📜 Changelog

## 4.2.2

### ✨ New
- **Likely parties:** players who were in the same party in one of your recent matches are tagged as "Likely duo/trio" in Live Match, so you can spot premade groups even when presence data is unavailable

### ⚡ Performance
- **Denser Live Match:** tighter spacing so the full lobby fits without scrolling at default window size

## 4.2.1

### ⚡ Performance
- Spectre now frees up memory while it's minimized or hidden in the tray, and goes back to normal when you open it again

### 🛠️ Fixes
- **New bundles in the Store:** when a bundle comes out before Spectre's skin data has it, items now show their type (weapon skin, gun buddy, spray…) and price instead of "...". Names can be added remotely, so they appear without waiting for an app update, and pictures fill in automatically once the skin data catches up

## 4.2.0

### ✨ New
- **Live updates:** friends, their status, friend requests and chat now update the moment they change, straight from the Riot Client, instead of waiting for the next refresh. If the Riot Client restarts, Spectre reconnects on its own
- **Smoother page switches:** pages now cross-fade into each other (skipped when reduced motion is on)

### ⚡ Performance
- Game data (agents, maps, skins and so on) is saved on disk and only downloaded again when VALORANT updates, so startup is faster and uses less data
- Downloads are compressed, and pages that need the same data now share one copy and one request
- Spectre does much less background work: refreshes are merged, they slow down while live updates are connected, and they pause when the window isn't in focus
- Saving settings and data no longer blocks the app, and an interrupted save can't leave a broken file behind

### 🛠️ Fixes
- "What's new" now shows a new release as soon as the update button appears, without restarting Spectre

## 4.1.0

### ⚡ Performance
- **Faster, lighter app:** the interface was rebuilt on a leaner framework. It looks the same, but the app is about a quarter smaller and reacts to clicks roughly 3x faster
- Pages that refresh in the background (Live Match, Friends, Home) now update only what changed, so lists keep their scroll, focus and hover while new data comes in
- Switching pages stutters noticeably less

### 🛠️ Fixes
- Strategy image exports always use the map, strategy and step that were selected when you started the export
- Switching sections or tabs in Notes no longer carries a half-typed entry over
- A player's scout or skins panel in Live Match stays on that player when the roster order changes
- Friend log days are grouped by date, so events from different years no longer share a heading
- Saved theme preferences are applied as soon as the app starts

## 4.0.2

### 🗑️ Removed
- **Experimental tools:** Rank Editor, Profile, Premier and Status are gone, along with the Settings → Experimental tab. They rewrote your Riot presence, which goes against Riot's terms and can put your account at risk
- **"Show that I use Spectre":** Spectre no longer adds its marker to your Riot presence. It now never changes your presence at all; other players running older versions can still show the Spectre badge
- The Loadout page's **Profile** button, which opened the removed Profile editor

## 4.0.1

### 🛠️ Fixes
- Live and other pages no longer show loading placeholders every time you open them when VALORANT is closed or Riot did not answer; they retry quietly in the background instead

## 4.0.0

### ✨ New
- **Announcements:** news and important notices now pop up once when you start Spectre, so you never miss them

### ⚡ Performance
- Switching tabs no longer reloads pages: a page you've already opened keeps its data and refreshes quietly in the background, with no loading flash
- Home, Progression and Discord now load in the background at startup like every other page, so they're ready the first time you open them
- Smoother scrolling: wheel scrolling is animated, page content is drawn on the GPU, images decode in the background, and long lists skip rows that are off screen

## 3.5.0

### ✨ New
- Home: the Friends panel now lists offline friends under the online ones, most recently seen first, with how long ago they were last on

## 3.1.0

### ✨ New
- **New Home:** a hero with your rank, peak, level and session, plus Today's shop and a Friends panel, in the same top-dock glass look
- **Playbook upgrades:** utility now draws to scale (smokes, mollies, slows, reveals, walls and lines), walls and lines can be aimed, the map rotates 90°, and callout labels can be turned on
- **Playbook:** picking an agent shows its abilities right under the agent grid, ready to drag; Ctrl+D duplicates and the arrow keys nudge the selected item
- **Share cards:** every match row has a share button that copies a 1200×630 card for Discord (saved to Pictures\Spectre if copying fails)
- **Match MVP / Team MVP** tags in your own and looked-up match history
- **Session summary:** a Windows notification with games, W/L and net RR when you close VALORANT (Settings → General)
- **Two new themes:** Minty Jamun (purple grapes and mint) and Musashi (black-and-white ink with flat black surfaces)
- **Remembers your place:** start on the page you left, and keep your match history queue and Weapons filters

### ⚡ Performance
- Background animations draw far fewer frames and pause when Spectre is hidden, minimized or in the background, cutting idle CPU and GPU use roughly in half
- Live data stops polling while the window is hidden and refreshes as soon as you come back

## 3.0.9

### 🛠️ Fixes
- Lobby & Party: **Cancel search** now appears as soon as the queue starts, and the button can no longer spin forever
- Lobby & Party: a warning shows when Spectre can't read your party, instead of quietly showing old information
- Skin changer: picking a skin or a variant now equips the highest level you own, instead of level 1

## 3.0.8

### 🛠️ Fixes
- Lobby & Party: Competitive is back in the mode picker, along with every other mode Riot has switched on
- A mode Riot refuses now shows a plain message instead of "403 The selected queue is disabled"
- Discord: the Rich Presence switch now turns on and off properly

## 3.0.7

### ✨ New
- **Languages:** pick Chinese, Russian, Hindi, Japanese, Korean, French, Spanish, German or Portuguese in Settings → Appearance. Menus, titles and buttons are translated; longer descriptions and game content stay in English for now
- **Store wishlist:** press the heart on any skin in Weapons and Spectre sends a Windows notification when it reaches your daily offers, Night Market or a featured bundle
- **Lobby read:** Live Match shows which team is ranked higher, the premades on each side, the highest rank, and low-level accounts at Platinum or above
- **This session:** a Home tile with your net RR, wins, losses and streak for the current sitting

### 🛠️ Fixes
- Screen readers now get proper labels for the window buttons, dock, search, switches and note ratings

## 3.0.6

### 🛠️ Fixes
- Match History: RR change is now correct on games where you ranked up or down (a promotion no longer shows as a big RR loss, a derank as a big gain)
- Friends: people who are offline no longer show as "Playing League of Legends" under Elsewhere
- Minimizing keeps Spectre on the taskbar and closing sends it to the hidden tray icons; this update puts both back on these defaults once

## 3.0.5

### 🪟 Windows
- Spectre now starts with Windows by default, straight into the hidden tray icons
- Closing Spectre keeps it running in the tray (new Close to tray setting, on by default); use Quit in the tray menu to exit

### 🛠️ Fixes
- Changing game mode in Lobby & Party no longer fails with "404 resource not found"
- Feed no longer logs fake adds and removals when you switch Riot accounts
- Lookup: your note no longer covers the act history on smaller windows
- Your party card on Live Match no longer spills past its edge

## 3.0.4

### 🛠️ Fixes
- Quick search (Ctrl+K) no longer squashes its search bar and footer

## 3.0.3

### 🛠️ Updates
- In-app updates now install with just a progress bar and reopen Spectre, without the "an older version is installed" setup page (from the next update on)
- The updater always offers the highest version, never an older release

## 3.0.2

### ⚡ Instant switching
- Every page loads in the background after launch, so switching tabs no longer freezes

### 🎨 Themes and motion
- New aesthetic themes: Frutiger Aero (with floating bubbles), Vaporwave, Y2K Chrome and Lo-fi
- The background glows are brighter and move more, still smooth and paused while minimized

## 3.0.1

### ⚡ Smoother
- Switching between tabs like Live and Playbook no longer freezes
- A new slow-moving background that stays smooth, and pauses while Spectre is minimized

### 👥 Parties
- Premade groups are detected for every player in your match and marked Duo, Trio, 4-stack or 5-stack, each in its own colour
- With streamer mode on, your own name and your friends' names in your party now show instead of "Hidden player"

### ✨ Polish
- A cleaner Home page: long names fit, and Recent form fills its card
- Weapons no longer sit on a coloured blob; they get a soft shadow and a thin rarity-colour edge

## 3.0.0

### ✨ A brand-new look
- A floating top dock replaces the sidebar: Home, Live, Career, Squad, Arsenal and Playbook, each with its own tabs
- Ctrl+K opens a quick search to jump to any page
- Every page is redesigned, with smoother, lighter animations and a Reduce motion setting
- Renamed pages: Matches, Feed, Lookup, Store, What's new and Feedback

### 🧪 Experimental
- Rank Editor, Profile, Premier and Status moved to Settings → Experimental, off by default
- Resetting overrides now restores your real profile status right away instead of leaving it stuck

### 🛠️ Fixes
- Light theme text is easier to read
- Clocks and store timers pause when hidden and no longer drift
- Fixed an invisible layer that could block clicks after closing quick search

### ⚙️ Under the hood
- The app's backend is rewritten in Rust on Tauri 2, replacing Electron and Node
- Updating from 2.4.x removes the old Electron install and keeps your settings, notes, playbooks and Launch at login

## 2.4.0

### 📝 Notes
- Notes is now a notebook: sections with their own color and icon, each holding notes, crosshair codes, links and chat snippets
- Everything saves as you type, and Reset notes starts over
- Notes on players still open from Live Match, Friends and scoreboards

### 👤 Activity
- New page: a timeline of friends who added you, removed you or changed their name, with filters, search and Copy ID

### 🛠️ Fixes
- Short player names no longer get cut off in Live Match rows
- The in-game overlay stays fully see-through around its rounded corners

## 2.3.0

### ✨ A cleaner UI
- A completely redesigned look: frosted glass panels over a soft, glowing backdrop that follows your theme
- A clearer, more readable layout with roomier spacing and calmer headings
- SF Pro typography (when it's installed; Inter otherwise)
- Rounder buttons, chips and switches, with smoother motion throughout
- Five new themes: Aurora, Sakura, Abyss, Sunset and Pearl, Spectre's first light theme
- A refreshed theme picker with a live preview of every theme

## 2.2.1

### 🕘 Match history
- Every player in a match is named, with profile and note buttons, like other trackers
- Streamer-mode players in your current match stay hidden everywhere, match histories included

### 🎭 LARP
- Customize no longer refuses cards and titles you don't own (they're presence-only)

### 🔫 Images
- Default skins show the real gun instead of valorant-api's "X" placeholder
- Game modes show their VALORANT icons in Lobby & Party and Live Match
- The Weapons icon is the in-game kill-feed silhouette

### ⬆️ Updates
- **Check for updates** button in Settings → About

### 🛠️ Fixes
- No more "Entitlements token is not ready yet": Spectre waits for the Riot Client and renews its tokens before they expire
- The taskbar, desktop shortcut and Task Manager show Spectre's ghost and name instead of Electron's
- Scout's recent matches and unavailable buddies in Loadout are dimmed as intended

## 2.2.0

### ⬆️ In-app updates
- Spectre checks for new releases and offers a one-click update that downloads, verifies, installs and restarts
- Portable copies get a link to the new download

### 🖥️ Overlay
- Global hotkeys: show / hide (default `Ctrl+Shift+O`) and lock / unlock (default `Ctrl+Shift+L`)
- Click-through mode, so the game gets every click
- Optional auto-show during agent select and matches
- No longer steals focus from the game; settings apply instantly
- Refined rows: colored rank with RR, peak icon, KD for scouted players, team average rank, Deathmatch as one list

### 📜 Patch Notes
- Separate tabs for Spectre and VALORANT notes

### 💡 Suggestions
- New page to send ideas and bug reports straight to the developer

### 🎨 App
- Settings → About shows the real version

## 2.1.0

### 🎯 Live Match
- New player cards with card art, current and peak rank, and Vandal / Phantom skins
- **Scout** side panel for every player once the match starts: rank history, recent performance (KDA, ACS, HS %, KAST, ADR, first bloods), top agents and the last 10 competitive matches
- **Skins** side panel: anyone's card, title, sprays, weapon skins and buddies
- Agent select shows every teammate's rank; scouting opens once the match starts
- **Change skins** during agent select
- Deathmatch splits players across both columns
- Streamer-mode players stay nameless everywhere

### 👥 Lobby & Party
- New tab: party members, invite by Riot ID, invite codes, mode picker, matchmaking, ready and party access

### 🎮 Discord
- Built-in Spectre Discord app: one switch, no setup
- Map art, agent and rank images, new detail options, and a profile preview with sample scenarios

### 🎭 LARP (was Profile Tools)
- Skin Changer removed (use Loadout or Change skins)
- Cards and titles are presence-only, and any of them can be shown

### 🎨 App
- New ghost logo for the sidebar, window, taskbar and installer
- The skin dialog applies right away instead of queueing changes

## 2.0.0

First public release.

### Live
- Dashboard with rank, peak, wallet, daily offers, battle pass and online friends
- Friends, friend requests, party and direct-message chat
- Live Match for agent select and in-game, with an always-on-top overlay
  - Current-act rank, RR and peak rank for every player once the match starts
  - Peaks from before Ascendant (Episodes 1-4) are mapped to today's tiers, so an old Immortal peak no longer shows as Ascendant
  - Streamer-mode players stay nameless; Scout shows their recent competitive form without revealing who they are
  - Agent select shows ranks only for you, friends and party

### Stats
- Progression: battle pass, contracts, account level and RR history
- Loadout with owned-only equipping and saved presets
- Player Search by Riot ID with act history and recent form
- Match History with full scoreboards and round breakdowns
- Player notes and encounters

### Explore
- Shop with bundles, daily offers, accessories and Night Market
- Discord Rich Presence
- Weapons browser with damage falloff and skin previews
- Regional competitive leaderboard

### Profile Tools
- Skin Changer, Rank Editor, Customize, Premier and Status presence editors, with optional auto re-apply

### Tactics
- Strategy board with maps, agents, abilities and drawing tools, plus saved playbooks

### App
- Seven themes, start page, launch at login, minimize to tray and overlay settings
