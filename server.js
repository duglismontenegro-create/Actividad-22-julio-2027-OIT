const http = require("http");

const servidor = http.createServer((req, res) => {
    res.writeHead(200, {
        "Content-Type": "application/json"
    });

    const usuario = {
        id: 1,
        nombre: "Duglas Montenegro",
        programa: "ADSO",
        estado: "Activo"
    };

    res.end(JSON.stringify(usuario));
});

servidor.listen(3000, () => {
    console.log("Servidor ejecutándose en http://localhost:3000");
});