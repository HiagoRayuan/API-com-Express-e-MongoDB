import express from "express";
<<<<<<< HEAD
import livros from "./livrosRoutes.js"
import autores from "./autoresRoutes.js"

const routes = (app) => {
  app.route('/').get((req, res) => {
    res.status(200).send({titulo: "Curso de node"})
  })

  app.use(
    express.json(),
    livros,
    autores
  )
}

export default routes
=======
import livros  from "./livrosRoutes.js";
import autores from "./autorRoutes.js";

const routes = (app) => {
    app.route("/").get((req, res) => res.status(200).send("curso de Node.js"));

    app.use(express.json(), livros, autores);
};

export default routes;
>>>>>>> 2f3def7f43d318161435dfdc61d3f2397f1408c0
