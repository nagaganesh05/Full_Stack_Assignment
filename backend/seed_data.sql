INSERT INTO menus (menu_id, menu_name) VALUES
(1,'Food'),
(2,'Drinks');

INSERT INTO categories(category_id,category_name,menu_id) VALUES
(1,'Starters',1),
(2,'Soft Drinks',2),
(3,'Mains',1),
(4,'Desserts',2),
(5,'Hot Drinks',2);

INSERT INTO items
(item_id,item_name,category_id,menu_id,size,price)
VALUES
(1,'Item1',1,1,'Small, Large','1.50,2.50'),
(2,'Item2',1,1,NULL,'3'),
(3,'Item3',2,2,NULL,'2.5'),
(4,'Item4',2,2,NULL,'1.5'),
(5,'Item5',2,1,NULL,'1'),
(6,'Item6',3,1,'Small, Large','2.50,3.60'),
(7,'Item7',3,1,NULL,'2.5'),
(8,'Item8',4,2,'Small, Large','3.75,6.5'),
(9,'Item9',4,2,NULL,'1.5'),
(10,'Item10',5,2,NULL,'2');



INSERT INTO order_history
(id,order_date,order_id,item_id,size,price,qty,order_status,total)
VALUES

(1,'2025-10-01',10,2,NULL,2.50,1,'Completed',2.50),

(2,'2025-10-01',10,3,NULL,1.50,2,'Completed',3.00),

(3,'2025-10-01',10,1,'Small',3.75,1,'Completed',3.75),

(4,'2025-10-01',11,5,NULL,2.75,1,'Completed',2.75),

(5,'2025-10-01',11,6,NULL,1.75,2,'Completed',3.50),

(6,'2025-10-01',11,2,NULL,2.50,1,'Completed',2.50),

(7,'2025-10-01',11,3,NULL,3.50,1,'Completed',3.50),

(8,'2025-10-01',11,4,NULL,3.75,2,'Completed',7.50),

(9,'2025-10-01',11,5,NULL,1.50,1,'Completed',1.50),

(10,'2025-10-01',12,6,'Large',5.50,2,'Completed',11.00),

(11,'2025-10-01',12,7,NULL,2.50,1,'Completed',2.50),

(12,'2025-10-01',12,1,'Large',3.50,1,'Completed',3.50),

(13,'2025-10-01',13,1,'Small',2.75,2,'Completed',5.50),

(14,'2025-10-01',13,6,'Small',1.50,1,'Completed',1.50),

(15,'2025-10-01',13,8,'Small',3.50,1,'Completed',3.50);



INSERT INTO payments
(id,payment_date,payment_id,order_id,amount_due,tips,discount,total_paid,payment_type,payment_status)
VALUES

(1,'2025-10-01',100,10,9.25,0,0,9.25,'Card','Completed'),

(2,'2025-10-01',101,11,21.25,0,0,10,'Cash','Completed'),

(3,'2025-10-01',102,11,21.25,0,0,11.25,'Card','Completed'),

(4,'2025-10-02',103,12,17,3,4,16,'Card','Completed'),

(5,'2025-10-03',104,13,15.5,0,2,13.5,'Card','Completed'),

(6,'2025-10-01',105,14,42.8193,0,0,20,'Cash','Completed'),

(7,'2025-10-01',106,14,42.8193,0,0,22.82,'Card','Completed'),

(8,'2025-10-02',107,15,5.136,0,0,5.14,'Card','Refunded'),

(9,'2025-10-03',108,16,19.758,0,0,10,'Cash','Completed'),

(10,'2025-10-03',109,16,19.758,0,0,9.76,'Card','Completed'),

(11,'2025-10-01',110,17,10.8918,0,0,10.9,'Card','Completed'),

(12,'2025-10-05',111,18,26.33588,2,0,25,'Cash','Completed'),

(13,'2025-10-05',115,18,26.33588,0,0,3.34,'Card','Completed'),

(14,'2025-10-01',116,19,72.13188,0,0,50,'Cash','Completed'),

(15,'2025-10-01',119,19,72.13188,0,0,22.13,'Card','Completed'),

(16,'2025-10-01',120,20,52.2573,0,0,25,'Cash','Completed'),

(17,'2025-10-01',121,20,52.2573,0,0,27.28,'Card','Completed');