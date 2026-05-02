import type { Request, Response } from "express";
export declare function getMyRoomAttendance(req: Request, res: Response): Promise<Response<any, Record<string, any>> | undefined>;
export declare function getUserAttendance(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
export declare function updateAttendance(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
