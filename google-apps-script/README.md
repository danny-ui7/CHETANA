# CHETANA — Google Drive edition (free-first)

This folder contains an experimental Google Apps Script version of CHETANA. It is separate from the existing Streamlit backup and Next.js rebuild.

## Important limitations
- This uses the storage available in the Google account that deploys the script. Your free Google storage is shared by Drive, Gmail and Google Photos.
- Google Apps Script has quotas and execution limits. Google can change them; the app may temporarily stop working if a quota is reached.
- The app currently applies a cautious 10 MB per-file upload limit. This is an app-side limit, not a promise about Google's maximum.
- Uploaded files are set to "Anyone with the link — Viewer" so visitors can access media links. Anyone who obtains a file link may be able to view it. Do not upload private material.
- Google Drive audio playback and PowerPoint preview must be tested with real sample files before bulk upload.
- This is not permanent guaranteed storage. Keep an independent backup of all original media.
- Offline access is not implemented in this first version.

## Create the Apps Script project
1. Open https://script.google.com/ and create a new project named CHETANA.
2. Replace the default Code.gs with the contents of Code.gs in this folder.
3. Click + next to Files, choose HTML, name it exactly Index, and paste Index.html.
4. In the Apps Script editor, select setupChetana and click Run. Approve the Google Drive permission request. Open the execution log and copy the folder URL if needed. The function creates CHETANA_MEDIA and stores its folder ID in Script Properties.
5. Open Project Settings (gear icon) → Script Properties → Add script property:
   - Property: CHETANA_OWNER_PASSWORD
   - Value: choose a strong, unique password. Do not put it in GitHub or share it.
6. Save the project.

## Test privately first
1. Click Deploy → Test deployments → Web app → Copy URL.
2. Test the URL yourself. Test owner login and upload one small, non-sensitive sample file.
3. Test audio playback and PowerPoint viewing from a second browser or device.
4. Do not make the web app public or upload your full library until the tests pass.

## Public deployment (only after private tests)
When ready, use Deploy → New deployment → Web app. For public visitor access, the app generally needs to execute as the deploying account and allow anonymous access. This means the script acts with the owner's Drive permissions. Review the security implications carefully before publishing. The file links are public to anyone who has them.

Google's official web-app deployment guide: https://developers.google.com/apps-script/guides/web
Google Apps Script quotas: https://developers.google.com/apps-script/guides/services/quotas
