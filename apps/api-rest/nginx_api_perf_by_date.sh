#!/usr/bin/env bash

# ==========================================
# Nginx API 性能统计（按日期筛选）
# 用法：
#   ./nginx_api_perf_by_date.sh today api.log
#   ./nginx_api_perf_by_date.sh 2026-01-19 api.log
# ==========================================

DATE_ARG=$1
LOG_FILE=$2

if [[ -z "$DATE_ARG" || -z "$LOG_FILE" ]]; then
  echo "用法:"
  echo "  $0 today <logfile>"
  echo "  $0 YYYY-MM-DD <logfile>"
  exit 1
fi

if [[ ! -f "$LOG_FILE" ]]; then
  echo "日志文件不存在: $LOG_FILE"
  exit 1
fi

# 日期转换
if [[ "$DATE_ARG" == "today" ]]; then
  FILTER_DATE=$(date '+%d/%b/%Y')
else
  FILTER_DATE=$(date -d "$DATE_ARG" '+%d/%b/%Y' 2>/dev/null)
  if [[ -z "$FILTER_DATE" ]]; then
    echo "日期格式错误，应为 YYYY-MM-DD"
    exit 1
  fi
fi

echo "📅 统计日期: $FILTER_DATE"
echo "📄 日志文件: $LOG_FILE"
echo "---------------------------------------------"

awk -v day="$FILTER_DATE" '
$0 ~ day {
  match($0, /"[^"]+ ([^ ?]+)[^"]*"/, url)
  match($0, /rt=([0-9.]+)/, rt)

  if (url[1] && rt[1]) {
    sum[url[1]] += rt[1]
    cnt[url[1]]++
    if (rt[1] > max[url[1]]) max[url[1]] = rt[1]
  }
}
END {
  printf "%-45s %10s %10s %10s\n", "API_PATH", "AVG(s)", "MAX(s)", "COUNT"
  for (u in sum) {
    printf "%-45s %10.3f %10.3f %10d\n",
      u,
      sum[u]/cnt[u],
      max[u],
      cnt[u]
  }
}' "$LOG_FILE" | sort -k2 -nr