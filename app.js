require('dotenv').config()
const express = require('express');
const app = express();
const bodyParser = require('body-parser');
const cors = require('cors');
const cookieParser = require("cookie-parser");
const path = require('path');
const jwt = require('jsonwebtoken');
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.json({ limit: '50mb' }))
app.use(express.static('public'));
const db = require('./db/query');
app.use(cookieParser());
const port = 3000;

app.get('/', (req, res) => {
    res.sendFile(path.resolve('./views/login.html'));
})

app.get('/temporary', (req, res) => {
    res.sendFile(path.resolve('./views/temporary.html'));
})

app.get('/tree_menu', (req, res) => {
    res.sendFile(path.resolve('./views/tree_menu.html'));
})

app.get('/dashboard', (req, res) => {
    const successlogin = req.cookies.islogin;
    if (successlogin != "" || email != undefined) {
        res.sendFile(path.resolve('./views/dashboard.html'));
    } else {
        res.redirect('/');
    }
})

app.get('/karyawan', (req, res) => {
    const successlogin = req.cookies.islogin;
    if (successlogin != "" || email != undefined) {
        res.sendFile(path.resolve('./views/karyawan.html'));
    } else {
        res.redirect('/');
    }
})

app.get('/roles', (req, res) => {
    const successlogin = req.cookies.islogin;
    if (successlogin != "" || email != undefined) {
        res.sendFile(path.resolve('./views/roles.html'));
    } else {
        res.redirect('/');
    }
})

app.get('/role_user', (req, res) => {
    const successlogin = req.cookies.islogin;
    if (successlogin != "" || email != undefined) {
        res.sendFile(path.resolve('./views/role_user.html'));
    } else {
        res.redirect('/');
    }
})

app.get('/menu1', (req, res) => {
    const successlogin = req.cookies.islogin;
    if (successlogin != "" || email != undefined) {
        res.sendFile(path.resolve('./views/menu1.html'));
    } else {
        res.redirect('/');
    }
})

app.get('/add-menu1', (req, res) => {
    const successlogin = req.cookies.islogin;
    if (successlogin != "" || email != undefined) {
        res.sendFile(path.resolve('./views/add_menu1.html'));
    } else {
        res.redirect('/');
    }
})

app.get('/menu2', (req, res) => {
    const successlogin = req.cookies.islogin;
    if (successlogin != "" || email != undefined) {
        res.sendFile(path.resolve('./views/menu2.html'));
    } else {
        res.redirect('/');
    }
})

app.get('/add-menu2', (req, res) => {
    const successlogin = req.cookies.islogin;
    if (successlogin != "" || email != undefined) {
        res.sendFile(path.resolve('./views/add_menu2.html'));
    } else {
        res.redirect('/');
    }
})

app.get('/menu3', (req, res) => {
    const successlogin = req.cookies.islogin;
    if (successlogin != "" || email != undefined) {
        res.sendFile(path.resolve('./views/menu3.html'));
    } else {
        res.redirect('/');
    }
})

app.get('/add-menu3', (req, res) => {
    const successlogin = req.cookies.islogin;
    if (successlogin != "" || email != undefined) {
        res.sendFile(path.resolve('./views/add_menu3.html'));
    } else {
        res.redirect('/');
    }
})

app.get('/menu4', (req, res) => {
    const successlogin = req.cookies.islogin;
    if (successlogin != "" || email != undefined) {
        res.sendFile(path.resolve('./views/menu4.html'));
    } else {
        res.redirect('/');
    }
})

app.get('/add-menu4', (req, res) => {
    const successlogin = req.cookies.islogin;
    if (successlogin != "" || email != undefined) {
        res.sendFile(path.resolve('./views/add_menu4.html'));
    } else {
        res.redirect('/');
    }
})

app.post('/api/login', db.do_login);

function auth(req, res, next) {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];
    if (!token) {
        return res.status(401).json({ message: 'Token_tidak_ada' });
    }
    jwt.verify(token, process.env.ACCESS_TOKEN, (err, user) => {
        if (err) {
            if (err.name === 'TokenExpiredError') {
                return res.status(401).json({ message: 'Token_Expired' });
            }
            return res.status(403).json({ message: 'Token_tidak_valid' });
        }
        req.user = user;
        next();
    });
}

app.get('/api/menu_tree', auth, db.menu_tree);

app.get('/api/menu_frontend', db.menu_frontend);

app.get('/api/karyawan', auth, db.karyawan);

app.get('/api/roles', auth, db.roles);

app.get('/api/role_user', auth, db.role_user);

app.get('/api/menu1', auth, db.menu1);

app.post('/api/add_menu1', db.add_menu1);

app.get('/api/delete_menu1/:id', db.delete_menu1);

app.get('/api/menu2', auth, db.menu2);

app.post('/api/add_menu2', db.add_menu2);

app.get('/api/delete_menu2/:id', db.delete_menu2);

app.get('/api/menu3', auth, db.menu3);

app.post('/api/add_menu3', db.add_menu3);

app.get('/api/delete_menu3/:id', db.delete_menu3);

app.get('/api/menu4', auth, db.menu4);

app.post('/api/add_menu4', db.add_menu4);

app.get('/api/delete_menu4/:id', db.delete_menu4);


app.get('/logout', db.do_logout);

app.listen(port, () => {
    console.log(`App listening at http://localhost:${port}`);
});