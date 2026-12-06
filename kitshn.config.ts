import { defineApp } from "kitshn";

// A Compose app on a machine labelled "docker". The card sits in the Everyone Room of the kitshn map, so it is open
// to everyone like before, and so is the preview of each pull request.
export default defineApp({
  compose: {
    file: "compose.yml",
    hostname: "free-oracle-vps.yarden-zamir.com",
    runsOn: ["docker"],
  },
  previews: {
    hostname: "free-oracle-vps-pr-{pr}.yarden-zamir.com",
    room: "circle:everyone",
  },
});
