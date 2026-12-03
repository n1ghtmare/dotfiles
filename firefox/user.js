// Makes Firefox load chrome/userChrome.css and chrome/userContent.css on startup
user_pref("toolkit.legacyUserProfileCustomizations.stylesheets", true);

// "Open previous windows and tabs" (Settings > General > Startup)
user_pref("browser.startup.page", 3);
