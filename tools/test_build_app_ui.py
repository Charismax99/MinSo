import json
import re
import tempfile
import unittest
from pathlib import Path

from tools import build_app_ui


class AppMediaTest(unittest.TestCase):
    def setUp(self):
        self.directory = tempfile.TemporaryDirectory()
        self.addCleanup(self.directory.cleanup)
        self.root = Path(self.directory.name)
        (self.root / "assets").mkdir()
        (self.root / "index.html").write_text('<video><source src="assets/bag.mp4" type="video/mp4"></video>')
        (self.root / "script.js").write_text('const photo = "assets/photo.webp";\n')
        (self.root / "style.css").write_text(".product-order { color: brown; }\n")
        (self.root / "assets/bag.mp4").write_bytes(b"original-video-payload")
        (self.root / "assets/photo.webp").write_bytes(b"original-photo-payload")

    def prepare(self):
        self.assertTrue(hasattr(build_app_ui, "prepare_app_videos"), "Existing Android app needs compatible video updates")
        return build_app_ui.prepare_app_videos(self.root)

    def test_video_reaches_existing_app_without_changing_original(self):
        generated = self.prepare()
        manifest = build_app_ui.build_manifest(self.root)
        alias = "assets/bag.mp4.webp"
        self.assertIn(alias, generated)
        self.assertEqual((self.root / alias).read_bytes(), (self.root / "assets/bag.mp4").read_bytes())
        self.assertIn(alias, manifest["files"])
        self.assertNotIn("assets/bag.mp4", manifest["files"])
        self.assertIn("assets/photo.webp", manifest["files"])
        # Path contract of the already installed Android release, not a new APK.
        legacy = re.compile(r"assets/[A-Za-z0-9_./-]+\.(?:avif|gif|jpe?g|png|svg|webp|woff2?)", re.I)
        self.assertTrue(all(name in build_app_ui.CORE_FILES or legacy.fullmatch(name) for name in manifest["files"]))
        script = (self.root / "script.js").read_text()
        self.assertIn('"type": "video/mp4"', script)

    def test_future_video_is_discovered_and_removed_video_is_not_retained(self):
        self.prepare()
        (self.root / "index.html").write_text('<video src="assets/next.webm?version=2"></video>')
        (self.root / "assets/next.webm").write_bytes(b"next-video-payload")
        generated = self.prepare()
        manifest = build_app_ui.build_manifest(self.root)
        self.assertIn("assets/next.webm.webp", manifest["files"])
        self.assertNotIn("assets/bag.mp4.webp", manifest["files"])
        self.assertFalse((self.root / "assets/bag.mp4.webp").exists())
        self.assertIn("assets/bag.mp4.webp", generated)
        first = json.dumps(manifest, sort_keys=True)
        self.prepare()
        self.assertEqual(first, json.dumps(build_app_ui.build_manifest(self.root), sort_keys=True))

    def test_video_path_cannot_escape_asset_directory(self):
        (self.root / "index.html").write_text('<video src="assets/../private.mp4"></video>')
        with self.assertRaises(ValueError):
            self.prepare()

    def test_oversized_video_does_not_publish_an_unusable_release(self):
        with (self.root / "assets/bag.mp4").open("wb") as stream:
            stream.truncate(20 * 1024 * 1024 + 1)
        with self.assertRaisesRegex(ValueError, "20 MiB"):
            self.prepare()


if __name__ == "__main__":
    unittest.main()
