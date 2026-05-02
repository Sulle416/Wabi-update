import type { Request, Response } from "express";
export declare function getMyStudentRooms(req: Request, res: Response): Promise<Response<any, Record<string, any>> | undefined>;
export declare function getMyTeacherRooms(req: Request, res: Response): Promise<Response<any, Record<string, any>> | undefined>;
