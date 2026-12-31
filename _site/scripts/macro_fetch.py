# -*- coding: utf-8 -*-
"""宏观数据抓取脚本（AKShare 数据源）。
两种用法：
  1) 静态部署：python macro_fetch.py > macro-data.json（GitHub Actions 定时调用）
  2) 本地服务：被 macro-api-server.mjs 调用，输出 JSON 到 stdout
输出格式：{updatedAt, sources, items, errors}
"""
import json
import sys
from datetime import datetime, timezone

import akshare as ak


def _num(v):
    """安全转 float，失败返回 None。"""
    try:
        f = float(v)
        return f if f == f else None  # NaN 过滤
    except (TypeError, ValueError):
        return None


def _r2(v):
    """保留 2 位小数，None 透传。"""
    return None if v is None else round(v, 2)


def fetch_gdp():
    df = ak.macro_china_gdp()
    latest = df.iloc[0]
    return {
        "key": "gdp",
        "name": "GDP 增速",
        "value": _num(latest["国内生产总值-同比增长"]),
        "unit": "%",
        "mom": None,  # 季度数据无环比
        "yoy": None,  # 同比即当期值本身
        "period": str(latest["季度"]),
        "source": "AKShare · 国家统计局",
    }


def fetch_cpi():
    df = ak.macro_china_cpi()
    latest = df.iloc[0]
    return {
        "key": "cpi",
        "name": "CPI 同比",
        "value": _num(latest["全国-同比增长"]),
        "unit": "%",
        "mom": _r2(_num(latest["全国-环比增长"])),
        "yoy": None,  # 同比即当期值本身
        "period": str(latest["月份"]),
        "source": "AKShare · 国家统计局",
    }


def fetch_ppi():
    df = ak.macro_china_ppi()
    latest = df.iloc[0]
    return {
        "key": "ppi",
        "name": "PPI 同比",
        "value": _num(latest["当月同比增长"]),
        "unit": "%",
        "mom": None,
        "yoy": None,  # 同比即当期值本身
        "period": str(latest["月份"]),
        "source": "AKShare · 国家统计局",
    }


def fetch_pmi():
    df = ak.macro_china_pmi()
    latest = df.iloc[0]
    return {
        "key": "pmi",
        "name": "PMI 制造业",
        "value": _num(latest["制造业-指数"]),
        "unit": "指数",
        "mom": None,
        "yoy": _r2(_num(latest["制造业-同比增长"])),
        "period": str(latest["月份"]),
        "source": "AKShare · 国家统计局",
    }


def fetch_m2():
    df = ak.macro_china_money_supply_em()
    latest = df.iloc[0]
    return {
        "key": "m2",
        "name": "M2 同比",
        "value": _num(latest["货币和准货币(M2)-同比增长"]),
        "unit": "%",
        "mom": _r2(_num(latest["货币和准货币(M2)-环比增长"])),
        "yoy": None,  # 同比即当期值本身
        "period": str(latest["月份"]),
        "source": "AKShare · 央行",
    }


def fetch_shrzgm():
    # 注意：社融序列为升序（最旧在前），取尾部两期
    df = ak.macro_china_social_financing()
    latest = df.iloc[-1]
    prev = df.iloc[-2] if len(df) > 1 else None
    v = _num(latest["社会融资规模增量"])
    p = _num(prev["社会融资规模增量"]) if prev is not None else None
    return {
        "key": "shrzgm",
        "name": "社融增量",
        "value": v,
        "unit": "亿元",
        "mom": _r2((v - p)) if (v is not None and p is not None) else None,
        "yoy": None,
        "period": str(latest["月份"]),
        "source": "AKShare · 央行",
    }


FETCHERS = [fetch_gdp, fetch_cpi, fetch_ppi, fetch_pmi, fetch_m2, fetch_shrzgm]


def main():
    items, errors = [], []
    for fn in FETCHERS:
        try:
            items.append(fn())
        except Exception as e:  # 单个接口失败不影响整体
            errors.append(f"{fn.__name__}: {str(e)[:100]}")
    result = {
        "updatedAt": datetime.now(timezone.utc).isoformat(),
        "sources": {"akshare": "ok" if not errors else "partial"},
        "items": items,
        "errors": errors,
    }
    json.dump(result, sys.stdout, ensure_ascii=False)


if __name__ == "__main__":
    main()
