# Catalina Monsalve Rodríguez · Portfolio

## Edit a project

Each project lives in `projects/<project-name>/`. Its `index.html` controls the page layout, headings, and links. Edit the text files beside it to update the copy.

| File | Where it appears |
| --- | --- |
| `description.txt` | Project card on the portfolio homepage |
| `overview.txt` | Overview on the individual project page |
| `contribution.txt` | My contribution section, where present |
| `notes.txt` | Process and findings section, where present |
| `caption.txt` | Image caption, where present |

Use blank lines to separate paragraphs in `notes.txt`.

Save photos and videos next to the project's `index.html`. From that page, reference the filename directly. From the portfolio homepage, use a path such as `projects/kinecam/photo.jpg`.

```html
<img src="photo.jpg" alt="Describe the photo">
<video src="demo.mp4" controls preload="metadata"></video>
```

KineCAM and Digitalizing Water currently use external images. Update their image sources when you have local photos to use.

## Preview locally

Run this command from the repository root and open http://localhost:8000.

```sh
python3 -m http.server 8000
```

The site loads the text files over HTTP. When opening an HTML file directly from disk, the text links let you open those files separately.

## Add a project

1. Copy an existing project folder under `projects/` and rename it.
2. Edit its `index.html` and text files, and add its photos or videos. Remove sections and files the project does not use.
3. Duplicate a project card in the root `index.html` and update its title, metadata, page link, and both references to `description.txt`.

## Edit More Work

The collection page is `more-work/index.html`. Each card draws its copy from
`more-work/<slug>/description.txt`. Store any images, videos, or optional
`caption.txt` in that same folder and reference them from the collection page
with paths such as `<slug>/photo.jpg`.
