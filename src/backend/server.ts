import express from "express";
import path from "path";
import cors from "cors";
import fs from "fs";
import webshopRouter from "./webshop";

const app = express();
const PORT = 3001;

app.use(cors({
    origin: "http://localhost:5173"
}));
app.use(express.json());

app.use("/api/products", webshopRouter);

function findStaticDir(startDir: string): string {
    let dir = startDir;
    for (let i = 0; i < 8; i++) {
        const candBuild = path.join(dir, "build", "public");
        if (fs.existsSync(candBuild)) return candBuild;
        const candPublic = path.join(dir, "public");
        if (fs.existsSync(candPublic)) return candPublic;
        const parent = path.dirname(dir);
        if (parent === dir) break;
        dir = parent;
    }
    throw new Error(
        `Kein Static-Ordner gefunden. Start war: ${startDir}`
    );
}

const publicPath = findStaticDir(__dirname);

console.log("__dirname:", __dirname);
console.log("publicPath:", publicPath);

app.use(express.static(publicPath));

app.listen(PORT, () => {
    console.log(`Server läuft auf http://localhost:${PORT}`);
});