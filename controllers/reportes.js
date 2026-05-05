const datos = require("../datos.json");

const pruebaSP = (req, res) => {
  try {
    res.json(datos);
  } catch (e) {
    console.log(e);
    res.status(500).json("Error");
  }
};

module.exports = { pruebaSP };
