import { Hono } from "hono";

const app=new Hono();
app.get("/api/health",c=>c.json({success:true,data:{service:"INVENTRA API",mode:"public-demo-no-database"}}));
export default app;
