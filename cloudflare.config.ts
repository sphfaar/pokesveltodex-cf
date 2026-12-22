import { defineConfig } from "cf/config";

export default defineConfig({
	worker: {
		name: "pokesveltodex",
		compatibilityDate: "2026-09-22",
		// redirect: "error" is the default only from 2026-12-22. The app uses it to
		// reject PokéAPI redirects, so opt in without moving the compatibility date.
		compatibilityFlags: ["fetch_redirect_error"],
	},
});
