import type { Product } from '../types';
export const sampleProducts: Product[]=[
{id:1,sku:'ESP32-001',name:'ESP32 Dev Module',category:'Microcontrollers',brand:'Espressif',quantity:48,reorderLevel:15,purchasePricePaise:62000,sellingPricePaise:89900,unitsSold:420,warehouse:'Main Warehouse'},
{id:2,sku:'ARDUINO-UNO',name:'Arduino UNO R3',category:'Microcontrollers',brand:'Arduino',quantity:12,reorderLevel:20,purchasePricePaise:125000,sellingPricePaise:169900,unitsSold:310,warehouse:'Main Warehouse'},
{id:3,sku:'ESP8266-NM',name:'ESP8266 NodeMCU',category:'Microcontrollers',brand:'Espressif',quantity:34,reorderLevel:12,purchasePricePaise:42000,sellingPricePaise:64900,unitsSold:280,warehouse:'East Depot'},
{id:4,sku:'MPU6050',name:'MPU6050 Sensor',category:'Sensors',brand:'Generic',quantity:8,reorderLevel:10,purchasePricePaise:28000,sellingPricePaise:45000,unitsSold:190,warehouse:'East Depot'},
{id:5,sku:'DHT11',name:'DHT11 Temperature Sensor',category:'Sensors',brand:'Generic',quantity:64,reorderLevel:15,purchasePricePaise:15000,sellingPricePaise:29900,unitsSold:520,warehouse:'Main Warehouse'},
{id:6,sku:'HCSR04',name:'HC-SR04 Ultrasonic',category:'Sensors',brand:'Generic',quantity:0,reorderLevel:12,purchasePricePaise:48000,sellingPricePaise:75000,unitsSold:175,warehouse:'West Hub'},
{id:7,sku:'RFID-RC522',name:'RFID RC522',category:'Modules',brand:'Generic',quantity:25,reorderLevel:8,purchasePricePaise:35000,sellingPricePaise:59900,unitsSold:145,warehouse:'West Hub'},
{id:8,sku:'INA219',name:'INA219 Power Monitor',category:'Modules',brand:'Adafruit',quantity:18,reorderLevel:8,purchasePricePaise:39000,sellingPricePaise:65000,unitsSold:130,warehouse:'East Depot'},
{id:9,sku:'OLED-128',name:'OLED Display 0.96',category:'Displays',brand:'Generic',quantity:41,reorderLevel:10,purchasePricePaise:33000,sellingPricePaise:59000,unitsSold:260,warehouse:'Main Warehouse'},
{id:10,sku:'LCD-16X2',name:'LCD 16x2',category:'Displays',brand:'Generic',quantity:22,reorderLevel:10,purchasePricePaise:110000,sellingPricePaise:149900,unitsSold:98,warehouse:'West Hub'}
];
export const formatPaise=(paise:number)=>`₹${(paise/100).toLocaleString('en-IN',{maximumFractionDigits:2})}`;
