# Learner’s Club

A responsive classroom website based on the supplied Figma screens. The Voice screen opens by default. Use the navigation to explore Home, Translate, Voice, Sheets and Cards. Home also links to settings, language packs and the daily lesson.

## Run locally

From this folder, run `python -m http.server 8000` and open `http://localhost:8000` in your browser. You can also open `index.html` directly for the non-microphone activities.

Voice input requires a browser with Speech Recognition support and microphone permission. Quick phrases demonstrate the prototype’s sample responses. The translation sample supports the Hindi greeting “नमस्ते” and Santali “Johar!” only. Other translations need a verified language service or dataset.

Settings, library selections and review notes are saved in browser storage. Language packs are simulated selections, and sign-in opens a local guest workspace. Google authentication and server-side accounts are not connected. Print opens the browser print dialog, where you can also save a PDF.
