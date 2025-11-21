import { Router } from "express";
import UserController from "../controller/user.controller.js";

    const UserRoute = Router()

UserRoute.post("/",UserController.createUser)
UserRoute.get("/:id",UserController.getUser)
UserRoute.get("/",UserController.getAllUser)
UserRoute.patch("/:id",UserController.UpdateUser)
UserRoute.delete("/:id",UserController.deleteUser)

export default UserRoute;