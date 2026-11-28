-- Sample electronics inventory data. Clearly identify this as seed/demo data.
INSERT INTO categories(name) VALUES('Microcontrollers'),('Sensors'),('Modules'),('Displays');
INSERT INTO suppliers(name,email,phone,status,lead_time_days) VALUES('CircuitHub Electronics','sales@circuithub.example','+91-80000-00001','ACTIVE',5),('Maker Components','orders@maker.example','+91-80000-00002','ACTIVE',7);
INSERT INTO warehouses(name,location) VALUES('Main Warehouse','Central'),('East Depot','East'),('West Hub','West');
INSERT INTO customers(name,email,phone) VALUES('Walk-in Customer','walkin@local.example',''),('Academic Lab','lab@local.example','');
INSERT INTO products(sku,name,category_id,brand,supplier_id,warehouse_id,purchase_price_paise,selling_price_paise,quantity,reorder_threshold,max_stock,unit,gst_percent,barcode,status) VALUES
('ESP32-001','ESP32 Dev Module',1,'Espressif',1,1,62000,89900,48,15,100,'piece',18,'890000000001','ACTIVE'),
('ARDUINO-UNO','Arduino UNO R3',1,'Arduino',1,1,125000,169900,12,20,80,'piece',18,'890000000002','ACTIVE'),
('ESP8266-NM','ESP8266 NodeMCU',1,'Espressif',1,2,42000,64900,34,12,90,'piece',18,'890000000003','ACTIVE'),
('MPU6050','MPU6050 Sensor',2,'Generic',2,2,28000,45000,8,10,70,'piece',18,'890000000004','ACTIVE'),
('DHT11','DHT11 Temperature Sensor',2,'Generic',2,1,15000,29900,64,15,120,'piece',18,'890000000005','ACTIVE'),
('HCSR04','HC-SR04 Ultrasonic',2,'Generic',2,3,48000,75000,0,12,60,'piece',18,'890000000006','ACTIVE'),
('RFID-RC522','RFID RC522',3,'Generic',2,3,35000,59900,25,8,70,'piece',18,'890000000007','ACTIVE'),
('INA219','INA219 Power Monitor',3,'Adafruit',1,2,39000,65000,18,8,50,'piece',18,'890000000008','ACTIVE'),
('OLED-128','OLED Display 0.96',4,'Generic',1,1,33000,59000,41,10,80,'piece',18,'890000000009','ACTIVE'),
('LCD-16X2','LCD 16x2',4,'Generic',1,3,110000,149900,22,10,50,'piece',18,'890000000010','ACTIVE');
INSERT INTO warehouse_stock(warehouse_id,product_id,quantity) SELECT warehouse_id,id,quantity FROM products;
INSERT INTO stock_alerts(product_id,alert_type) SELECT id,CASE WHEN quantity=0 THEN 'OUT_OF_STOCK' ELSE 'LOW_STOCK' END FROM products WHERE quantity<=reorder_threshold;
