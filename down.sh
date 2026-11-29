#!/usr/bin/env bash
# Stop every dev server of this folder, plus containers that belong to this folder only.
cd "$(dirname "$0")" || exit 1
ROOT="$(pwd -W 2>/dev/null || pwd)"
export ROOT
ps_() { powershell.exe -NoProfile -NonInteractive -OutputFormat Text -EncodedCommand "$(printf '%s' "\$ProgressPreference='SilentlyContinue'; $1" | iconv -t UTF-16LE | base64 -w0)"; }
n=$(ps_ '
  $r=$env:ROOT.Replace("\","/"); $k=0
  Get-CimInstance Win32_Process | Where-Object { $_.Name -eq "node.exe" } | Where-Object { $c="$($_.CommandLine)".Replace("\","/"); $c -like "*$r/node_modules/*astro*" -and $c -match "\s(dev|preview)(\s|$)" } |
    ForEach-Object { taskkill /PID $_.ProcessId /T /F | Out-Null; $k++ }
  $k' 2>/dev/null | tr -d '\r')
if [ "${n:-0}" -gt 0 ]; then echo "ปิดเว็บแล้ว ($n โปรเซส)"; else echo "ไม่มีเว็บเปิดอยู่"; fi
sleep 1; rm -f .astro/up.log .astro/up.err.log
for tool in docker podman; do
  command -v "$tool" >/dev/null 2>&1 || continue
  timeout 10 "$tool" ps -q >/dev/null 2>&1 || continue   # engine not running: nothing to clean
  ids=$("$tool" ps --format '{{.ID}}|{{.Label "com.docker.compose.project.working_dir"}}' 2>/dev/null | tr '\' '/' |
    awk -F'|' -v r="$ROOT" 'tolower($2)==tolower(r) || index(tolower($2), tolower(r) "/")==1 {print $1}')
  [ -n "$ids" ] && { "$tool" stop $ids >/dev/null && echo "หยุด container ของเว็บนี้ใน $tool แล้ว: $ids"; }
done
echo; [ -n "${NO_PAUSE:-}" ] || read -rp "กด Enter เพื่อปิดหน้าต่างนี้" _
