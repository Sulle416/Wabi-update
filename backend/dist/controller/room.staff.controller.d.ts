import { Request, Response } from "express";
export declare function getAllRooms(req: Request, res: Response): Promise<Response<any, Record<string, any>> | undefined>;
export declare function createRoom(req: Request, res: Response): Promise<Response<any, Record<string, any>> | undefined>;
export declare function updateRoom(req: Request, res: Response): Promise<Response<any, Record<string, any>> | undefined>;
export declare function deleteRoom(req: Request, res: Response): Promise<Response<any, Record<string, any>> | undefined>;
