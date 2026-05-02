import { Router } from "express";
import {
  createSalary,
  getSalaries,
  updateSalary,
  deleteSalary,
  getSalaryStats,
  getMeYearlySalary,
} from "../controller/salary.controller";

const salaryRouter = Router();

salaryRouter.get("/", getSalaries);
salaryRouter.get("/me", getMeYearlySalary);
salaryRouter.post("/", createSalary);
salaryRouter.get("/stats", getSalaryStats);
salaryRouter.patch("/:id", updateSalary);
salaryRouter.delete("/:id", deleteSalary);

export { salaryRouter };
