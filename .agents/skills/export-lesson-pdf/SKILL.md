---
name: export-lesson-pdf
description: Export or refresh printable A4 PDFs from BeautifulMivney or BeautifulYesodot Markdown lessons using the local Jekyll build. Use when the user asks to convert a lesson, print a reference sheet, or regenerate its PDF after edits.
---

# Export a lesson PDF

Resolve each requested lesson to its source Markdown file. A title or local URL can be enough to identify it. Check front matter for custom permalinks and index pages. If multiple files still match, ask which one to use.

Run [Export-LessonPdf.ps1](../../../scripts/Export-LessonPdf.ps1) from the BeautifulMivney root in Windows PowerShell. For example:

```powershell
powershell.exe -NoProfile -ExecutionPolicy Bypass -File .\scripts\Export-LessonPdf.ps1 ".\mivney\8summary\unit4-examples.md"
```

- Pass the Markdown path as the only required argument. For a sibling lesson, use a path such as `..\BeautifulYesodot\cs2\Chapter7Ex7.2.md`. The script rebuilds the source site under WSL and renders the Jekyll URL inside Playwright. No preview server is needed.
- By default, `lesson.md` produces or replaces `lesson.pdf` beside the source. Use `-OutputPath` for a different destination or a second version. If the sibling PDF is unrelated source material, preserve it and use a separate filename.
- Use the default 11.5 pt code size for the one-page Unit4 sheet. Use `-CodeSize 13` for larger code when requested. Collapsed details stay closed.
- Run multiple exports from the same site sequentially because they share the build directory. Leave lesson content, menus and download links unchanged unless requested.

Check the returned file with `pdfinfo` and inspect a `pdftoppm` preview in a temporary folder for clipping, page breaks and readable Hebrew and code. Confirm any page-count target. Report the PDF link and page count, plus any unresolved layout issue.
