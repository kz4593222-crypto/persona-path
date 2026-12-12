# Me settings and app languages

## What will change
- Rework Me to follow the supplied settings-screen reference: sign-in/sign-up first, language selection next, then the user's health answers and plan details.
- Keep the dashboard usable as a guest, but keep Community unavailable until sign-in; preserve existing profile, photo, and plan-progress features.
- Add a searchable language picker with native language names and save the selected language across visits. Apply the language throughout onboarding, workouts, recovery, community, Me, and sign-in; do not add premium wording or controls.
- Lay the groundwork for broad country-language coverage, and fully translate only languages with reviewed translations. Proposed first set: English, Urdu, Hindi, and Arabic; the user can prioritize a different set before implementation.

## Technical details
- Add a browser-safe translation catalog and a root-level locale provider; persist locale locally and set document language and right-to-left direction where needed.
- Keep questionnaire answer values and saved profile data unchanged; translate presentation labels only.
- Verify guest/signed-in Me states, language persistence and screen changes, RTL layout, and guest Community blocking with focused tests and a live preview check.
