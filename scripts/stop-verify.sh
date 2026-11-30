#!/bin/sh
# Claude Code Stop hook: the agent cannot end its turn while the fast checks
# fail. `stop_hook_active` is true when this hook already sent it back once:
# let it stop then, so a failure it cannot fix does not loop.
input=$(cat)
case "$input" in
  *'"stop_hook_active":true'* | *'"stop_hook_active": true'*) exit 0 ;;
esac

cd "$CLAUDE_PROJECT_DIR" || exit 0
output=$(pnpm -s verify:fast 2>&1) && exit 0

printf 'verify:fast fails, fix it before stopping:\n%s\n' "$output" | tail -60 >&2
exit 2
