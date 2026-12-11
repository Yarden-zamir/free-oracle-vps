import { defineApp, site } from "kitshn";

// A static site on place-edge (Cloudflare R2), with no machine and no container. The deploy runs build.py, which
// writes site/ from web/, the script and the agent prompt, then publishes that folder. hostname: true keeps the
// default address <repo slug>.<zone>. The card sits in the Everyone Room of the kitshn map, so it is open to
// everyone, and so is the preview of each pull request.
export default defineApp(
  site({
    build: "python3 build.py",
    output: "site",
    hostname: true,
    previews: { suggest: { room: "circle:everyone" } },
  }),
);
