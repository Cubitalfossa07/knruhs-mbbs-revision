# MedPriority recovery kit · 20 December 2026

## Study immediately

Extract the ZIP first. Open MedPriority-Offline.html in a browser on your computer. The question bank, filters and quiz are inside the file. Links to original papers need internet access. Use the website folder if you also want the three standalone subject indexes.

## Restore the public website

1. Open website/index.html locally to check the copy.
2. For GitHub Pages, upload the contents of website to the root of a public repository. Include index.html, both legacy pages, scripts, images and the three subject indexes.
3. In Settings → Pages select Deploy from a branch, main and / (root), then Save. Check the published address after deployment.
4. For a different address, replace https://cubitalfossa07.github.io/knruhs-mbbs-revision/ in the HTML metadata and sitemap.xml with your new address including its final slash.
5. Test the topic search, chapter filters, mock exam and progress export. You can also use another static web host.

## Restore the full edition

The full folder contains the client, server, build scripts and automated tests from ChatGPT Sites version 12. The original project ID is deliberately omitted. Upload this ZIP to a new ChatGPT conversation with Sites enabled and ask it to do the following.

> Restore MedPriority from the full folder as a new Site. Preserve the three HTML routes, server and scripts. Set the new project ID in .openai/hosting.json, provision R2 as BUCKET and use the platform's trusted ChatGPT sign-in headers. Run bash scripts/build.sh, node scripts/validate-artifact.mjs and node scripts/test.mjs. Verify the quiz, widget pairing and backup routes, then publish publicly and give me the link.

The build regenerates worker/index.js and dist. To test locally use Node 22 or later and Bash in full. Run the three commands above. A different provider needs a trusted sign-in integration and compatible object storage. Never accept identity headers directly from the public internet. Reconnect the iPhone widget and copy a fresh script after a move. Update any old links to the original edition in website/app.js.

## Keep personal progress separately

From My study → Export JSON in the browser where you study, save a private copy of your progress. On the restored site select My study → Import JSON. Import replaces that browser's progress. Never upload personal backups to the public repository. Offline browser storage can be cleared.

This snapshot contains the bundled question data, not the original source PDFs, user records, account snapshots, widget keys, reports or a registered domain. Later edits require a new backup. The standalone edition uses local progress and downloadable reports. Its widget and account links point to the original host.

Source revisions
- GitHub standalone 31e912fafac56e0e3a1168a28a6aa5ef350d4976
- Sites full e60df7cda47f346edd47e05610f43030dcedb154

SHA256SUMS.txt lists the included file hashes. On Linux run sha256sum -c SHA256SUMS.txt from the extracted folder before building.
