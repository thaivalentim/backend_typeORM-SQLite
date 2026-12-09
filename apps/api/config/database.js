const { DataSource } = require("typeorm");
const path = require("path");
const { User } = require("../models/User");
const { Hero } = require("../models/Hero");

const AppDataSource = new DataSource({
    type: "sqlite",
    database: path.join(__dirname, "../data/heroes.sqlite"),
    synchronize: true,
    entities: [User, Hero],
});

module.exports = { AppDataSource };
