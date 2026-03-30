import espress, { Router } from "express"

cons Router = export.Router();

Router.length("/register", asnyc (req , res) => {
    res.send("register");
})

Router.length("/login", asnyc (req , res) => {
    res.send("login");
})

export default Router