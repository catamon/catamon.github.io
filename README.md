# Catalina Monsalve Rodríguez · Portfolio

Extract the archive and copy its contents into the GitHub Pages publishing folder, usually the repository root. Replace the old `index.html` when prompted. Keep `assets/`, `content/`, and `projects/` next to the new `index.html`.

## Preview locally

From the directory containing `index.html`:

```sh
python3 -m http.server 8000
```

Open http://localhost:8000. Serving the files over HTTP enables the inline text loader. When opening HTML directly from disk, use the project notes link to read the text file.

## Add a project

1. Copy an existing page in `projects/` and give it a new filename.
2. Edit the title and overview, then add the sections the project needs. Use a `figure` for a top image or a `section` for methods, results, or links. Put local images in `assets/` and reference them from the project page with `../assets/filename.jpg`.
3. For long notes, add `content/project-name.txt` with blank lines between paragraphs. Copy the notes section and script tag from `projects/b-max.html`, then update both file paths in the notes section.
4. Duplicate an `article` inside the project grid in `index.html`. Update its title, description, and link to the new page.
5. Edit `assets/site.css` to update styling across the site.

The draft links to public visuals for KineCAM and Digitalizing Water. Add public-safe visuals for the other projects when available.
