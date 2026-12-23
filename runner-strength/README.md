# Stride Log

Mobile-first strength log for recreational runners. Two short sessions a week, a session player, a completed-session log, and a local subscription preview.

This folder is independent of the YouTube studio in the rest of the repository.

## Run

```bash
node runner-strength/serve.js
```

Open [http://127.0.0.1:4177](http://127.0.0.1:4177) on a phone-sized viewport.

The first session is free. Completing it writes to a log stored in `localStorage`. Later sessions show a paywall. Starting a trial records the chosen plan on this device only. The flow is a preview: it does not charge a card and is not App Store billing.

Reminders use in-app timing, optional browser notifications while the page can run, and a calendar file. This web app cannot send native lock-screen push.
