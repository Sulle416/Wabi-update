import { Request, Response } from "express";
export declare function getAllSubjects(req: Request, res: Response): Promise<Response<any, Record<string, any>> | undefined>;
export declare function createSubject(req: Request, res: Response): Promise<Response<any, Record<string, any>> | undefined>;
export declare function updateSubject(req: Request, res: Response): Promise<Response<any, Record<string, any>> | undefined>;
export declare function deleteSubject(req: Request, res: Response): Promise<Response<any, Record<string, any>> | undefined>;
