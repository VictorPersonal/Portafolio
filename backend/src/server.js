const express = require("express");
const cors = require("cors");
const comentariosRoutes = require("./routes/comentariosroutes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/comentarios", comentariosRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`🚀 Servidor en Render activo en puerto ${PORT}`);
});