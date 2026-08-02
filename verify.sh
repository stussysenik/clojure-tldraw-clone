#!/usr/bin/env sh
# The cumulative gate. A gate is a script that exits non-zero, never a sentence.
# Every gate prints what it did NOT prove — a green board that implies more than
# it tested is worth less than a red one that is honest.
set -u

fail=0
pass() { printf '  PASS  %s\n' "$1"; }
fail() { printf '  FAIL  %s\n' "$1"; fail=1; }
gap()  { printf '  GAP   %s\n' "$1"; }

printf '\n=== GATES ===\n'

# --- tests: shadow-cljs :test build has :autorun true, so compiling runs them ---
if npx shadow-cljs compile test >/tmp/ctc_test.log 2>&1; then
  if grep -qE '[1-9][0-9]* failures|[1-9][0-9]* errors' /tmp/ctc_test.log; then
    fail "tests — assertions failed (see /tmp/ctc_test.log)"
  else
    pass "tests — $(grep -oE '[0-9]+ tests?, [0-9]+ assertions' /tmp/ctc_test.log | tail -1)"
  fi
else
  fail "tests — compile failed (see /tmp/ctc_test.log)"
fi

# --- build: the app must actually compile for release ---
if npx shadow-cljs release app >/tmp/ctc_build.log 2>&1; then
  pass "build — release app compiles"
else
  fail "build — release failed (see /tmp/ctc_build.log)"
fi

# --- what these gates do NOT prove ---
printf '\n=== NOT PROVEN ===\n'
command -v clj-kondo >/dev/null 2>&1 \
  && gap "lint — clj-kondo present but not wired into this gate" \
  || gap "lint — clj-kondo NOT INSTALLED; .clj-kondo/ config is unused"
gap "the face — no visual gate is self-certifiable; REVIEW is a user sitting"
gap "expr — no Expr type exists yet; CPU/GPU agreement is unwritten (see state.json)"
gap "hit-testing is AABB-only (geometry.cljs rect-contains?); no shape is tested exactly"

printf '\n'
[ "$fail" -eq 0 ] && printf 'GREEN\n' || printf 'RED\n'
exit "$fail"
