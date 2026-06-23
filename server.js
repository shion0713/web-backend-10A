const express = require("express");
const { Pool } = require("pg");

const app = express();
app.use(express.json());

const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "tastdb",   // ★ここ重要（pgAdminと合わせる）
  password: "shiro1031ao",
  port: 5432,
});

// 一覧取得（SELECT）
app.get("/api/persons", async (req, res) => {
  const result = await pool.query("SELECT * FROM persons ORDER BY id");
  res.json(result.rows);
});

// 追加（INSERT）
app.post("/api/persons", async (req, res) => {
  const { name, age, email } = req.body;

  await pool.query(
    "INSERT INTO persons (name, age, email) VALUES ($1, $2, $3)",
    [name, age, email]
  );

  res.json({ message: "OK" });
});

// テスト用画面
app.get("/", (req, res) => {
  res.send(`
    <h1>Persons App</h1>

    <input id="name" placeholder="name"><br>
    <input id="age" placeholder="age"><br>
    <input id="email" placeholder="email"><br>
    <button onclick="add()">追加</button>

    <br><br>
    <button onclick="load()">読み込み</button>
    <ul id="list"></ul>

    <script>
      async function load() {
        const res = await fetch('/api/persons');
        const data = await res.json();
        const list = document.getElementById('list');
        list.innerHTML = '';
        data.forEach(p => {
          list.innerHTML += '<li>' + p.name + ' (' + p.age + ') ' + p.email + '</li>';
        });
      }

      async function add() {
        await fetch('/api/persons', {
          method: 'POST',
          headers: {'Content-Type': 'application/json'},
          body: JSON.stringify({
            name: document.getElementById('name').value,
            age: Number(document.getElementById('age').value),
            email: document.getElementById('email').value
          })
        });
        load();
      }
    </script>
  `);
});

app.listen(3000, () => {
  console.log("http://localhost:3000");
});
