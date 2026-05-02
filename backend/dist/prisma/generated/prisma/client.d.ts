import * as runtime from "@prisma/client/runtime/client";
import * as $Class from "./internal/class";
import * as Prisma from "./internal/prismaNamespace";
export * as $Enums from './enums';
export * from "./enums";
/**
 * ## Prisma Client
 *
 * Type-safe database client for TypeScript
 * @example
 * ```
 * const prisma = new PrismaClient()
 * // Fetch zero or more Users
 * const users = await prisma.user.findMany()
 * ```
 *
 * Read more in our [docs](https://pris.ly/d/client).
 */
export declare const PrismaClient: $Class.PrismaClientConstructor;
export type PrismaClient<LogOpts extends Prisma.LogLevel = never, OmitOpts extends Prisma.PrismaClientOptions["omit"] = Prisma.PrismaClientOptions["omit"], ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = $Class.PrismaClient<LogOpts, OmitOpts, ExtArgs>;
export { Prisma };
/**
 * Model User
 *
 */
export type User = Prisma.UserModel;
/**
 * Model Session
 *
 */
export type Session = Prisma.SessionModel;
/**
 * Model Account
 *
 */
export type Account = Prisma.AccountModel;
/**
 * Model Verification
 *
 */
export type Verification = Prisma.VerificationModel;
/**
 * Model TwoFactor
 *
 */
export type TwoFactor = Prisma.TwoFactorModel;
/**
 * Model Passkey
 *
 */
export type Passkey = Prisma.PasskeyModel;
/**
 * Model Role
 *
 */
export type Role = Prisma.RoleModel;
/**
 * Model Subject
 *
 */
export type Subject = Prisma.SubjectModel;
/**
 * Model Room
 *
 */
export type Room = Prisma.RoomModel;
/**
 * Model Link
 *
 */
export type Link = Prisma.LinkModel;
/**
 * Model Schedule
 *
 */
export type Schedule = Prisma.ScheduleModel;
/**
 * Model SubjectOnSchedule
 *
 */
export type SubjectOnSchedule = Prisma.SubjectOnScheduleModel;
/**
 * Model UserOnRoom
 *
 */
export type UserOnRoom = Prisma.UserOnRoomModel;
/**
 * Model Attendance
 *
 */
export type Attendance = Prisma.AttendanceModel;
/**
 * Model Salary
 *
 */
export type Salary = Prisma.SalaryModel;
