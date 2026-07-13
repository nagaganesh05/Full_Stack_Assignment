from db import get_connection

conn = get_connection()
cursor = conn.cursor()

# -----------------------
# MENUS
# -----------------------

menus = [
    (1, "Food"),
    (2, "Drinks")
]

cursor.executemany(
    "INSERT INTO menus(menu_id,menu_name) VALUES(%s,%s)",
    menus
)

# -----------------------
# CATEGORIES
# -----------------------

categories = [
    (1, "Starters", 1),
    (2, "Soft Drinks", 2),
    (3, "Mains", 1),
    (4, "Desserts", 2),
    (5, "Hot Drinks", 2)
]

cursor.executemany(
    "INSERT INTO categories(category_id,category_name,menu_id) VALUES(%s,%s,%s)",
    categories
)

# -----------------------
# ITEMS
# -----------------------

items = [

(1,'Item1',1,1,'Small, Large','1.50,2.50'),
(2,'Item2',1,1,None,'3'),
(3,'Item3',2,2,None,'2.5'),
(4,'Item4',2,2,None,'1.5'),
(5,'Item5',2,1,None,'1'),
(6,'Item6',3,1,'Small, Large','2.50,3.6'),
(7,'Item7',3,1,None,'2.5'),
(8,'Item8',4,2,'Small, Large','3.75,6.5'),
(9,'Item9',4,2,None,'1.5'),
(10,'Item10',5,2,None,'2')

]

cursor.executemany("""
INSERT INTO items
(item_id,item_name,category_id,menu_id,size,price)
VALUES(%s,%s,%s,%s,%s,%s)
""",items)

conn.commit()

print("Master Data Inserted Successfully")