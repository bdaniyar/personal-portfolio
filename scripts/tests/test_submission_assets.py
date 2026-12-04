"""Real checker subprocesses on an isolated local clone; no fixture enters the website."""
import json
import shutil
import struct
import subprocess
import tempfile
import unittest
import zlib
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]


def png(metadata=b''):
    def chunk(kind, body):
        return struct.pack('>I', len(body)) + kind + body + struct.pack('>I', zlib.crc32(kind + body) & 0xffffffff)
    header = chunk(b'IHDR', struct.pack('>IIBBBBB', 1, 1, 8, 6, 0, 0, 0))
    text = chunk(b'tEXt', b'Comment\0' + metadata) if metadata else b''
    return b'\x89PNG\r\n\x1a\n' + header + text + chunk(b'IDAT', zlib.compress(b'\0\xff\xff\xff\xff')) + chunk(b'IEND', b'')


class SubmissionAssets(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.temporary = tempfile.TemporaryDirectory(prefix='portfolio-checker-')
        cls.checkout = Path(cls.temporary.name) / 'checkout'
        subprocess.run(['git', 'clone', '--quiet', '--shared', str(ROOT), str(cls.checkout)], check=True, capture_output=True)
        # Exercise the actual working checker, including this phase's uncommitted correction.
        shutil.copyfile(ROOT / 'scripts/validate-submission.py', cls.checkout / 'scripts/validate-submission.py')
        cls.media = cls.checkout / 'frontend/public/media'
        cls.media.mkdir(exist_ok=True)
        cls.identifier = json.loads((cls.checkout / 'submission.json').read_text())['student_id'].encode()

    @classmethod
    def tearDownClass(cls):
        cls.temporary.cleanup()

    def tearDown(self):
        for path in self.media.glob('review-fixture.*'):
            path.unlink()

    def checker(self):
        return subprocess.run(['python3', 'scripts/validate-submission.py'], cwd=self.checkout, capture_output=True, text=True)

    def test_valid_binary_png_does_not_crash(self):
        (self.media / 'review-fixture.png').write_bytes(png())
        result = self.checker()
        self.assertEqual(result.returncode, 0, result.stdout + result.stderr)

    def test_text_identifier_remains_rejected(self):
        (self.media / 'review-fixture.txt').write_bytes(self.identifier)
        result = self.checker()
        self.assertNotEqual(result.returncode, 0)
        self.assertIn('Submission identifier in site source:', result.stdout)

    def test_binary_metadata_identifier_remains_rejected(self):
        (self.media / 'review-fixture.png').write_bytes(png(self.identifier))
        result = self.checker()
        self.assertNotEqual(result.returncode, 0)
        self.assertIn('Submission identifier in site source:', result.stdout)
        self.assertNotIn('UnicodeDecodeError', result.stderr)

    def test_image_metadata_requires_separate_review(self):
        (self.media / 'review-fixture.png').write_bytes(png(b'Synthetic test metadata'))
        target = '.private/asset-audit.json'
        result = subprocess.run(['python3', 'scripts/audit-source.py', '--output', target], cwd=self.checkout, capture_output=True, text=True)
        self.assertEqual(result.returncode, 1, result.stdout + result.stderr)
        report = json.loads((self.checkout / target).read_text())
        self.assertIn({'path': 'frontend/public/media/review-fixture.png', 'chunk': 'tEXt'}, report['imageMetadataChunks'])


if __name__ == '__main__':
    unittest.main()
