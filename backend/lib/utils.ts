import { NextFunction, Request, Response } from "express";
import z from "zod";

export function validate(
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  schema: z.ZodObject<any, any>,
  location: "body" | "params" | "query"
) {
  return (
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    req: Request<any, any, any, any>,
    res: Response,
    next: NextFunction
  ) => {
    try {
      // Parse and validate the request body
      schema.parse(req[location]);
      next();
    } catch (error) {
      if (error instanceof z.ZodError) {
        // Return a 400 Bad Request with validation details
        return res.status(400).json({
          message: "Validation failed",
          errors: z.treeifyError(error).errors,
        });
      }
      next(error); // Pass other errors to the default error handler
    }
  };
}

export function calculateAttendanceDuration(
  attendanceStartAt: Date | string,
  schedules: any[]
): number {
  const attendanceDate = new Date(attendanceStartAt);
  const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const dayName = days[attendanceDate.getDay()];

  console.log(`Analyzing duration for ${dayName}. Found ${schedules?.length || 0} schedules.`);

  // Find matching schedule for this attendance on the same day (handles comma separated days)
  let schedule = schedules?.find((s: any) =>
    s.day
      ?.toLowerCase()
      .split(",")
      .map((d: string) => d.trim())
      .includes(dayName.toLowerCase())
  );

  // Fallback to first schedule if no day match
  if (!schedule && schedules?.length > 0) {
    schedule = schedules[0];
  }

  if (schedule && schedule.startTime && schedule.endTime) {
    const [startH, startM] = schedule.startTime.split(":").map(Number);
    const [endH, endM] = schedule.endTime.split(":").map(Number);

    const scheduleStartInMinutes = startH * 60 + startM;
    const scheduleEndInMinutes = endH * 60 + endM;

    const attH = attendanceDate.getHours();
    const attM = attendanceDate.getMinutes();
    const attInMinutes = attH * 60 + attM;

    // formula: duration = (endtime-starttime) - (attendance time - start time)
    const endtimeMinusStarttime = scheduleEndInMinutes - scheduleStartInMinutes;
    const latetime = attInMinutes - scheduleStartInMinutes;

    const result = endtimeMinusStarttime - latetime;
    return Math.max(0, result);
  }

  return 60; // Absolute fallback if no schedules at all
}

/**
 * Converts Express headers to Fetch API Headers.
 * Necessary for integrating with Better Auth and other Fetch-based libraries.
 */
export function toRequestHeaders(
  headers: Record<string, string | string[] | undefined>,
): Headers {
  const requestHeaders = new Headers();
  for (const [key, value] of Object.entries(headers)) {
    if (typeof value === "string") {
      requestHeaders.set(key, value);
    } else if (Array.isArray(value)) {
      requestHeaders.set(key, value.join(", "));
    }
  }
  return requestHeaders;
}
