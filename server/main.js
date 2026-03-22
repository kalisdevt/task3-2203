const express = require('express');
const app = express();
const port = 6854;
const cors = require('cors');

const allowedOrigins = ['http://kubsu-dev.ru', 'http://u82282.kubsu-dev.ru', 'http://u82282.kubsu-dev.ru/task3-2203', 'http://127.0.0.1:5500']

const corsOptions = {
    origin: function (origin, callback) {
        if (allowedOrigins.includes(origin) || !origin) {
            callback(null, true);
        }
        else {
            callback(new Error(`Not allowed by CORS: ${origin}`));
        }
    },
    credentials: true,
};

app.use(cors(corsOptions));
app.use(express.json());

const mysql = require('mysql2');
const connection = mysql.createConnection({
    host: 'localhost',
    user: 'u82282',
    password: '9786483',
    database: 'u82282'
}).promise();

app.listen(port, () => {
    console.log('Server started and listening on port 6854');
});

connection.connect()
    .then(res => {
        console.log('Подключение к базе MySQL произошло успешно!');
    })
    .catch(err => console.log('ОШИБКА ПОДКЛЮЧЕНИЯ К БД', err));

app.get('/', (req, res) => {
    res.send('OK');
});

app.post('/send-form', async (req, res) => {
    const { fio, email, phone_number, sex, biography, favourite_langs } = req.body;

    let langIds = [];
    const [langs] = await connection.query('SELECT * FROM languages')
        .catch(err => console.log(err));

    console.log(langs);
    for (const lang of req.body.favourite_langs) {
        langIds.push(langs.find(l => l.lang_name == lang).lang_id);
    }

    let query = 'INSERT INTO application(fio, phone_number, email, sex, biography) VALUES (?, ?, ?, ?, ?);';
    let data = [fio, phone_number.replace('+7', ''), email, sex, biography];
    await connection.query(query, data)
        .catch(err => console.log(err));

    const [id] = await connection.query('SELECT id from application ORDER BY id DESC LIMIT 1')
        .catch(err => console.log(err));

    for (const lang of langIds) {
        const query = 'INSERT INTO record_langs(id, lang_id) VALUES (?, ?)';
        const data = [id[0].id, lang];
        await connection.query(query, data)
            .catch(err => console.log(err));
    }

    return res.status(200).json({ message: 'SUCCESS' });
});