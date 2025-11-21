import pg from "pg";

const db = new pg.Pool({
  user: "postgres",
  host: process.env.HOST,
  database: process.env.DATABASE,
  password: process.env.PASSWORD,
  port: 5432,

});

export default db;
