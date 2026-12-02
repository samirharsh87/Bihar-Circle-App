# Bihar Circle – Android app (APK) project

यह project GitHub पर अपने आप APK बनाता है। PC पर Android Studio की ज़रूरत नहीं।
This project builds the APK for you on GitHub. No Android Studio needed.

## APK बनाने के steps (हिंदी)
1. यह zip अपने **computer** पर extract करें।
2. github.com पर login करके **New repository** बनाएँ (नाम: `bihar-circle-android`)।
3. नए खाली repository में **uploading an existing file** दबाएँ।
4. Extract किए folder के **अंदर की सारी files और folders** (`.github`, `android`, `www`, `assets`, `package.json` आदि) drag-drop करें → **Commit changes**।
   - अगर `.github` folder न दिखे/न चढ़े: **Add file → Create new file**, नाम में `.github/workflows/build-apk.yml` लिखें और `BUILD-APK-WORKFLOW.yml` की सामग्री paste करें।
5. **Actions** tab खोलें। "Build Android APK" अपने आप चलेगा (लगभग 5–10 मिनट)। न चले तो उस पर क्लिक करके **Run workflow** दबाएँ।
6. हरे ✔ के बाद उस run पर क्लिक करें → नीचे **Artifacts** में **Bihar-Circle-APK** download करें → zip खोलें → `app-debug.apk`।
7. APK को phone में भेजें और खोलें। "Install unknown apps" की अनुमति माँगे तो दे दें।

## Steps (English)
1. Extract this zip on a computer.
2. Create a new repository on github.com.
3. Use "uploading an existing file" and drag in everything inside the extracted folder (including `.github`).
4. Open the Actions tab, wait for "Build Android APK" to finish (5–10 min).
5. Open the run, download the artifact **Bihar-Circle-APK**, unzip, and install `app-debug.apk`.

## Notes
- Data and settings stay on the phone (no account needed). Use Profile → Backup to move them.
- Camera/QR scan asks for camera permission on first use.
- Save/share of CSV, PDF and images opens the Android share sheet.
- Voice search (mic) depends on the phone's WebView; it may show "not supported" in the app.
- The Claude "read address from photo" feature works only inside the Claude app, not here.
- The APK is signed with the key in `android/app/bihar-circle.keystore`, so new builds install over old ones. For Google Play, create your own release key.

## To update the app later
Replace `www/index.html` with the new version, commit, and the APK is built again.
