-- Seed data: 3 stores + products
INSERT INTO stores (name, city, state, address, phone, slug) VALUES
('Agrocenter Central','Campina Grande','PB','Rua A, 123','(83)99999-0000','agrocenter-central'),
('Distribuidora Campo','Cruz do Espírito Santo','PB','Av B, 456','(83)98888-1111','distribuidora-campo'),
('Casa do Produtor','João Pessoa','PB','Rua C, 789','(83)97777-2222','casa-do-produtor');

INSERT INTO products (store_id, sku, name, description, category, price, stock, image_url) VALUES
(1,'RAC-001','Ração Bovinos 25kg','Ração para bovinos, energia e proteína equilibrada','Rações',150.00,20,''),
(1,'SEM-001','Semente de Soja 20kg','Semente tratada para alta germinação','Sementes',180.00,50,''),
(2,'ADB-001','Adubo NPK 20kg','Adubo NPK completo para uso agrícola','Adubos',95.00,30,''),
(2,'VAC-001','Vacina contra Brucelose','Vacina frigorificada, uso veterinário','Medicamentos',25.00,100,''),
(3,'FER-001','Fertilizante foliar 5L','Fertilizante para aplicação foliar','Fertilizantes',65.00,40,'');
