// Property total_price จากมากไปน้อย
db.pizzaOrders.find().sort({ total_price: -1 });
//Property created_at จากวันที่เก่าที่สุดไปใหม่ที่สุด
db.pizzaOrders.find().sort({ created_at: 1 });
