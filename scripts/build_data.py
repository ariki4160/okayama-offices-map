#!/usr/bin/env python3
"""data/offices_source.csv から src/data/clients.js を生成する。

緯度経度は、元データの lat/lng 列が空の行は国土地理院の住所検索API（無料）で取得し、
値がある行（住所検索が大字単位までしか特定できない庁舎）はその値を使う。
  使い方: python3 scripts/build_data.py
  出力:   src/data/clients.js
"""
import csv, json, sys, time, urllib.parse, urllib.request

API = "https://msearch.gsi.go.jp/address-search/AddressSearch?q="
# 岡山県の概ねの範囲（これを外れた結果は誤検索として扱う）
LAT = (34.2, 35.4)
LNG = (133.2, 134.5)


def geocode(address):
    url = API + urllib.parse.quote(address)
    with urllib.request.urlopen(url, timeout=20) as r:
        results = json.load(r)
    for item in results:
        lng, lat = item["geometry"]["coordinates"]
        if LAT[0] <= lat <= LAT[1] and LNG[0] <= lng <= LNG[1]:
            return lat, lng, item["properties"]["title"]
    return None


def main():
    rows = list(csv.DictReader(open("data/offices_source.csv", encoding="utf-8")))
    clients, failed = [], []
    for i, row in enumerate(rows, 1):
        if row["lat"] and row["lng"]:
            hit = (float(row["lat"]), float(row["lng"]), "元データの座標")
        else:
            hit = geocode(row["address"])
        if hit is None:
            failed.append(row["name"])
            print(f"NG  {row['name']}: {row['address']}", file=sys.stderr)
            continue
        lat, lng, title = hit
        print(f"OK  {row['name']}: {lat:.6f},{lng:.6f}  ({title})")
        clients.append({
            "id": i,
            "name": row["name"],
            "name_yomi": row["name_yomi"],
            "type": row["type"],
            "postal_code": row["postal_code"],
            "address": row["address"],
            "phone": row["phone"],
            "website": row["website"],
            "lat": round(lat, 6),
            "lng": round(lng, 6),
            "coord_source": row["coord_source"],
        })
        if not row["lat"]:
            time.sleep(0.3)
    if failed:
        sys.exit(f"緯度経度を取得できなかった件: {failed}")
    body = json.dumps(clients, ensure_ascii=False, indent=2)
    with open("src/data/clients.js", "w", encoding="utf-8") as f:
        f.write("// このファイルは scripts/build_data.py で生成される。直接編集しない。\n")
        f.write("// 元データ: data/offices_source.csv（各市町村の公式サイト）、座標: 国土地理院 住所検索API / OpenStreetMap\n")
        f.write(f"export const clients = {body};\n")
    print(f"{len(clients)}件を src/data/clients.js に出力")


main()
