# Mars website

[Visit Mars](https://mars-website-phi.vercel.app/) · [Extension source](https://github.com/Yashwanth-H-M/Mars-browser-agent) · [Releases](https://github.com/Yashwanth-H-M/Mars-browser-agent/releases/latest)

This repository contains the static product site. It runs without a package manager, build service, API keys or analytics. The flight and shopping examples use local sample data. The video shows an earlier version of the product and loads only on request.

## Local preview

From the repository root, run `python3 -m http.server 8000 --bind 127.0.0.1` and open [localhost:8000](http://localhost:8000/). The repository root is the deployment output. Use a server so root-relative links and clipboard actions work.

## Making changes

1. Update both direct ZIP links and the displayed version in `index.html` together. Check the published asset against the release checksum and confirm that `manifest.json` is at the archive root.
2. Test the mobile menu, keyboard focus, comparison dialog, replay, video, mode examples, stop/reset, install switcher, clipboard fallback and FAQ. Verify layout at 320px and desktop width with reduced motion enabled and disabled.
3. Review the branch deployment in the existing Vercel project `mars-website` before merging to `main`. To roll back, use Vercel’s previous production deployment and revert the website commit on GitHub.

Existing in-page links include `#demo`, `#recording`, `#architecture` and `#install`. Keep those targets available.

## Credits

- Original Mars illustration rendered from elevation data provided by [NASA’s Scientific Visualization Studio](https://svs.gsfc.nasa.gov/4436/).
- Instrument Sans and Instrument Serif from Fontsource, hosted locally under the [Sans](fonts/LICENSE-sans.txt) and [Serif](fonts/LICENSE-italic.txt) SIL Open Font Licenses.
- Selected brand glyphs from [Simple Icons](https://simpleicons.org/). Trademarks belong to their respective owners.
- [We asked Mars about Mars](we-asked-mars.mp4) is a 16-second edit of a real 48-second Auto mode run on an earlier build. It uses the [original two-tab NASA recording](https://yashwanth-hm.vercel.app/mars-comparison.mp4) and an original instrumental score. The [poster](we-asked-mars.webp) is a frame from the edit.
