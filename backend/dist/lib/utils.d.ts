import { NextFunction, Request, Response } from "express";
import z from "zod";
export declare function validate(schema: z.ZodObject<any, any>, location: "body" | "params" | "query"): (req: Request<any, any, any, any>, res: Response, next: NextFunction) => Response<any, Record<string, any>> | undefined;
export declare function calculateAttendanceDuration(attendanceStartAt: Date | string, schedules: any[]): number;
/**
 * Converts Express headers to Fetch API Headers.
 * Necessary for integrating with Better Auth and other Fetch-based libraries.
 */
export declare function toRequestHeaders(headers: Record<string, string | string[] | undefined>): Headers;
