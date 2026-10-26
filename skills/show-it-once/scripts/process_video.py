#!/usr/bin/env python3
"""
Script auxiliar da skill Show It Once.
Extrai frames onde a tela muda usando ffmpeg e sincroniza com a transcricao
de audio (com timestamps) para gerar um relatorio timeline.md e timeline.json.
"""

import argparse
import json
import os
import re
import shutil
import subprocess
import sys
from pathlib import Path


def check_dependency(cmd: str) -> bool:
    return shutil.which(cmd) is not None


def extract_scene_frames(video_path: Path, frames_dir: Path, threshold: float = 0.10, max_frames: int = 40):
    """
    Extrai frames sempre que houver mudanca visual na tela (scene > threshold),
    mais o primeiro frame (t=0), retornando a lista de dicts com arquivo e timestamp.
    """
    frames_dir.mkdir(parents=True, exist_ok=True)
    for previous_frame in frames_dir.glob("frame_*.png"):
        previous_frame.unlink()
    output_pattern = str(frames_dir / "frame_%04d.png")

    filter_expr = f"select='eq(n,0)+gt(scene,{threshold})',showinfo"
    cmd = [
        "ffmpeg",
        "-hide_banner",
        "-i",
        str(video_path),
        "-vf",
        filter_expr,
        "-vsync",
        "vfr",
        "-frames:v",
        str(max_frames),
        output_pattern,
        "-y",
    ]

    proc = subprocess.run(cmd, stdout=subprocess.PIPE, stderr=subprocess.PIPE, text=True)
    if proc.returncode != 0:
        raise RuntimeError(f"FFmpeg falhou ao extrair os frames: {proc.stderr.strip()}")
    stderr_output = proc.stderr

    timestamps = []
    pts_time_pattern = re.compile(r"pts_time:([0-9.]+)")
    for line in stderr_output.splitlines():
        if "Parsed_showinfo" in line and "pts_time:" in line:
            match = pts_time_pattern.search(line)
            if match:
                timestamps.append(float(match.group(1)))

    frame_files = sorted(frames_dir.glob("frame_*.png"))
    frames_info = []
    for idx, frame_file in enumerate(frame_files):
        ts = timestamps[idx] if idx < len(timestamps) else float(idx)
        new_name = frames_dir / f"frame_{idx + 1:03d}_{ts:06.1f}s.png"
        frame_file.rename(new_name)
        frames_info.append({
            "index": idx + 1,
            "timestamp": round(ts, 2),
            "file": str(new_name),
        })

    return frames_info


def transcribe_audio(video_path: Path, output_dir: Path):
    """
    Tenta transcrever o audio do video com timestamps usando:
    1. faster-whisper (Python package)
    2. openai-whisper (Python package ou CLI)
    Retorna uma lista de segmentos: [{"start": float, "end": float, "text": str}]
    """
    segments_list = []

    try:
        from faster_whisper import WhisperModel
    except ImportError:
        pass
    else:
        model = WhisperModel("base", device="cpu", compute_type="int8")
        segments, _ = model.transcribe(str(video_path), beam_size=5)
        for seg in segments:
            segments_list.append({
                "start": round(float(seg.start), 2),
                "end": round(float(seg.end), 2),
                "text": seg.text.strip(),
            })
        return segments_list

    try:
        import whisper
    except ImportError:
        pass
    else:
        model = whisper.load_model("base")
        result = model.transcribe(str(video_path))
        for seg in result.get("segments", []):
            segments_list.append({
                "start": round(float(seg["start"]), 2),
                "end": round(float(seg["end"]), 2),
                "text": seg["text"].strip(),
            })
        return segments_list

    if check_dependency("whisper"):
        cmd = [
            "whisper",
            str(video_path),
            "--model",
            "base",
            "--output_format",
            "json",
            "--output_dir",
            str(output_dir),
        ]
        proc = subprocess.run(cmd, stdout=subprocess.PIPE, stderr=subprocess.PIPE, text=True)
        if proc.returncode != 0:
            raise RuntimeError(f"Whisper falhou ao transcrever o vídeo: {proc.stderr.strip()}")
        json_file = output_dir / f"{video_path.stem}.json"
        if not json_file.exists():
            raise RuntimeError("Whisper terminou sem gerar o arquivo de transcrição esperado.")
        data = json.loads(json_file.read_text(encoding="utf-8"))
        for seg in data.get("segments", []):
            segments_list.append({
                "start": round(float(seg["start"]), 2),
                "end": round(float(seg["end"]), 2),
                "text": seg["text"].strip(),
            })
        return segments_list

    return segments_list


def align_frames_with_speech(frames, segments):
    """
    Associa cada frame ao trecho de fala que ocorreu entre o timestamp daquele frame
    e o proximo frame (com pequena margem de 1.5s antes).
    """
    timeline = []
    for i, frame in enumerate(frames):
        t_start = max(0.0, frame["timestamp"] - 1.5)
        t_end = frames[i + 1]["timestamp"] if i + 1 < len(frames) else float("inf")

        matching_texts = [
            f"[{seg['start']}s - {seg['end']}s] {seg['text']}"
            for seg in segments
            if seg["end"] >= t_start and seg["start"] <= t_end
        ]

        timeline.append({
            "step": frame["index"],
            "timestamp": frame["timestamp"],
            "frame_path": frame["file"],
            "spoken_context": " ".join(matching_texts) if matching_texts else "(Sem fala detectada neste instante)",
        })
    return timeline


def main():
    parser = argparse.ArgumentParser(description="Processa video para a skill Show It Once.")
    parser.add_argument("video", help="Caminho para o arquivo de video gravado.")
    parser.add_argument("--output-dir", default="./show_it_once_output", help="Diretorio de saida.")
    parser.add_argument("--threshold", type=float, default=0.10, help="Sensibilidade de mudanca de cena (0.05 a 0.30).")
    parser.add_argument("--max-frames", type=int, default=40, help="Maximo de frames extraidos.")
    args = parser.parse_args()

    video_path = Path(args.video).expanduser().resolve()
    if not video_path.exists():
        print(f"Erro: Arquivo de video nao encontrado em {video_path}", file=sys.stderr)
        sys.exit(1)

    if not check_dependency("ffmpeg"):
        print("Erro: ffmpeg nao encontrado no sistema. Instale com 'brew install ffmpeg' ou 'apt install ffmpeg'.", file=sys.stderr)
        sys.exit(1)

    output_dir = Path(args.output_dir).expanduser().resolve()
    frames_dir = output_dir / "frames"
    output_dir.mkdir(parents=True, exist_ok=True)

    print(f"[1/3] Extraindo mudancas de tela de {video_path.name}...")
    frames = extract_scene_frames(video_path, frames_dir, threshold=args.threshold, max_frames=args.max_frames)

    print("[2/3] Transcrevendo narracao com timestamps...")
    transcription_error = None
    try:
        segments = transcribe_audio(video_path, output_dir)
    except Exception as error:
        segments = []
        transcription_error = f"{type(error).__name__}: {error}"
        print(f"Aviso: a transcricao nao foi concluida: {transcription_error}", file=sys.stderr)

    frame_limit_reached = len(frames) >= args.max_frames

    print("[3/3] Sincronizando telas e voz...")
    timeline = align_frames_with_speech(frames, segments)

    json_path = output_dir / "timeline.json"
    json_path.write_text(json.dumps({
        "video": str(video_path),
        "total_frames": len(frames),
        "frame_limit": args.max_frames,
        "frame_limit_reached": frame_limit_reached,
        "total_speech_segments": len(segments),
        "transcription_error": transcription_error,
        "timeline": timeline,
        "full_transcript": segments,
    }, indent=2, ensure_ascii=False), encoding="utf-8")

    md_lines = [
        f"# Timeline Sincronizada - {video_path.name}",
        "",
        f"- **Total de mudancas de tela capturadas**: {len(frames)}",
        f"- **Segmentos de voz transcritos**: {len(segments)}",
        "",
        "## Passo a Passo Visual + Narracao",
        "",
    ]

    if frame_limit_reached:
        md_lines.extend([
            "## Aviso sobre Limite de Frames",
            "",
            f"O limite de {args.max_frames} frames foi atingido; podem existir outras mudancas de tela. Aumente `--max-frames` e processe novamente para revisar a gravacao completa.",
            "",
        ])

    for item in timeline:
        md_lines.extend([
            f"### Mudanca #{item['step']} (t = {item['timestamp']}s)",
            f"- **Frame**: `{item['frame_path']}`",
            f"- **O que foi dito**: {item['spoken_context']}",
            "",
        ])

    if transcription_error:
        md_lines.extend([
            "## Aviso sobre Transcricao",
            "",
            f"A transcricao nao foi concluida: {transcription_error}",
            "",
        ])
    elif not segments:
        md_lines.extend([
            "## Aviso sobre Transcricao",
            "",
            "Nenhum trecho de voz foi transcrito. Confira se o video contem narracao e se um motor Whisper esta instalado.",
            "Para instalar uma opcao, execute `python -m pip install faster-whisper`.",
            "",
        ])

    md_path = output_dir / "timeline.md"
    md_path.write_text("\n".join(md_lines), encoding="utf-8")

    print(f"Concluido! Relatorio salvo em: {md_path}")


if __name__ == "__main__":
    main()
