<p align="center">
  <img src="public/aquarius-editor-icon.png" width="96" alt="Aquarius Editor" />
</p>

<h1 align="center">Aquarius Editor</h1>

<p align="center"><strong>The professional editing app of AquariusOS.</strong></p>

<p align="center"><sub>Based on <a href="https://github.com/0xsline/OpenChatCut">OpenChatCut</a> · AGPL-3.0-or-later</sub></p>

---

## What this is, in plain words

Aquarius Editor is a **video editing app**. It has the things you'd expect from an editor —
a media pool, a preview window, a multitrack timeline, effects, titles, audio — and one
thing most editors don't: **you can talk to it.** An AI agent sits in the left-hand panel
and can actually do the editing work: cut clips, add transitions, build motion graphics,
generate captions, export the finished file. Everything it does lands on a real timeline
that you can then adjust by hand. Nothing is a black box.

It runs **on your own machine**. Your footage does not get uploaded anywhere. The
transcription, the analysis and the rendering all happen locally, and the app only reaches
the internet if you specifically ask it to use a cloud AI provider and give it a key.

**Aquarius Editor is the editing app for AquariusOS** — Royce's custom Linux operating system.
Linux is its home; the Mac is where it gets built and tested day to day. Same code, both
places.

## Making graphics by describing them (Hyperframes)

Open the **Hyperframes** tab in the Library, type something like *"a lower third with a
name and title"*, and press Enter. A few seconds later you have a real motion-graphics
clip: previewable, scrubbable, exportable, and draggable onto the timeline. You can also
right-click an empty spot on the timeline, choose **Hyperframes…**, and the finished clip
drops itself in at exactly that point.

### The model sets itself up

Generation needs a language model. **You do not have to find one.** The first time you open
the app with nothing configured, it downloads its own — a 2.3 GB
[Qwen3-4B-Instruct-2507](https://huggingface.co/Qwen/Qwen3-4B-Instruct-2507) file, Apache
licensed — in the background, and the Hyperframes tab shows you how far along it is:

> Setting up the built-in graphics model (2.5 GB) — 43%

You can keep working the whole time; nothing waits on it. When it finishes, graphics
generate with no account, no API key and no internet, entirely on your machine, through
[llama.cpp](https://github.com/ggerganov/llama.cpp) — using your GPU where it can (Metal on
Mac, CUDA or Vulkan on Linux and Windows) and your CPU where it can't.

Two buttons are on that card at all times: **Pause**, which stops the download and keeps
everything already fetched, and **Use your own model instead**, which swaps it for the
provider card described below. If you press **Not now**, the app remembers and never starts
the download by itself again — the button stays if you change your mind.

Why a download and not something already inside the installer? The file is 2.3 GB, and
GitHub will not host a release file of 2 GB or more, so an installer carrying it could
never be published. Downloading it separately has no such limit, and it keeps the installer
itself at about 1.5 GB.

### Connecting your own model instead

If you would rather use a model you already pay for, or one you run yourself, the card
offers two kinds of option:

- a **cloud provider** (Anthropic, OpenAI, Google, and others), which needs an API key, or
- a **local runtime** you already run yourself ([Ollama](https://ollama.com) or
  [LM Studio](https://lmstudio.ai)), which needs no key, no account and no internet.

Your API key is stored on this machine and is never sent anywhere except to the provider
you chose. You can change or clear it later in Settings. A provider you connect always
wins: the built-in model is the floor, never a ceiling, and connecting a larger model
usually follows a complicated brief more closely.

### If graphics stop working

If the download fails, the tab says why and offers to try again — nothing is kept from a
failed attempt, so retrying is always safe. If the model you connected stops answering, or
a local model file is damaged, the tab says so in plain words and offers you the provider
card as a way out. It never silently does nothing.

## Where it came from, and what that means

Aquarius Editor is a **fork** of an open-source project called
[OpenChatCut](https://github.com/0xsline/OpenChatCut). A fork means we took a copy of
someone else's finished, working code and started making it our own. We did not write the
editing engine from scratch — they did, and they deserve the credit.

What we change is everything around it: the app is now fully in English, it wears the
AquariusOS look, its keyboard shortcuts match Final Cut Pro, and it is packaged and named
as Aquarius Editor.

**The licence matters and is not optional.** OpenChatCut is released under the
**AGPL-3.0-or-later**, and so is Aquarius Editor. In practice that means three things:

1. Aquarius Editor stays **open source**. We can never close the source of this app.
2. If we hand anyone a built copy of the app — shipping it inside AquariusOS counts — the
   **source code has to be publicly available** too.
3. The `LICENSE` file in this folder is the actual legal text. **Never delete or edit it.**

Everything in this repo is free to build on and free to ship. It just has to stay open.

---

## Running it while you work

There are two machines this app can run on.

**AquariusOS is the workbench now.** That is the whole point: AquariusOS is the operating
system Aquarius Editor ships on, so what you see there is exactly what everybody else will
see. The Mac still works and is a useful second opinion, but it is no longer the main one.

### Setting up a machine for the first time

Go into the project folder. On AquariusOS that is:

```bash
cd "/run/media/system/Internal Drive/Workflow/Branches/Apps/AquariusOS/aquarius-editor"
```

Then install the app's dependencies. This takes a few minutes and only has to be done once
per machine:

```bash
npm install
```

That is all. Two awkward things used to make this fail, and the repo now handles both for
you — you do not have to do anything, but here is what they were, so the fixes don't look
mysterious:

- A piece of Microsoft's machine-learning library ships a broken shopping list on Linux: it
  asks for *Windows* files out of a *Linux* package, and the download gives up. A file
  called `.npmrc` in this folder tells it to skip that download. Nothing is lost — that
  part was never used in any version of the app we have released.
- Electron — the thing that turns this from a web page into a real application window —
  stopped fetching its own program file. `npm run desktop:dev` now fetches it for you the
  first time, and skips it instantly afterwards.

On the **Mac** there is one extra line, needed in every new Terminal window, because Node 24
isn't the Mac's default:

```bash
export PATH="/opt/homebrew/opt/node@24/bin:$PATH"
```

Now pick one of these two.

### The app in a browser tab — `npm run dev`

```bash
npm run dev
```

Wait for it to print a web address, then open **http://localhost:5199** in your browser.
This is the fastest way to see a change: edit a file, save it, and the browser updates on
its own within a second or two. Press `Ctrl+C` in the terminal to stop it.

### The real desktop app — `npm run desktop:dev`

```bash
npm run desktop:dev
```

This opens Aquarius Editor as a real application window with its own icon. Use this when
you are checking anything that only exists in the desktop app: the window's title bar and
its minimize / maximize / close buttons, the app icon, or reading and writing files on
disk. It takes a bit longer to start than the browser version. Close the window, or press
`Ctrl+C`, to stop it.

> **One catch worth knowing.** `npm run desktop:dev` only rebuilds the *outer* program, not
> the app's screens. If you have changed anything you can see, run `npm run build` first,
> or you will be looking at whatever the screens looked like the last time somebody built
> them — which can be an old version, quietly.

> **On the Mac only: never run `npm install` in this folder.** There, `node_modules` is a
> symlink pointing outside iCloud on purpose, so iCloud doesn't try to sync a hundred
> thousand dependency files, and `npm install` would replace that symlink with a real
> folder. On AquariusOS there is no iCloud and no symlink, and `npm install` is exactly the
> right thing to run.

### Checking that nothing broke

```bash
npm test
```

This runs the project's full check suite — several hundred small tests. It is the contract:
if it passes, the change is safe. You can also run one area at a time, which is much
faster, for example:

```bash
npm run verify:desktop-update     # the update system
npm run verify:i18n               # the English/Chinese text
npm run verify:shortcuts          # the keyboard layout
```

---

## Building the Linux version

Linux is where this app actually lives. The Linux build produces an **AppImage** — a single
file that a Linux user can download, mark as runnable, and double-click. No installer, no
package manager, no dependencies to chase.

The command that builds it is:

```bash
npm run desktop:dist:linux
```

**But do not expect that to work from the Mac.** Building a Linux app on a Mac means
packaging binaries for a machine you aren't on; parts of it (the video renderer, the AI
runtime) ship as platform-specific native code and will not come out right. Cross-building
from macOS is not a supported path and never has been.

The real way this gets built is **on a Linux machine, automatically, by GitHub Actions** —
exactly the same pattern the AquariusOS image itself uses: push a change, a Linux machine
in the cloud builds it, and a finished AppImage comes out the other side. The workflow for
that already exists at `.github/workflows/desktop.yml` and is inherited from upstream.

The repo's home is **https://github.com/stoneharborent/aquarius-editor** — public, as the
AGPL requires the moment built copies get handed out. CI there runs only on `v*` tags or a
manual dispatch, so nothing builds until a release is deliberately cut; testing then moves
to real hardware (the Xbox Ally, the 5090 build) running AquariusOS.

That repo's **Issues** are also the app's feedback channel — the in-app GitHub button on the
project dashboard opens it.

---

## How Aquarius Editor updates itself

Aquarius Editor keeps itself up to date from **its own GitHub releases**, so you don't have
to wait for a whole new AquariusOS to get a new editor.

It never updates behind your back. The app looks for a newer version, and if it finds one it
shows a small notice. Nothing is downloaded until you click. Nothing is installed until you
click again. If you ignore it, nothing happens.

There are three ways this plays out, depending on how the app got onto the machine.

### 1. A normal Windows or Linux install

This is a copy you downloaded and installed yourself — the Windows installer, or the Linux
`.AppImage` file you double-click.

1. The app notices there's a newer version and says so.
2. You click **Download update**. A progress percentage appears.
3. When it finishes, the button becomes **Restart and install**.
4. You click it, the app closes, replaces itself, and reopens on the new version.

The old copy is gone at that point — this really is the same program overwriting itself.

### 2. On AquariusOS (the "overlay" way)

AquariusOS is deliberately built so that the operating system **cannot be edited while it's
running**. That's what makes it hard to break: nothing can quietly corrupt it, and you can
always roll the whole system back. Aquarius Editor is baked into that sealed part of the
system, which means it physically cannot overwrite itself the way it does on Windows.

So on AquariusOS it does something different: it installs the new version **next to** the
sealed one, in your own home folder, and the system starts using that instead.

Think of it like a shelf:

- The **sealed copy** that came with your AquariusOS is on the bottom shelf. It never
  changes and it never breaks.
- Each **updated copy** is placed on the shelf above it, in
  `~/.local/share/aquarius/aquarius-editor/versions/`.
- A pointer called `current` says which one to use. When you launch Aquarius Editor, the
  system checks that pointer first, and falls back to the sealed copy if there isn't one.

What actually happens when you accept an update:

1. It downloads the Linux version of the new release, showing a percentage as it goes.
2. It downloads the release's checksum file — a short list of fingerprints published
   alongside the release — and checks the download against it. **If the fingerprint doesn't
   match, the update is thrown away and nothing changes.** That's the protection against a
   half-finished download or a file that got tampered with in transit.
3. It unpacks the new version into your home folder.
4. It moves the `current` pointer to the new version in one instant step. There is no moment
   where the pointer is pointing at nothing.
5. It deletes older copies, keeping only the one now in use. Each copy is about 2 GB, so this
   matters on a handheld.
6. It offers to restart. Restarting goes back through the system's own launcher, which reads
   the pointer and opens the new version.

If anything at all goes wrong in the middle of that — the network drops, the disk fills up,
the fingerprint doesn't match — the half-finished work is deleted and the pointer is left
exactly where it was. **The sealed copy that shipped with the OS is always still there, and
it is always the fallback.** In the worst case you're running the version you already had.

### 3. On the Mac

Mac builds of Aquarius Editor aren't signed with an Apple developer certificate, and macOS
refuses to let an unsigned app replace itself. So on the Mac the notice offers **View
release** instead, which opens the releases page in your browser. You download the new
version and drag it over the old one yourself, the same as any other Mac app.

### The four settings that control all of this

The update system is switched on in four separate files, and they have to agree with each
other. Changing one without the others produces a build that either can't see updates or can
see them but can't install them. Each file names the other three in a comment:

| File | What it holds |
|---|---|
| `config/electron-builder.config.mjs` | `publish` — which GitHub repo releases go to |
| `src/ui/upstreamUpdate.ts` | `RELEASE_FEED` — where the app looks for new versions |
| `desktop/update-service.ts` | `DESKTOP_UPDATE_FEED_CONFIGURED` — the master on/off switch |
| `.github/workflows/desktop.yml` | the `latest-*.yml` and `.blockmap` files a release must contain |

The AquariusOS overlay logic lives on its own in `desktop/overlay-update.ts`, and
`npm run verify:desktop-update` checks all of it.

### Cutting a release

Updates only appear once a release actually exists on GitHub. That is a deliberate,
manual act:

1. Bump the version in `package.json` and add a `CHANGELOG.md` entry.
2. Commit, tag it `v<version>` (the tag must match `package.json` exactly — CI refuses
   otherwise), and push the tag.
3. Run the **desktop** workflow in GitHub Actions against that tag. It builds all four
   installers, smoke-tests each one, creates a draft release, verifies every uploaded file's
   fingerprint, and only then makes the release public.

Existing installs see it on their next check.

---

## Where things live

| Folder | What's in it |
|---|---|
| `src/` | The app you see — the editor UI, the timeline, the media library. |
| `server/` | The local background service: media processing, transcription, AI provider calls. |
| `desktop/` | The Electron wrapper that turns the web app into a real desktop app. |
| `config/` | Build settings, including `electron-builder.config.mjs` — how the app is packaged. |
| `assets/branding/` | The app icons, and `render-icons.mjs`, the script that generates them. |
| `remotion/` | The rendering engine used for preview and final export. |
| `shared/` | Code used by more than one of the above. |
| `docs/` | Notes about how specific parts work. |
| `CLAUDE.md` | The rules any AI agent working in this repo must follow. Read it first. |

### The icons

Every icon — the Mac `.icns`, the Windows `.ico`, the Linux PNGs, the browser tab icon — is
generated from one source: the Aquarius Editor mark at
`assets/branding/aquarius-editor.svg`, a finished 1024×1024 master with its own plate
already drawn in. Never edit an icon file by hand; they get overwritten. To
regenerate them all after the mark changes:

```bash
export PATH="/opt/homebrew/opt/node@24/bin:$PATH"
node assets/branding/render-icons.mjs
```

---

## Credit

Aquarius Editor is built on **[OpenChatCut](https://github.com/0xsline/OpenChatCut)** by
0xsline and its contributors, used and redistributed under the **GNU Affero General Public
License, version 3 or later**. The full licence text is in [`LICENSE`](LICENSE). The
upstream release history is preserved in [`CHANGELOG.md`](CHANGELOG.md).
