#!/bin/zsh
# Render a portfolio .docx (default the memo; pass another file name) to PDF with Microsoft Word.
# Word renders a staged copy in WORD_STAGE (a folder Word already has access to; defaults to the
# project folder), then the PDF is copied back next to the .docx.
SRC="${0:A:h}"; N="${SRC:h}"; J="${WORD_STAGE:-$N}"
DOCX="$N/${1:-Ram Dwivedi_AI Review Readiness.docx}"
cp "$DOCX" "$J/_portfolio_render.docx"
osascript <<OSA
tell application "Microsoft Word"
  open file name (POSIX file "$J/_portfolio_render.docx" as text)
  delay 2
  set d to active document
  save as d file name (POSIX file "$J/_portfolio_render.pdf" as text) file format format PDF
  close d saving no
end tell
OSA
mv "$J/_portfolio_render.pdf" "${DOCX:r}.pdf"
rm -f "$J/_portfolio_render.docx"
ls -l "${DOCX:r}.pdf"
