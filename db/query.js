require('dotenv').config()
const jwt = require('jsonwebtoken');
const { executeQuery } = require('./postgres');

const do_login = async (req, res) => {
    const email = req?.body?.email;
    const password = req?.body?.password;
    const sql = await executeQuery("select *, roles.id as jabatan , users.id as id_pengguna  from users left join role_user on users.id = role_user.users_id left join roles on role_user.role_id = roles.id where  email = $1 AND password = $2", [email, password]);
    // console.log(sql?.length);
    if (sql?.length > 1) {
        const user = {
            email: email,
        }
        const accesstoken = jwt.sign(user, process.env.ACCESS_TOKEN, { expiresIn: '20m' });
        res.cookie("roles_temp", JSON.stringify(sql));
        res.cookie("access_token", accesstoken);
        res.status(200).json({ "success": "temp" })
    } else {
        const sql = await executeQuery("select *, roles.id as jabatan , users.id as id_pengguna  from users left join role_user on users.id = role_user.users_id left join roles on role_user.role_id = roles.id where  email = $1 AND password = $2", [email, password]);
        // const sql = await executeQuery("SELECT * FROM users where  email = $1 AND password = $2", [email, password]);
        if (sql?.length > 0) {
            const user = {
                email: sql[0]?.email,
            }
            const accesstoken = jwt.sign(user, process.env.ACCESS_TOKEN, { expiresIn: '20m' });
            const isLogin = true;
            res.cookie("islogin", isLogin);
            res.cookie("id_pengguna", sql[0]?.id_pengguna);
            res.cookie("nama", sql[0]?.nama);
            res.cookie("email", sql[0]?.email);
            res.cookie("jabatan", sql[0]?.jabatan);
            res.cookie("role_name", sql[0]?.role_name);
            res.cookie("access_token", accesstoken);
            res.cookie("roles_temp", "test");
            res.status(200).json({ "success": "true", "access_token": accesstoken, "data": sql })
        } else {
            res.status(200).json({ "success": "false" })
        }
    }
};

const menu_tree = async (req, res) => {
    const userRoleId = req.cookies.jabatan;
    const result = await executeQuery("select * from menu1 where role_id LIKE '%" + userRoleId + "%' order by id asc");
    const rows = await Promise.all(
        result.map(async (m1) => {
            const menu2 = await executeQuery(
                "SELECT * FROM menu2 WHERE menuid1 = $1",
                [m1.id]
            );
            const menu2WithChildren = await Promise.all(
                menu2.map(async (m2) => {
                    const menu3 = await executeQuery(
                        "SELECT * FROM menu3 WHERE role_id LIKE '%" + userRoleId + "%' AND menuid2 = $1 order by id asc",
                        [m2.id]
                    );
                    const menu3WithChildren = await Promise.all(
                        menu3.map(async (m3) => {

                            const menu4 = await executeQuery(
                                "SELECT * FROM menu4 WHERE role_id LIKE '%" + userRoleId + "%' AND menuid3 = $1",
                                [m3.id]
                            );

                            return {
                                id: m3.id,
                                name: m3.name,
                                menu4: menu4,
                                role_id: m3.role_id,
                                url: m3.url
                            };
                        })
                    );

                    return {
                        id: m2.id,
                        name: m2.name,
                        menu3: menu3WithChildren,
                        role_id: m2.role_id,
                        url: m2.url
                    };
                })
            );

            return {
                id: m1.id,
                name: m1.name,
                menu2: menu2WithChildren,
                role_id: m1.role_id,
                url: m1.url
            };
        })
    );
    res.status(200).json(rows);
}

const menu_frontend = async (req, res) => {
    const result = await executeQuery("select * from menu1 order by id asc");
    const rows = await Promise.all(
        result.map(async (m1) => {
            const menu2 = await executeQuery(
                "SELECT * FROM menu2 WHERE menuid1 = $1",
                [m1.id]
            );
            const menu2WithChildren = await Promise.all(
                menu2.map(async (m2) => {
                    const menu3 = await executeQuery(
                        "SELECT * FROM menu3 WHERE menuid2 = $1",
                        [m2.id]
                    );
                    const menu3WithChildren = await Promise.all(
                        menu3.map(async (m3) => {

                            const menu4 = await executeQuery(
                                "SELECT * FROM menu4 WHERE menuid3 = $1",
                                [m3.id]
                            );

                            return {
                                id: m3.id,
                                name: m3.name,
                                menu4: menu4,
                                role_id: m3.role_id,
                                url: m3.url
                            };
                        })
                    );

                    return {
                        id: m2.id,
                        name: m2.name,
                        menu3: menu3WithChildren,
                        role_id: m2.role_id,
                        url: m2.url
                    };
                })
            );

            return {
                id: m1.id,
                name: m1.name,
                menu2: menu2WithChildren,
                role_id: m1.role_id,
                url: m1.url
            };
        })
    );
    res.status(200).json(rows);
}

const karyawan = async (req, res) => {
    const sql = await executeQuery("SELECT * FROM users left join role_user on users.id = role_user.users_id where role_user.role_id = 3 order by users.id asc");
    if (sql?.length > 0) {
        res.status(200).json({ "success": "true", "data": sql })
    } else {
        res.status(200).json({ "success": "false" })
    }
}

const roles = async (req, res) => {
    const sql = await executeQuery("SELECT * FROM roles order by id asc");
    if (sql?.length > 0) {
        res.status(200).json({ "success": "true", "data": sql })
    } else {
        res.status(200).json({ "success": "false" })
    }
}

const menu1 = async (req, res) => {
    const sql = await executeQuery("SELECT * FROM menu1 order by id asc");
    if (sql?.length > 0) {
        res.status(200).json({ "success": "true", "data": sql })
    } else {
        res.status(200).json({ "success": "false" })
    }
}

const add_menu1 = async (req, res) => {
    const sql = await executeQuery("insert into menu1(name,role_id,url)values($1,$2,$3)",[req.body.name,req.body.role_id,req.body.url]);
    if (sql) {
        res.redirect("/menu1");
    } else {
        res.redirect("/menu1");
    }
}

const delete_menu1 = async (req, res) => {
    const sql = await executeQuery("delete from menu1 where id = $1",[req.params.id]);
    if (sql) {
        res.redirect("/menu1");
    } else {
        res.redirect("/menu1");
    }
}


const menu2 = async (req, res) => {
    const sql = await executeQuery("SELECT * FROM menu2 order by id asc");
    if (sql?.length > 0) {
        res.status(200).json({ "success": "true", "data": sql })
    } else {
        res.status(200).json({ "success": "false" })
    }
}

const add_menu2 = async (req, res) => {
    const sql = await executeQuery("insert into menu2(name,menuid1,role_id,url)values($1,$2,$3,$4)",[req.body.name,req.body.menuid1,req.body.role_id,req.body.url]);
    if (sql) {
        res.redirect("/menu2");
    } else {
        res.redirect("/menu2");
    }
}

const delete_menu2 = async (req, res) => {
    const sql = await executeQuery("delete from menu2 where id = $1",[req.params.id]);
    if (sql) {
        res.redirect("/menu2");
    } else {
        res.redirect("/menu2");
    }
}


const menu3 = async (req, res) => {
    const sql = await executeQuery("SELECT * FROM menu3 order by id asc");
    if (sql?.length > 0) {
        res.status(200).json({ "success": "true", "data": sql })
    } else {
        res.status(200).json({ "success": "false" })
    }
}

const add_menu3 = async (req, res) => {
    const sql = await executeQuery("insert into menu3(name,menuid2,role_id,url)values($1,$2,$3,$4)",[req.body.name,req.body.menuid2,req.body.role_id,req.body.url]);
    if (sql) {
        res.redirect("/menu3");
    } else {
        res.redirect("/menu3");
    }
}

const delete_menu3 = async (req, res) => {
    const sql = await executeQuery("delete from menu3 where id = $1",[req.params.id]);
    if (sql) {
        res.redirect("/menu3");
    } else {
        res.redirect("/menu3");
    }
}

const menu4 = async (req, res) => {
    const sql = await executeQuery("SELECT * FROM menu4 order by id asc");
    if (sql?.length > 0) {
        res.status(200).json({ "success": "true", "data": sql })
    } else {
        res.status(200).json({ "success": "false" })
    }
}

const add_menu4 = async (req, res) => {
    const sql = await executeQuery("insert into menu4(name,menuid3,role_id,url)values($1,$2,$3,$4)",[req.body.name,req.body.menuid3,req.body.role_id,req.body.url]);
    if (sql) {
        res.redirect("/menu4");
    } else {
        res.redirect("/menu4");
    }
}

const delete_menu4 = async (req, res) => {
    const sql = await executeQuery("delete from menu4 where id = $1",[req.params.id]);
    if (sql) {
        res.redirect("/menu4");
    } else {
        res.redirect("/menu4");
    }
}

const role_user = async (req, res) => {
    const sql = await executeQuery("SELECT * FROM role_user order by id asc");
    if (sql?.length > 0) {
        res.status(200).json({ "success": "true", "data": sql })
    } else {
        res.status(200).json({ "success": "false" })
    }
}


const do_logout = (req, res) => {
    res.clearCookie("islogin");
    res.clearCookie("id_pengguna");
    res.clearCookie("nama");
    res.clearCookie("email");
    res.clearCookie("jabatan");
    res.clearCookie("role_name");
    res.clearCookie("access_token");
    res.clearCookie("roles_temp");
    res.redirect("/");
}

module.exports = {
    do_login,
    menu_tree,
    menu_frontend,
    karyawan,
    roles,
    role_user,
    menu1,
    add_menu1,
    delete_menu1,
    menu2,
    add_menu2,
    delete_menu2,
    menu3,
    add_menu3,
    delete_menu3,
    menu4,
    add_menu4,
    delete_menu4,
    do_logout
};