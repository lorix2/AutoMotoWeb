CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password TEXT NOT NULL,
    role VARCHAR(50) NOT NULL DEFAULT 'user'
);

INSERT INTO users (name, email, password, role)
VALUES (
    'Admin',
    'admin@automoto.be',
    '$argon2id$v=19$m=65536,t=3,p=4$651zrrUWglAKwfgfA2DMOQ$L/6YjXZTEbpS0hvMrm3cgaCS6iTkLhmuShRbDlIJUlI',
    'admin'
)
ON CONFLICT (email) DO NOTHING;


CREATE TABLE IF NOT EXISTS bikes (
    id SERIAL PRIMARY KEY,
    brand VARCHAR(100) NOT NULL,
    models VARCHAR(100) NOT NULL,
    year INTEGER,
    cylindree INTEGER,
    image_url TEXT,
    description TEXT
);

INSERT INTO bikes (brand, models, year, cylindree, image_url, description)
VALUES
    (
        'KTM',
        '450 SX-F',
        2024,
        450,
        'https://www.motors-avenue.com/content/uploads/450-sx-f-0.png',
        'Motocross 450cc 4-temps de compétition.'
    ),
    (
        'Yamaha',
        'YZ250F',
        2023,
        250,
        'https://cdn2.yamaha-motor.eu/prod/product-assets/2023/YZ250FSV/2023-Yamaha-YZ250FSV-EU-Monster_Black-360-Degrees-001-03_Mobile.jpg',
        'Motocross 250cc agile à culasse inversée.'
    ),
    (
        'Honda',
        'CRF450R',
        2016,
        449,
        'https://pub-b266f7aac16a404dbf395dbd64ec5b26.r2.dev/wp-content/uploads/2015/07/16CRF450-1.jpg',
        'Motocross 450cc conçue pour la performance pure.'
    ),
    (
        'Ducati',
        'Panigale V4 S',
        2024,
        1103,
        'https://i.redd.it/gnv2zga42j5e1.jpeg',
        'Superbike italienne équipée du moteur V4.'
    ),
    (
        'Yamaha',
        'MT-09',
        2023,
        890,
        'https://live.staticflickr.com/65535/52526661840_cb45166c28_b.jpg',
        'Roadster trois-cylindres CP3 au caractère joueur.'
    ),
    (
        'BMW',
        'R 1250 GS',
        2023,
        1254,
        'https://farm2.staticflickr.com/1979/44808114492_b0e30672ba_b.jpg',
        'Trail polyvalent équipé du moteur Boxer ShiftCam.'
    );

CREATE TABLE IF NOT EXISTS user_bikes (
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    bike_id INTEGER NOT NULL REFERENCES bikes(id) ON DELETE CASCADE,
    PRIMARY KEY (user_id, bike_id)
);

