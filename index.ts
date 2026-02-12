import { Elysia } from "elysia";

const app = new Elysia();

app.get("/", () => "Hello Elysia");

app.get("/hello/:name", ({ params }) => {
  return {
    message: `Halo ${params.name}!`
  };
});

app.post("/login", ({ body }) => {
  const { email, password } = body as {
    email: string;
    password: string;
  };

  return {
    success: true,
    email: email
  };
});

app.listen(3000);

console.log("Server running at http://localhost:3000");