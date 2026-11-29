#!/usr/bin/env bash
# Start the local site (double-click, or: bash up.sh). Never starts a second copy.
cd "$(dirname "$0")" || exit 1
ROOT="$(pwd -W 2>/dev/null || pwd)"
export ROOT
ps_() { powershell.exe -NoProfile -NonInteractive -OutputFormat Text -EncodedCommand "$(printf '%s' "\$ProgressPreference='SilentlyContinue'; $1" | iconv -t UTF-16LE | base64 -w0)"; }
done_() { echo; [ -n "${NO_PAUSE:-}" ] || read -rp "กด Enter เพื่อปิดหน้าต่างนี้" _; exit "$1"; }
open_() { [ -n "${NO_OPEN:-}" ] || explorer.exe "$1" >/dev/null 2>&1; }
site_ports() { # ports that a dev server of THIS folder listens on
  ps_ '
    $r=$env:ROOT.Replace("\","/")
    Get-CimInstance Win32_Process | Where-Object { $_.Name -eq "node.exe" } | Where-Object { $c="$($_.CommandLine)".Replace("\","/"); $c -like "*$r/node_modules/*astro*" -and $c -match "\sdev(\s|$)" } |
      ForEach-Object { Get-NetTCPConnection -State Listen -OwningProcess $_.ProcessId -ErrorAction SilentlyContinue } |
      Select-Object -ExpandProperty LocalPort -Unique' 2>/dev/null | tr -d '\r'
}
port=$(site_ports | sort -n | head -1)
if [ -n "$port" ]; then
  echo "เว็บเปิดอยู่แล้ว: http://localhost:$port/"; open_ "http://localhost:$port/"; done_ 0
fi
[ -f node_modules/astro/astro.js ] || { echo "ยังไม่ได้ลงแพ็กเกจ รัน npm install ก่อน"; done_ 1; }
busy=" $(netstat -ano | tr -d '\r' | awk '$4=="LISTENING"{n=split($2,a,":"); print a[n]}' | sort -u | tr '\n' ' ') "
port=4321
while [[ "$busy" == *" $port "* ]]; do
  echo "port $port มีโปรแกรมอื่นใช้อยู่ ลองตัวถัดไป"; port=$((port + 1))
  [ "$port" -gt 4360 ] && { echo "หา port ว่างไม่ได้ (4321-4360)"; done_ 1; }
done
mkdir -p .astro; export PORT="$port" NODE="$(cygpath -w "$(command -v node)")"
ps_ '
  Start-Process -WindowStyle Hidden -FilePath $env:NODE -WorkingDirectory $env:ROOT `
    -ArgumentList "`"$($env:ROOT)/node_modules/astro/astro.js`" dev --port $($env:PORT)" `
    -RedirectStandardOutput "$($env:ROOT)/.astro/up.log" -RedirectStandardError "$($env:ROOT)/.astro/up.err.log"'
echo "กำลังเปิดเว็บที่ port $port ..."
for _ in $(seq 60); do
  if curl -s -o /dev/null -m 5 "http://localhost:$port/"; then
    got=$(site_ports | sort -n | head -1); port="${got:-$port}"
    echo "เปิดแล้ว: http://localhost:$port/"; open_ "http://localhost:$port/"; done_ 0
  fi
  sleep 1
done
echo "เปิดไม่สำเร็จ ข้อความล่าสุด:"; tail -15 .astro/up.log .astro/up.err.log; done_ 1
