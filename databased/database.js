const { Sequelize } = require("sequelize")

const user = process.env.DBUSERNAME
const name = process.env.DBNAME
const password = process.env.DBPASSWORD
const host = process.env.DBHOST
const port = process.env.DBPORT

const sequelize = new Sequelize(name, user, password,{
    host: host,
    dialect: "mysql",
    dialectOptions: {
        allowPublicKeyRetrieval: true
      },
    port:port
  
})

module.exports = sequelize