## Architecture rules

- Global locale state lives in `LanguageContext`; persist the visitor's English or Traditional Chinese choice so every localized surface stays consistent.
- The public website is a single robotics experience; legacy URLs resolve to the localized homepage so outdated positioning cannot surface.