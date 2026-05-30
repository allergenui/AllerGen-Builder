# AllerGen Builder V6 — Review Workflow with Allergen Notes

Open `index.html` in a browser.

## What this version improves

- Fixed the broken import/sample navigation issue where the builder tried to open a non-existent `menu` view.
- Added drag-and-drop JSON import directly on the Setup screen.
- Added browser auto-save, plus a **Restore Auto-Save** button.
- Added **Save Project** so you can download a reusable builder project JSON before exporting the guest website.
- Added faster review buttons:
  - **Next Needs Review** opens the next unfinished item immediately.
  - **Show Needs Review** filters to unfinished/problem items.
  - **Clear Filters** resets the review view.
- Improved the “Needs Review” logic so missing allergen statuses still count as needing review, even if the item was accidentally checked as reviewed.
- Added editor keyboard shortcuts:
  - `Ctrl/Command + S` saves the open item.
  - `Esc` closes the editor.
- Added stronger visual labels for item cards: **Needs Review** and **Ready**.
- Added more polished hover/focus states and better mobile button behavior.
- Added reduced-motion and reduced-transparency support for smoother performance on weaker devices.


- Added editable per-allergen chef-review notes inside the item Edit function.
- Builder now imports `allergenNotes` from Intake files and preserves them in saved Builder project files.
- Review Menu search and the “Has Notes” filter now include both general item notes and per-allergen reasoning notes.
- Status chips show when an individual allergen has a note attached.

## Workflow

1. Open `index.html`.
2. Import or drag in an AllerGen Intake JSON file.
3. Go to **Review Dashboard** to check section/item totals.
4. Go to **Review Menu** and use **Next Needs Review** while sitting with the chef/manager.
5. Edit statuses, notes, and reviewed checkboxes as needed.
6. Use **Save Project** if you want to keep an editable project copy.
7. Check **Guest Preview**.
8. Use **Export Checklist**.
9. Export the final guest-facing website ZIP.

## Important note

The restaurant is responsible for verifying all allergen information before sharing the exported guest website with guests.
