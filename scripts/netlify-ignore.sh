#!/usr/bin/env bash
# Netlify's `ignore` command (see netlify.toml): exit 0 skips the build,
# exit 1 runs it.
#
# Skips a production build when the commits since the last production build
# change only files the site doesn't use: top-level Markdown (README,
# CHANGELOG, AGENTS.md), ds-inspection/ and .github/. Markdown under content/
# is site copy and always builds.
#
# Deploy Previews always build, so pull requests still report the
# netlify/eddieebeling/deploy-preview check that the "Protect master" ruleset
# requires. Whenever the answer is uncertain, the build runs.

if [ "${CONTEXT:-}" != "production" ]; then
  exit 1
fi

# Netlify sets CACHED_COMMIT_REF to COMMIT_REF when it builds without a cache,
# so there is nothing to compare against.
if [ -z "${CACHED_COMMIT_REF:-}" ] || [ -z "${COMMIT_REF:-}" ] || [ "$CACHED_COMMIT_REF" = "$COMMIT_REF" ]; then
  exit 1
fi

# The last built commit may be missing from a shallow clone.
if ! git cat-file -e "${CACHED_COMMIT_REF}^{commit}" 2>/dev/null; then
  exit 1
fi

if git diff --quiet "$CACHED_COMMIT_REF" "$COMMIT_REF" -- . \
  ':(exclude,glob)*.md' \
  ':(exclude)ds-inspection/' \
  ':(exclude).github/'; then
  echo "Only docs changed since ${CACHED_COMMIT_REF}: skipping the production build."
  exit 0
fi

exit 1
