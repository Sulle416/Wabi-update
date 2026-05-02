import { Router } from "express";
import {
  getAllSubjects,
  createSubject,
  updateSubject,
  deleteSubject,
} from "../controller/subject.controller";

const subjectRouter = Router();

subjectRouter.get("/", getAllSubjects);
subjectRouter.get("/all", getAllSubjects);
subjectRouter.post("/", createSubject);
subjectRouter.put("/:id", updateSubject);
subjectRouter.delete("/:id", deleteSubject);

export { subjectRouter };
