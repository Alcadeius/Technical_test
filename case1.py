fruits = [
    {"fruitId": 1, "fruitName": "Apel", "fruitType": "IMPORT", "stock": 10},
    {"fruitId": 2, "fruitName": "Kurma", "fruitType": "IMPORT", "stock": 20},
    {"fruitId": 3, "fruitName": "apel", "fruitType": "IMPORT", "stock": 50},
    {"fruitId": 4, "fruitName": "Manggis", "fruitType": "LOCAL", "stock": 100},
    {"fruitId": 5, "fruitName": "Jeruk Bali", "fruitType": "LOCAL", "stock": 10},
    {"fruitId": 5, "fruitName": "KURMA", "fruitType": "IMPORT", "stock": 20},
    {"fruitId": 5, "fruitName": "Salak", "fruitType": "LOCAL", "stock": 150},
]

# 1. Buah apa saja yang dimiliki Andi?
buah_dimiliki = [f["fruitName"] for f in fruits]

# 2. Pisah berdasarkan fruitType
wadah = {}
for f in fruits:
    wadah.setdefault(f["fruitType"], []).append(f["fruitName"])

# 3. Total stock tiap wadah
total_stock = {}
for f in fruits:
    total_stock[f["fruitType"]] = total_stock.get(f["fruitType"], 0) + f["stock"]

print("1. Buah dimiliki:", buah_dimiliki)
print("2. Wadah:", wadah)
print("3. Total stock:", total_stock)
print(
    "4. Komentar: Ada duplikasi fruitId (id=5), juga fruitName tidak konsisten kapitalisasi (Apel/apel/KURMA)."
)
