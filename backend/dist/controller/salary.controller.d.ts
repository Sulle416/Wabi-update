import { Request, Response } from "express";
export declare const createSalary: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
export declare const getSalaries: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
export declare const updateSalary: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
export declare const deleteSalary: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
export declare const getSalaryStats: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
export declare const getMeYearlySalary: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
