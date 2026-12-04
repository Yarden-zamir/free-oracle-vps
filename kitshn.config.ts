import { defineApp } from "kitshn";

// A Compose app on a machine labelled "docker", public like before, with a public preview per pull request.
export default defineApp({
  compose: {
    file: "compose.yml",
    hostname: "free-oracle-vps.yarden-zamir.com",
    runsOn: ["docker"],
  },
  public: true,
  previews: {
    hostname: "free-oracle-vps-pr-{pr}.yarden-zamir.com",
    public: true,
  },
});
