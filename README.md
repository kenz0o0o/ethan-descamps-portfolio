# Ethan Descamps — Mechanical Engineering Portfolio

This repository contains the static public build of Ethan Descamps’s mechanical engineering portfolio.

## GitHub Pages

Publish from the repository root with GitHub Pages. The site uses relative URLs and works when hosted at either a user domain or a repository subpath.

No build step is required. The entry point is `index.html`.

## Change the first landing-page picture

1. Put a portrait JPG or WebP in `site-media`. A 4:5 image at least 1,200 pixels wide works well.
2. Open `project.js`. At the top, set `window.SITE.landingImage` by changing only the quoted path after `landingImage`. For example, use `'site-media/my-photo.jpg'`.
3. Save and refresh the [local preview](http://127.0.0.1:8765/). To start it, open Terminal in this folder and run `python3 -m http.server 8765 --bind 127.0.0.1`.

## Add a project

1. Create a folder under `site-media` for the photos. Open `project.js` and copy one entry inside `window.PROJECTS`. Use the cat feeder for a standard case study or the dispenser for illustrated chapters.
2. Give the copy a unique key such as `'robot-arm'`. Set `title`, `short` (the card summary), `tag`, `year`, `role`, `tools`, `hero` and `imageAlt`. A hero path looks like `'../site-media/robot-arm/cover.webp'`.
3. For a standard project, fill in `problem`, `process`, `decisions`, `outcome` (including measured results) and `gallery` (image and caption pairs). Set `isDraft` to `false` when ready. For multiple builds in one course, follow Design Innovation 22’s `subprojects` example.
4. For a chapter layout, edit the introduction, contribution, awards, `chapters` and `showcase` in the same entry. Each figure lists its WebP filename without the extension, caption, pixel width, pixel height and optional source link. Keep those photos and the two `cardDetails` images in the hero folder.
5. Save and refresh. The card, index, total, case study and next links update together. New projects appear last unless you add their key to `projectOrder` in the position you want. The first project gets the large card. No HTML edits or manual `next` links are needed.

### Edit the Automatic Pill Dispenser

The first record in `project.js` contains the timeline, chapters, report, parts costs and video settings. Its files live in `site-media/pill-dispenser/`. The demo’s chapter times are seconds from the start. Keep the English captions in sync when replacing the video. The cost columns use cents and add up automatically. The two-page parts list comes from pages 5–6 of the final report.

For build photos, save a full image and a smaller preview in the same folder, such as `workbench.webp` and `workbench-small.webp`. Add `workbench`, a caption, the full width and height, and the date to the matching `documentation.groups` list. Add its name to `documentation.highlights` to feature it. `timelinePhoto` controls the image beside the timeline.

The simple local Python server plays the video from the beginning. To test chapter jumps, use a server with HTTP range support, such as GitHub Pages.

