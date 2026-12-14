---
title: "I made a macOS app to get screenshots into AI chats faster"
description: "Handoff is a macOS menu bar app that takes over Cmd + Shift + 4 and holds throwaway screenshots on a corner Shelf until you drag them into AI chats."
date: 2026-12-02
---

I work with a few agents all day. Claude Code in a terminal, ChatGPT and Claude on the web, and T3 Code. I take screenshots many times a day to give them context, like a UI I want changed, a tweet I want a reply to or an email I need to answer.

macOS makes this slow. It saves the screenshot as a file and shows a thumbnail in the corner for a few seconds. If I switch to the agent in time, I can drag the thumbnail in. If I miss it, I'm in the file picker looking for the file. When one message needs a few screenshots, it takes even longer. I don't need them afterwards, but they pile up as files anyway.

So I made [Handoff](https://github.com/Saikomantisu/handoff). CleanShot X already has an overlay that keeps screenshots on screen, and Handoff is a copy of just that one feature. I built it anyway.

It's a menu bar app that takes over Cmd + Shift + 4, so there's no new shortcut to learn. You select an area with the usual crosshair and the screenshot goes onto a small stack in the bottom right corner. I call it the Shelf. This is what it does.

- It stays until you use it, so there's no timer to race.
- You can take a few screenshots and drag them all into the agent in one go.
- It hides once the agent accepts the drop.
- If the agent doesn't accept the drop, it stays.
- The newest screenshot is also on the clipboard, so a single one can just be pasted.
- Clicking a screenshot opens it in Preview, where you can circle the part you mean with Markup. The Shelf picks up the saved version.
- If I need an earlier screenshot again, the menu bar icon brings back the earlier ones, dimmed. You can still drag them.

The screenshots are throwaway, so Handoff treats them that way.

- They go to a temporary folder, never the Desktop.
- It keeps the last ten.
- It deletes anything older than a day.
- File names are timestamps with no spaces, so a path dropped into a terminal doesn't need escaping.

For the capture it runs `screencapture -i`, so the crosshair, Space for window mode and Esc to cancel all work like they always did. The hotkey goes through Carbon, which doesn't need Accessibility permission.

The drag had to be AppKit instead of SwiftUI. Only AppKit's drag session tells you whether the target accepted the drop, and that decides if the Shelf hides. The screenshots go out as file URLs, so terminals get the paths and browsers get the files.

The Shelf rules, like selection, used shots and cleanup, are in their own Swift package with tests. You can run them with `cd ShelfModel && swift test`.

macOS binds Cmd + Shift + 4 to its own screenshot tool, so that has to be off before Handoff can use it. On first launch, you do this.

- Allow Screen Recording when macOS asks.
- Turn off the macOS Cmd + Shift + 4 shortcut. Handoff shows a window with a button that opens the right Settings pane. Under Keyboard Shortcuts and Screenshots, turn off "Save picture of selected area as a file". Cmd + Shift + 3 and 5 keep working.
- Handoff adds itself to Login Items, so Cmd + Shift + 4 works after a restart.

To build it you need macOS 26 and Xcode 26.

```sh
git clone https://github.com/Saikomantisu/handoff.git
cd handoff
xcodebuild -project Handoff.xcodeproj -scheme Handoff -configuration Release -derivedDataPath build build
cp -R build/Build/Products/Release/Handoff.app /Applications/
open /Applications/Handoff.app
```

Copy it to Applications before you open it the first time, because it adds itself to Login Items from wherever it first runs. It's ad-hoc signed, so macOS may ask for Screen Recording permission again after every rebuild.
