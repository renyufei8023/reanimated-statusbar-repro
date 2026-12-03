#!/usr/bin/env bash
# Prints the legacy vsysui flags and the modern appearance (apr) flags
# for the focused app window. On API 30-34 the bug shows as:
#   vsysui=... LIGHT_STATUS_BAR ...
#   apr=LIGHT_NAVIGATION_BARS              <-- missing LIGHT_STATUS_BARS
set -euo pipefail
PKG=${1:-com.repro.reanimatedstatusbar}
adb shell dumpsys window "$PKG" | grep -E 'vsysui=|apr=' | head -2
