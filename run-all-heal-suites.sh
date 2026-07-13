#!/usr/bin/env bash

set -uo pipefail

BASE_URL="http://uitestingplayground.com"
SUITES_DIR="e2e/suites"
LOG_DIR="logs/qa-core-heal"
TIMESTAMP="$(date +%Y%m%d-%H%M%S)"
COMBINED_LOG="${LOG_DIR}/all-suites-${TIMESTAMP}.log"

mkdir -p "${LOG_DIR}"

if [[ ! -d "${SUITES_DIR}" ]]; then
  echo "Error: suites directory not found at ${SUITES_DIR}" >&2
  exit 1
fi

SUITE_FILES=()
while IFS= read -r suite_path; do
  SUITE_FILES+=("${suite_path}")
done < <(find "${SUITES_DIR}" -maxdepth 1 -type f -name "*.spec.ts" | sort)

if [[ ${#SUITE_FILES[@]} -eq 0 ]]; then
  echo "No suite files found in ${SUITES_DIR}" | tee -a "${COMBINED_LOG}"
  exit 1
fi

echo "Running qa-core-heal for ${#SUITE_FILES[@]} suite(s)" | tee "${COMBINED_LOG}"
echo "Base URL: ${BASE_URL}" | tee -a "${COMBINED_LOG}"
echo "Started at: $(date)" | tee -a "${COMBINED_LOG}"

fail_count=0

for suite_file in "${SUITE_FILES[@]}"; do
  suite_name="$(basename "${suite_file}" .spec.ts)"
  suite_log="${LOG_DIR}/${suite_name}-${TIMESTAMP}.log"

  {
    echo
    echo "============================================================"
    echo "Suite: ${suite_file}"
    echo "Command: npx qa-core-heal ${suite_file} --base-url ${BASE_URL} --dry-run"
    echo "Started: $(date)"
    echo "============================================================"
  } | tee -a "${COMBINED_LOG}"

  npx qa-core-heal "${suite_file}" --base-url "${BASE_URL}" --dry-run 2>&1 | tee "${suite_log}" | tee -a "${COMBINED_LOG}"
  exit_code=${PIPESTATUS[0]}

  if [[ ${exit_code} -ne 0 ]]; then
    echo "Result: FAILED (${exit_code}) for ${suite_file}" | tee -a "${COMBINED_LOG}"
    ((fail_count+=1))
  else
    echo "Result: PASSED for ${suite_file}" | tee -a "${COMBINED_LOG}"
  fi
done

echo | tee -a "${COMBINED_LOG}"
echo "Finished at: $(date)" | tee -a "${COMBINED_LOG}"
echo "Failures: ${fail_count}" | tee -a "${COMBINED_LOG}"
echo "Combined log: ${COMBINED_LOG}" | tee -a "${COMBINED_LOG}"

if [[ ${fail_count} -gt 0 ]]; then
  exit 1
fi

exit 0