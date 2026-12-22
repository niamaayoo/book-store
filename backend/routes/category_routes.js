import { getAllCategories, addCategory } from "../controllers/category_controller.js";
import express from "express";


const categoryRouter = express.Router();

categoryRouter.route("/").get(getAllCategories).post(addCategory);


export default categoryRouter ;