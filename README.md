# Website

Source of <https://zpschang.github.io>, built with Jekyll ([al-folio](https://github.com/alshedivat/al-folio) theme).
Pushing to `master` triggers `.github/workflows/deploy.yml`, which builds the site and publishes it to the `gh-pages` branch.

## Where the content lives

| What | File |
| --- | --- |
| English homepage text (About Me) and header | `_pages/about.md` |
| Chinese homepage text (`/cn/`) and header | `_pages/about_cn.md` |
| Featured Work (both languages) | `_data/featured.yml`, images in `assets/img/projects/`, clips in `assets/video/projects/` |
| News (both languages) | `_data/news.yml` |
| Publications (all entries with `selected={true}` on the homepage) | `_bibliography/papers.bib` |
| Venue badge colors | `_data/venues.yml` |
| UI labels for the two languages (section titles, footer) | `_data/i18n.yml` |
| Profile photo | `assets/img/prof_pic.jpg` |
| Site-specific styles | `_sass/_custom.scss` |

When adding news or a project, fill in both the `en` and `zh` fields so the two homepages stay in sync.

The first entry in `featured.yml` gets a larger video. All projects are visible by default.
Use the existing keys for links to each project. The player loads a clip on demand.

## WALL-OSS-1.0 video

The 26-second montage uses six clips from X Square Robot’s [demo gallery](https://x2robot.com/blogs/wall-oss-1-en/assets/opening/zero-shot-demo-showcase-v2.html).
See the [technical blog](https://x2robot.com/blogs/wall-oss-1-en/) for the evaluation and contributor list.
Clips play at their original speed, with the framing adjusted for small screens. The poster comes from the stacking clip.

| Source | Source time (seconds) |
| --- | --- |
| [Rapid Block Stacking](https://x2robot-open.oss-cn-shenzhen.aliyuncs.com/wall-pai-1.0/assets/opening/videos/trimmed/rt-02_main.mp4) | 12.7–18.1 |
| [Fine Notebook Page Turning](https://x2robot-open.oss-cn-shenzhen.aliyuncs.com/wall-pai-1.0/assets/opening/videos/trimmed/rt-05_main.mp4) | 2.8–7.2 |
| [Clamp Block with Tongs](https://x2robot-open.oss-cn-shenzhen.aliyuncs.com/wall-pai-1.0/assets/opening/videos/trimmed/nt-09_main.mp4) | 1.5–4.9 |
| [Multi-Step Shirt Folding](https://x2robot-open.oss-cn-shenzhen.aliyuncs.com/wall-pai-1.0/assets/opening/videos/trimmed/def-01_main.mp4) | 21.0–26.7 |
| [Roll Tape to Knock Blocks](https://x2robot-open.oss-cn-shenzhen.aliyuncs.com/wall-pai-1.0/assets/opening/videos/trimmed/cf-07_main.mp4) | 1.3–4.9 |
| [Hand Fruit to Person](https://x2robot-open.oss-cn-shenzhen.aliyuncs.com/wall-pai-1.0/assets/opening/videos/trimmed/hri-02_main.mp4) | 4.1–7.6 |

## Blog

Blog posts go in `_posts/` (file name `YYYY-MM-DD-title.md`). `hidden: true` only removes a post from the blog list;
the page is still built and reachable by URL. Use `published: false` to keep a draft out of the site entirely.
The Blog page is currently hidden from the navbar (`nav: false` in `_pages/blog.md`); set it back to `true` once there are posts.

## Local preview

```bash
bundle install
bundle exec jekyll serve   # http://localhost:4000
```
