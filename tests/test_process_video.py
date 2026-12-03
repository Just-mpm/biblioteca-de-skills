import json
import sys
import tempfile
import unittest
from pathlib import Path
from types import SimpleNamespace
from unittest.mock import patch

SCRIPT_DIRECTORY = Path(__file__).resolve().parents[1] / "skills" / "show-it-once" / "scripts"
sys.path.insert(0, str(SCRIPT_DIRECTORY))

import process_video


class ProcessVideoTests(unittest.TestCase):
    def test_reprocessing_clears_previous_frames(self):
        with tempfile.TemporaryDirectory() as temporary_directory:
            frames_directory = Path(temporary_directory) / "frames"

            def create_frame(command, **_kwargs):
                output_pattern = Path(command[-2])
                output_pattern.parent.mkdir(parents=True, exist_ok=True)
                (output_pattern.parent / "frame_0001.png").write_bytes(b"frame")
                return SimpleNamespace(
                    returncode=0,
                    stderr="[Parsed_showinfo_0 @ test] n: 0 pts_time:0.000",
                )

            with patch.object(process_video.subprocess, "run", side_effect=create_frame):
                first_result = process_video.extract_scene_frames(Path("video.mp4"), frames_directory)
                second_result = process_video.extract_scene_frames(Path("video.mp4"), frames_directory)

            self.assertEqual(len(first_result), 1)
            self.assertEqual(len(second_result), 1)
            self.assertEqual(len(list(frames_directory.glob("frame_*.png"))), 1)

    def test_transcription_failure_still_writes_report(self):
        with tempfile.TemporaryDirectory() as temporary_directory:
            temporary_path = Path(temporary_directory)
            video_path = temporary_path / "video.mp4"
            video_path.touch()
            output_directory = temporary_path / "output"

            with (
                patch.object(process_video.sys, "argv", ["process_video.py", str(video_path), "--output-dir", str(output_directory)]),
                patch.object(process_video, "check_dependency", return_value=True),
                patch.object(process_video, "extract_scene_frames", return_value=[]),
                patch.object(process_video, "transcribe_audio", side_effect=RuntimeError("model unavailable")),
            ):
                process_video.main()

            report = json.loads((output_directory / "timeline.json").read_text(encoding="utf-8"))
            markdown = (output_directory / "timeline.md").read_text(encoding="utf-8")
            self.assertIn("model unavailable", report["transcription_error"])
            self.assertIn("A transcricao nao foi concluida", markdown)

    def test_frame_limit_is_reported(self):
        with tempfile.TemporaryDirectory() as temporary_directory:
            temporary_path = Path(temporary_directory)
            video_path = temporary_path / "video.mp4"
            video_path.touch()
            output_directory = temporary_path / "output"
            frames = [
                {"index": index, "timestamp": float(index), "file": f"frame_{index}.png"}
                for index in range(1, 41)
            ]

            with (
                patch.object(process_video.sys, "argv", ["process_video.py", str(video_path), "--output-dir", str(output_directory)]),
                patch.object(process_video, "check_dependency", return_value=True),
                patch.object(process_video, "extract_scene_frames", return_value=frames),
                patch.object(process_video, "transcribe_audio", return_value=[]),
            ):
                process_video.main()

            report = json.loads((output_directory / "timeline.json").read_text(encoding="utf-8"))
            markdown = (output_directory / "timeline.md").read_text(encoding="utf-8")
            self.assertTrue(report["frame_limit_reached"])
            self.assertIn("Aviso sobre Limite de Frames", markdown)


if __name__ == "__main__":
    unittest.main()