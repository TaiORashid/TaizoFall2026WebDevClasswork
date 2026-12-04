USE webdev_class;

-- Give the Oct 20 user a login (username/password columns were added Oct 27)
UPDATE users SET username = 'taizo', password = 'password123' WHERE name = 'Taizo Rashid';

-- The 3 watches shown on the Discover page (image is a link to the watch photo)
DROP TABLE IF EXISTS watches;
CREATE TABLE watches (
    id INT AUTO_INCREMENT PRIMARY KEY,
    ref_number VARCHAR(50),
    make VARCHAR(50),
    model VARCHAR(50),
    year INT,
    current_price INT,
    image VARCHAR(500)
);

INSERT INTO watches (ref_number, make, model, current_price, image) VALUES
    ('126720VTNR', 'Rolex', 'GMT-Master II', 15000, 'https://media.rolex.com/image/upload/q_auto/f_auto/t_v7-cover-majesty-landscape/c_limit,w_1200/v1/a677b2c664f6/catalogue/2026/upright-c/m126720vtnr-0001'),
    ('310.30.42.50.01.001', 'Omega', 'Speedmaster Moonwatch Professional', 7800, 'https://www.omegawatches.com/media/catalog/product/o/m/omega-speedmaster-moonwatch-professional-co-axial-master-chronometer-chronograph-42-mm-31030425001001-3ccf4a.png?w=700'),
    ('RA-AC0E01B', 'Orient', 'Maestro', 200, 'https://orient-watch.com/en/orient/collection/contemporary/others/RA-AC0E01B/product_en_file/file/RA-AC0E01B_main.webp');

-- Watches each user owns (this is the table the CRUD works on)
DROP TABLE IF EXISTS portfolio;
CREATE TABLE portfolio (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT,
    watch_id INT,
    purchase_price INT
);
