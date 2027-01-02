# Photo album

Real photos from Project Digital Divide pickups, build sessions, and the team. No stock photos and no AI-generated images.

The 13 pickup and build photos in the first section now use the team's full-resolution originals (2304 x 1536; `klein-pickup-3.jpg` is 2223 x 1478). They were first posted on the project's public LinkedIn page, which serves 800 px copies. The website's alt text lives in [`src/data/photos.ts`](../../src/data/photos.ts). Photos show no visible captions on the site. The photos from the two November 14 LinkedIn posts are combined in the `100 laptops from Alvin ISD` story post.

The site loads compressed responsive WebP copies from `public/optimized/` (`640w`/`1200w`, mapped in `src/lib/images.ts`); the originals stay in `public/photos/` and `public/news/`.

Five newer photos from the team's Photos album (taken December 23, 2026, Canon EOS R, 2304 x 1536) were added on January 1, 2027. They are listed under "New album photos, December 23, 2026" below. Three of them (`christmas-tree-team-front.jpg`, `joshua-couch-laptops.jpg`, and `joseph-at-table-laptop.jpg`) are used in the `Automating our Klein ISD setup` update.

## How to reference a photo

- File in this repo: `public/photos/<name>.jpg`, or `public/news/<name>.jpg` for the Klein ISD pickup photos
- Direct file link: `https://raw.githubusercontent.com/projectdigitaldivide/website/main/public/photos/<name>.jpg`
- On the live site: `https://www.projectdigitaldivide.org/photos/<name>.jpg`

The raw link and the live site link return the image file itself. A `github.com/.../blob/main/...` link opens a GitHub page with the image in it.

## Pickup and build photos

### Klein ISD pickup, December 20, 2026

Source post: [We picked up our second batch of retired school devices this week](https://www.linkedin.com/posts/project-digital-divide_we-picked-up-our-second-batch-of-retired-activity-7540411862224424961-9Dzi)

| Photo | Description and file |
| --- | --- |
| ![Four people holding laptops outside the Klein ISD warehouse](../news/klein-pickup-1.jpg) | Outside the Klein ISD warehouse after the pickup, December 2026.<br>`public/news/klein-pickup-1.jpg` |
| ![The Project Digital Divide team with the loaded car after the Klein ISD pickup](../news/klein-pickup-2.jpg) | The team with the loaded car after the Klein ISD pickup, December 2026.<br>`public/news/klein-pickup-2.jpg` |
| ![Stacks of Lenovo 500e Gen 3 Chromebooks and chargers in the car trunk](../news/klein-pickup-3.jpg) | The trunk, packed with Chromebooks and chargers for the trip back.<br>`public/news/klein-pickup-3.jpg` |

### Second build session, November 14, 2026

Source post: [At our second build session for Project Digital Divide](https://www.linkedin.com/posts/project-digital-divide_at-our-second-build-session-for-project-digital-activity-7527428411594682369-fTV0)

| Photo | Description and file |
| --- | --- |
| ![Michelle holding two cleaned Dell Latitude 3130 laptops, with more stacked on a table behind her](michelle-holding-laptops.jpg) | Michelle with two of the cleaned Dell Latitude 3130s.<br>`public/photos/michelle-holding-laptops.jpg` |
| ![Joshua holding a mug during a break at the build table](joshua-coffee-break.jpg) | A coffee break at the build table.<br>`public/photos/joshua-coffee-break.jpg` |
| ![A team member resting their head on a stack of laptops at the table](asleep-on-laptops.jpg) | The end of a long build session.<br>`public/photos/asleep-on-laptops.jpg` |
| ![Michelle laughing beside an open laptop during a build session](michelle-laughing.jpg) | A lighter moment during a build session.<br>`public/photos/michelle-laughing.jpg` |
| ![Joshua working on a Dell laptop at a table during a build session](joshua-working-laptop.jpg) | Joshua working through one of the Dell Latitudes.<br>`public/photos/joshua-working-laptop.jpg` |

### First batch and build sessions, November 14, 2026

Source post: [Project Digital Divide is a student-run project in Pearland, Texas](https://www.linkedin.com/posts/project-digital-divide_project-digital-divide-is-a-student-run-project-activity-7527420321407283200-D2qz)

| Photo | Description and file |
| --- | --- |
| ![Three team members loading a box of Dell Latitude 3130 laptops into the back of a car](alvin-pickup-loading.jpg) | Loading the first batch of Dell Latitude 3130s. Lead photo for the `100 laptops from Alvin ISD` story post.<br>`public/photos/alvin-pickup-loading.jpg` |
| ![A box of Dell Latitude 3130 laptops in the back of a car](alvin-pickup-trunk.jpg) | A box of Dell Latitude 3130s in the trunk.<br>`public/photos/alvin-pickup-trunk.jpg` |
| ![Joseph kneeling beside stacks of Dell Latitude 3130 laptops](joseph-with-stacks.jpg) | Joseph with the first stacks of Dell Latitude 3130s.<br>`public/photos/joseph-with-stacks.jpg` |
| ![Stacks of Dell Latitude 3130 laptops on the floor with one open and booting](laptop-stacks.jpg) | Stacks of Dell Latitude 3130s during a build session.<br>`public/photos/laptop-stacks.jpg` |
| ![A hand truck loaded with stacks of Dell Latitude 3130 laptops in a home entryway while a team member carries one laptop to the open front door](alvin-pickup-hand-truck.jpg) | Moving the first stacks of Dell Latitude 3130s through the front hall. Used in the `100 laptops from Alvin ISD` story post and the Numbers page.<br>`public/photos/alvin-pickup-hand-truck.jpg` |

### New album photos, December 23, 2026

Five full-resolution photos from the team's Photos album, added on January 1, 2027. `christmas-tree-team-front.jpg` is the cover and `joshua-couch-laptops.jpg` and `joseph-at-table-laptop.jpg` appear in the gallery for `winter-break-build-session.md` (`Automating our Klein ISD setup`).

| Photo | Description and file |
| --- | --- |
| ![Joshua, Michelle, and Joseph in matching teal Project Digital Divide shirts posing in front of a Christmas tree](christmas-tree-team-front.jpg) | The team in front of a Christmas tree, December 2026.<br>`public/photos/christmas-tree-team-front.jpg` |
| ![Three team members showing the Project Digital Divide shirts on their backs in front of a Christmas tree](christmas-tree-team-back.jpg) | The team showing the shirt backs in front of the tree, December 2026.<br>`public/photos/christmas-tree-team-back.jpg` |
| ![Joseph working on a laptop at the table](joseph-at-table-laptop.jpg) | Joseph working on a laptop at the table, December 2026.<br>`public/photos/joseph-at-table-laptop.jpg` |
| ![Joshua working on two laptops on the couch](joshua-couch-laptops.jpg) | Joshua working on two laptops on the couch, December 2026.<br>`public/photos/joshua-couch-laptops.jpg` |
| ![Michelle working at a table with three open laptops](michelle-three-laptops.jpg) | Michelle working at a table with three open laptops, December 2026.<br>`public/photos/michelle-three-laptops.jpg` |

## Other project photos

| Photo | Details |
| --- | --- |
| ![Joshua testing laptops at the bench](../bench-joshua.jpg) | Joshua testing laptops at the bench. Used in Home's `BenchPipeline`. 1600 x 1066.<br>`public/bench-joshua.jpg` |
| ![Michelle smiling at the camera from the first-meeting video](../media/first-meeting-poster.jpg) | Poster frame for the first-meeting video, 2026. 1280 x 720. The 32-second video is `public/media/first-meeting.mp4`.<br>`public/media/first-meeting-poster.jpg` |

### Team photos

| Photo | Details |
| --- | --- |
| ![Portrait of Michelle Truong](../team/michelle.jpg) | Michelle Truong, Narrative and Workshops.<br>`public/team/michelle.jpg` |
| ![Childhood photo of Michelle in a red cardigan and helmet](../team/babymichelle.jpg) | Michelle, baby photo for the About page toggle.<br>`public/team/babymichelle.jpg` |
| ![Portrait of Joseph Hu](../team/joseph.jpg) | Joseph Hu, Operations and Web.<br>`public/team/joseph.jpg` |
| ![Childhood photo of Joseph drawing on a whiteboard easel](../team/babyjoseph.jpg) | Joseph, baby photo for the About page toggle.<br>`public/team/babyjoseph.jpg` |
| ![Portrait of Joshua de Leon](../team/josh.jpg) | Joshua de Leon, Hardware and Systems.<br>`public/team/josh.jpg` |
| ![Childhood photo of Joshua holding a first-grader sign](../team/babyjoshua.jpg) | Joshua, baby photo for the About page toggle.<br>`public/team/babyjoshua.jpg` |
| ![Joshua in a blue polo and cap outdoors](../team/joshua.jpg) | Older photo of Joshua. Not used on the site now.<br>`public/team/joshua.jpg` |
| ![Evelyn Kamal on a beach at sunset](../team/evelyn.jpg) | Evelyn Kamal, Klein ISD Outreach Lead.<br>`public/team/evelyn.jpg` |
| ![Portrait of Rico de Leon](../team/rico.webp) | Rico de Leon, parent volunteer.<br>`public/team/rico.webp` |

### Logos

| Image | Details |
| --- | --- |
| ![Project Digital Divide logo tile for light mode](../brand-light.webp) | Small logo tile for the navbar and footer in light mode. 128 x 128.<br>`public/brand-light.webp` |
| ![Project Digital Divide logo tile for dark mode](../brand-dark.webp) | Small logo tile for the navbar and footer in dark mode. 128 x 128.<br>`public/brand-dark.webp` |
| ![Project Digital Divide browser tab icon](../favicon.webp) | Browser tab icon (`favicon.webp` 48 x 48; `favicon.png` is the PNG fallback).<br>`public/favicon.webp`, `public/favicon.png` |
| ![Project Digital Divide share card](../og-image.jpg) | Default share image for Open Graph and Twitter. 1200 x 630.<br>`public/og-image.jpg` |
| ![Project Digital Divide bird logo on a white background](../PDD2048light.jpg) | Full-size light logo original. 2048 x 2048.<br>`public/PDD2048light.jpg` |
| ![Project Digital Divide bird logo on a dark background](../PDD2048dark.jpeg) | Full-size dark logo original. 2048 x 2048.<br>`public/PDD2048dark.jpeg` |
| ![Project Digital Divide bird logo on a white background](../logo.webp) | Full-size WebP logo. 1680 x 1680.<br>`public/logo.webp` |
| ![Project Digital Divide bird logo on a white background](../logo.png) | Full-size PNG logo. 1680 x 1680.<br>`public/logo.png` |
| ![Project Digital Divide bird logo on a dark background](../logo-dark.jpeg) | Small dark logo. 512 x 512.<br>`public/logo-dark.jpeg` |
| ![Alvin Independent School District seal](../partners/alvin-isd.png) | Alvin ISD partner logo. 256 x 256.<br>`public/partners/alvin-isd.png` |
| ![Klein ISD logo](../partners/klein-isd.png) | Klein ISD partner logo. 240 x 178.<br>`public/partners/klein-isd.png` |
