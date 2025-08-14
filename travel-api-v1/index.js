const express = require("express");
const app = express();

const { MongoClient, ObjectId } = require("mongodb");
const mongo = new MongoClient("mongodb://localhost");
const db = mongo.db("travel");

const bodyParser = require("body-parser");

const { body, param, validationResult } = require("express-validator");

const cors = require("cors");
// app.use(cors());
app.use(cors({
    origin: ["http://localhost"],
    methods: ["GET", "POST"],
    allowedHeaders: ["Authorization", "Content-Type"]
}));

const users = [
    { username: "Alice", password: "password", role: "admin" },
    { username: "Bob", password: "password", role: "user" },
];

const jwt = require("jsonwebtoken");
const secret = "horse battery staple";

function auth(req, res, next) {
    const authHeader = req.headers["authorization"];
    if(!authHeader) return res.sendStatus(401);

    const [ type, token ] = authHeader.split(" ");

    if(type !== "Bearer") return res.sendStatus(401);

    jwt.verify(token, secret, function(err, data) {
        if(err) res.sendStatus(401);
        else next();
    });
}

function onlyAdmin(req, res, next) {
    const [ type, token ] = req.headers["authorization"].split(" ");

    jwt.verify(token, secret, function(err, user) {
        if(user.role === "admin") next();
        else res.sendStatus(403);
    })
}

app.post("/api/login", function (req, res) {
    const { username, password } = req.body;

    const user = users.find(function (u) {
        return u.username === username && u.password === password;
    });

    if (user) {
        const token = jwt.sign(user, secret, {expiresIn: "1h"});
        res.json({ token });
    } else {
        res.sendStatus(401);
    }
});

app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());
// app.use(function(req, res, next) {
//     res.append("Access-Control-Allow-Origin", "*");
//     res.append("Access-Control-Allow-Methods", "*");
//     res.append("Access-Control-Allow-Headers", "*");
//     next();
// });

app.get("/api/records", auth, async function (req, res) {

    // res.append("Access-Control-Allow-Origin", "*");
    // res.append("Access-Control-Allow-Methods", "*");
    // res.append("Access-Control-Allow-Headers", "*");

    const options = req.query;

    // {
    //     "sort": {
    //       "name": "1"
    //     },
    //     "filter": {
    //       "from": "Yangon",
    //       "to": "Yangon"
    //     },
    //     "page": "2"
    //   }

    // Validate options, send 400 on error

    const sort = options.sort || {};
    const filter = options.filter || {};
    const limit = 10;
    const page = parseInt(options.page) || 1;
    const skip =  (page - 1) * limit;

    for (i in sort) {
        sort[i] = parseInt(sort[i]);
    }

    try {
        const result = await db
            .collection("records")
            .find(filter)
            .sort(sort)
            .skip(skip)
            .limit(limit)
            .toArray();

        res.json({
            meta: { 
                skip,
                limit,
                sort,
                filter,
                page,
                total: result.length,
            },
            data: result,
            links: {
                self: req.originalUrl,
            }
        });
    } catch {
        res.sendStatus(500);
    }
});

app.post(
    "/api/records",
    [
        body("name").not().isEmpty(),
        body("from").not().isEmpty(),
        body("to").not().isEmpty(),
    ],
    async function (req, res) {
        const errors = validationResult(req);
        
        if(!errors.isEmpty()) {
            return res.status(400).json({
                errors: errors.array()
            });
        }

        try {
            const result = await db
                    .collection("records")
                    .insertOne(req.body);

            const _id = result.insertedId;

            res.append("Location", "/api/records/" + _id);

            res.status(201).json({
                meta: { _id },
                data: result,
            });
        } catch {
            res.sendStatus(500);
        }
    },
);

app.put("/api/records/:id",auth, async function (req, res) {
    try {
        const _id = new ObjectId(req.params.id);

        const result = await db
                .collection("records")
                .findOneAndReplace(
                    { _id },
                    req.body,
                    { returnDocument: "after" }
                );

            res.json({
                meta: { _id },
                data: result.value,
            });
    } catch {
        res.sendStatus(500);
    }
});

app.patch("/api/records/:id",auth, async function (req, res) {
    try {
        const _id = new ObjectId(req.params.id);

        const result = await db
                .collection("records")
                .findOneAndReplace(
                    { _id },
                    { $set: req.body },
                    { returnDocument: "after" },
                );

        res.json({
            meta: { _id },
            data: result.value,
        });
    } catch {
        res.sendStatus(500);
    }
});

app.delete("/api/records/:id", auth, onlyAdmin, async function (req, res) {
    try {
        const _id = new ObjectId(req.params.id);
        await db.collection("records").deleteOne({ _id });
        res.sendStatus(204);
    } catch {
        res.sendStatus(500);
    }
})

app.get("/test", function(req, res) {
    return res.json(req.query);
})

















// const routes = require("./routes");

// app.use("/api", routes);

// app.get("/api/people", function(req, res) {
//     const data = [
//         { name: "Bobo", age: 22 },
//         { name: "Nini", age: 23 },
//     ];

//     return res.status(200).json(data);
// });

// app.get("/api/people/:id", function(req, res) {
//     const id = req.params.id;

//     return res.status(200).json({id});
// });

app.listen(8000, function() {
    console.log("Server running at port 8000...");
});
