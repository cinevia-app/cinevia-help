#!/usr/bin/env bash
# Starts the image the way deploy/compose.yml does (read-only, no rights) and asks one question over HTTP.
set -euo pipefail
c=$(docker run -d --read-only --cap-drop ALL --user 65534:65534 -p 127.0.0.1:18080:8080 "$1")
trap 'docker rm -f "$c" >/dev/null' EXIT
for _ in $(seq 1 30); do curl -fsS http://127.0.0.1:18080/health >/dev/null 2>&1 && break; sleep 1; done
curl -fsS http://127.0.0.1:18080/health; echo
answer=$(curl -fsS http://127.0.0.1:18080/mcp -H 'Content-Type: application/json' -H 'Accept: application/json, text/event-stream' \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"search_help","arguments":{"query":"What is Cinevia?"}}}')
grep -q 'Cinevia' <<<"$answer" || { echo "no answer: $answer"; exit 1; }
[ -z "$(docker logs "$c" 2>&1 | grep -i 'what is')" ] || { echo "the question is in the log"; exit 1; }
echo ok
