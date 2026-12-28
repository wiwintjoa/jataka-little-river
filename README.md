# Little Jātaka Worlds

An early interactive story prototype exploring how a Jātaka story could become a child-friendly 3D experience. The first story is **The Monkey King and the River**, a short adaptation inspired by the Mahākapi Jātaka.

## Demos

- [Interactive story](index.html): explore the forest, select story elements, and move through three story beats.
- [Animated story preview](video.html): a 24-second, 3D-style browser animation with playback controls. This is a web animation, not an exported MP4.
- [Scenario and production plan](docs/SCENARIO.md): story draft, storyboard, visual direction, asset checklist, and Blender workflow.

## Run locally

No build tools or dependencies are required. Download or clone the repository and open `index.html` in a modern browser. Google Fonts are optional; system fonts are used if offline.

## GitHub Pages

To publish the browser prototype from GitHub:

1. Create a GitHub repository and push these project files to its default branch.
2. In the repository, open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, select the default branch and the `/ (root)` folder, then save.
4. Open the Pages URL GitHub provides. The interactive story is the landing page; `video.html` opens the animated preview.

To push from a local terminal after creating an empty GitHub repository, run:

```bash
git init
git add .
git commit -m "Initial Jataka story prototype"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
git push -u origin main
```

## Project layout

```text
.
├── index.html                 # Interactive story entry point
├── video.html                 # Timed animated preview entry point
├── src/
│   ├── css/                   # Page styles
│   └── js/                    # Interaction and playback logic
├── docs/
│   └── SCENARIO.md            # Story and 3D production plan
├── production/
│   ├── references/            # Source and visual references
│   ├── review/                # Cultural and educational review notes
│   ├── scripts/               # Narration and subtitle drafts
│   └── storyboard/            # Shot boards and thumbnails
├── blender/
│   ├── models/                # Character and environment source models
│   ├── scenes/                # Blender scene files
│   ├── scripts/               # Optional Blender automation
│   └── textures/              # Original or licensed textures
├── audio/
│   ├── ambience/
│   ├── music/
│   └── narration/
├── renders/
│   ├── final/                 # Final video and subtitle exports
│   ├── frames/                # Rendered image sequences
│   └── previews/              # Low-resolution previews
└── credits.md                 # Attribution and license notes
```

Large Blender files, textures, and video renders are not included in this starter repository. Use Git LFS or separate storage if you add large production assets.

## Story and cultural review

The script is an original, simplified adaptation inspired by the Mahākapi Jātaka (Great Monkey Jātaka, Jātaka no. 407), not a canonical translation. Stories and details can vary by source and tradition. Verify the intended source edition and seek review from a knowledgeable Buddhist educator before classroom use or publication.

## AI-assisted creation

AI helped shape the early scenario and turn the idea into a browser prototype. The next production phase is planned around Blender for original 3D modeling, rigging, animation, and rendering. Generated references should be checked for consistency and cultural fit; all final non-original assets should be credited.

## Credits and license

See [credits.md](credits.md) for the attribution template. No open-source license has been selected yet; until a license is added, GitHub visitors can view the project but do not receive general permission to reuse or redistribute its contents.
