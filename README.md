# Indonesian Nurse Cover Letter Generator (A4 Premium Web App)

A single-page personal web application built using **HTML, CSS (Vanilla), and Javascript (Vanilla)** designed to generate professional job application letters for Indonesian nurses. 

It provides a high-fidelity **1:1 live preview simulating a Microsoft Word A4 paper layout** on desktop, with fully modular paragraph editing inputs, image uploads, and offline support.

## Key Features

- 📄 **1:1 Microsoft Word A4 Layout Preview:** Visual margins (Top: 1.8cm, Bottom: 1.8cm, Left: 2.2cm, Right: 1.8cm), standard Times New Roman 12pt typography, and precise 1.25 line-height formatting.
- 🖼️ **Portrait Passport Photo (3x4):** Auto-aligned date text sitting above a borderless 3x4 portrait passport photo (aspect ratio matched to 161x270px). Supports custom image uploading stored locally in your browser.
- ✍️ **Fully Modular Content Inputs:** Edit profile info, table details, salutations, body text (supporting multiple paragraphs via textarea newlines), attachments, and signatures.
- 💾 **Offline Capability & Auto-Save:** Fully operational offline. Automatically saves and loads your last input state using browser `localStorage`.
- 🖨️ **Print & Save to PDF Ready:** Out-of-the-box `@media print` rules hide form editor elements, letting you directly print or export a clean A4 PDF document layout.
- 📋 **Copy to Clipboard:** Copy formatted plain text output directly with one click.

## File Structure

- `index.html` - The application editor shell, A4 preview structure, and markup boundaries.
- `style.css` - UI custom themes, grid columns for dates and recipient blocks, and printing styles.
- `script.js` - Data-binding, photo encoding (base64 conversion), attachment list rendering, and localStorage storage operations.
- `image.png` - Default passport photo.

## Getting Started

1. Double-click or open `index.html` in any web browser.
2. Edit the form fields in the left-hand editor panel.
3. Review the live document rendering in the A4 preview box.
4. Click **Cetak / Simpan PDF** to open the print dialog and save the document.
