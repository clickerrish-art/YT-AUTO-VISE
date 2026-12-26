import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";

const installer = fs.readFileSync(".github/scripts/install-ffmpeg-static.sh", "utf8");

test("CI FFmpeg installer uses a retained stable release asset, not an expiring dated autobuild", () => {
  assert.match(installer, /RELEASE_TAG="latest"/);
  assert.match(installer, /ASSET_NAME="ffmpeg-n9\.1-latest-linux64-gpl-shared-9\.1\.tar\.xz"/);
  assert.doesNotMatch(installer, /RELEASE_TAG="autobuild-/);
  assert.match(installer, /checksums\.sha256/);
  assert.match(installer, /sha256sum --check/);
  assert.match(installer, /drawtext/);
  assert.match(installer, /libx264/);
});
