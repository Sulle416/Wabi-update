import type * as runtime from "@prisma/client/runtime/client";
import type * as $Enums from "../enums";
import type * as Prisma from "../internal/prismaNamespace";
/**
 * Model UserOnRoom
 *
 */
export type UserOnRoomModel = runtime.Types.Result.DefaultSelection<Prisma.$UserOnRoomPayload>;
export type AggregateUserOnRoom = {
    _count: UserOnRoomCountAggregateOutputType | null;
    _min: UserOnRoomMinAggregateOutputType | null;
    _max: UserOnRoomMaxAggregateOutputType | null;
};
export type UserOnRoomMinAggregateOutputType = {
    id: string | null;
    userId: string | null;
    roomId: string | null;
    role: $Enums.RoomRole | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type UserOnRoomMaxAggregateOutputType = {
    id: string | null;
    userId: string | null;
    roomId: string | null;
    role: $Enums.RoomRole | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type UserOnRoomCountAggregateOutputType = {
    id: number;
    userId: number;
    roomId: number;
    role: number;
    createdAt: number;
    updatedAt: number;
    _all: number;
};
export type UserOnRoomMinAggregateInputType = {
    id?: true;
    userId?: true;
    roomId?: true;
    role?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type UserOnRoomMaxAggregateInputType = {
    id?: true;
    userId?: true;
    roomId?: true;
    role?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type UserOnRoomCountAggregateInputType = {
    id?: true;
    userId?: true;
    roomId?: true;
    role?: true;
    createdAt?: true;
    updatedAt?: true;
    _all?: true;
};
export type UserOnRoomAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which UserOnRoom to aggregate.
     */
    where?: Prisma.UserOnRoomWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of UserOnRooms to fetch.
     */
    orderBy?: Prisma.UserOnRoomOrderByWithRelationInput | Prisma.UserOnRoomOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.UserOnRoomWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` UserOnRooms from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` UserOnRooms.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned UserOnRooms
    **/
    _count?: true | UserOnRoomCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: UserOnRoomMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: UserOnRoomMaxAggregateInputType;
};
export type GetUserOnRoomAggregateType<T extends UserOnRoomAggregateArgs> = {
    [P in keyof T & keyof AggregateUserOnRoom]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateUserOnRoom[P]> : Prisma.GetScalarType<T[P], AggregateUserOnRoom[P]>;
};
export type UserOnRoomGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.UserOnRoomWhereInput;
    orderBy?: Prisma.UserOnRoomOrderByWithAggregationInput | Prisma.UserOnRoomOrderByWithAggregationInput[];
    by: Prisma.UserOnRoomScalarFieldEnum[] | Prisma.UserOnRoomScalarFieldEnum;
    having?: Prisma.UserOnRoomScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: UserOnRoomCountAggregateInputType | true;
    _min?: UserOnRoomMinAggregateInputType;
    _max?: UserOnRoomMaxAggregateInputType;
};
export type UserOnRoomGroupByOutputType = {
    id: string;
    userId: string;
    roomId: string;
    role: $Enums.RoomRole;
    createdAt: Date;
    updatedAt: Date;
    _count: UserOnRoomCountAggregateOutputType | null;
    _min: UserOnRoomMinAggregateOutputType | null;
    _max: UserOnRoomMaxAggregateOutputType | null;
};
type GetUserOnRoomGroupByPayload<T extends UserOnRoomGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<UserOnRoomGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof UserOnRoomGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], UserOnRoomGroupByOutputType[P]> : Prisma.GetScalarType<T[P], UserOnRoomGroupByOutputType[P]>;
}>>;
export type UserOnRoomWhereInput = {
    AND?: Prisma.UserOnRoomWhereInput | Prisma.UserOnRoomWhereInput[];
    OR?: Prisma.UserOnRoomWhereInput[];
    NOT?: Prisma.UserOnRoomWhereInput | Prisma.UserOnRoomWhereInput[];
    id?: Prisma.StringFilter<"UserOnRoom"> | string;
    userId?: Prisma.StringFilter<"UserOnRoom"> | string;
    roomId?: Prisma.StringFilter<"UserOnRoom"> | string;
    role?: Prisma.EnumRoomRoleFilter<"UserOnRoom"> | $Enums.RoomRole;
    createdAt?: Prisma.DateTimeFilter<"UserOnRoom"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"UserOnRoom"> | Date | string;
    user?: Prisma.XOR<Prisma.UserScalarRelationFilter, Prisma.UserWhereInput>;
    room?: Prisma.XOR<Prisma.RoomScalarRelationFilter, Prisma.RoomWhereInput>;
    attendances?: Prisma.AttendanceListRelationFilter;
};
export type UserOnRoomOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    roomId?: Prisma.SortOrder;
    role?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    user?: Prisma.UserOrderByWithRelationInput;
    room?: Prisma.RoomOrderByWithRelationInput;
    attendances?: Prisma.AttendanceOrderByRelationAggregateInput;
    _relevance?: Prisma.UserOnRoomOrderByRelevanceInput;
};
export type UserOnRoomWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    userId_roomId?: Prisma.UserOnRoomUserIdRoomIdCompoundUniqueInput;
    AND?: Prisma.UserOnRoomWhereInput | Prisma.UserOnRoomWhereInput[];
    OR?: Prisma.UserOnRoomWhereInput[];
    NOT?: Prisma.UserOnRoomWhereInput | Prisma.UserOnRoomWhereInput[];
    userId?: Prisma.StringFilter<"UserOnRoom"> | string;
    roomId?: Prisma.StringFilter<"UserOnRoom"> | string;
    role?: Prisma.EnumRoomRoleFilter<"UserOnRoom"> | $Enums.RoomRole;
    createdAt?: Prisma.DateTimeFilter<"UserOnRoom"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"UserOnRoom"> | Date | string;
    user?: Prisma.XOR<Prisma.UserScalarRelationFilter, Prisma.UserWhereInput>;
    room?: Prisma.XOR<Prisma.RoomScalarRelationFilter, Prisma.RoomWhereInput>;
    attendances?: Prisma.AttendanceListRelationFilter;
}, "id" | "userId_roomId">;
export type UserOnRoomOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    roomId?: Prisma.SortOrder;
    role?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    _count?: Prisma.UserOnRoomCountOrderByAggregateInput;
    _max?: Prisma.UserOnRoomMaxOrderByAggregateInput;
    _min?: Prisma.UserOnRoomMinOrderByAggregateInput;
};
export type UserOnRoomScalarWhereWithAggregatesInput = {
    AND?: Prisma.UserOnRoomScalarWhereWithAggregatesInput | Prisma.UserOnRoomScalarWhereWithAggregatesInput[];
    OR?: Prisma.UserOnRoomScalarWhereWithAggregatesInput[];
    NOT?: Prisma.UserOnRoomScalarWhereWithAggregatesInput | Prisma.UserOnRoomScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"UserOnRoom"> | string;
    userId?: Prisma.StringWithAggregatesFilter<"UserOnRoom"> | string;
    roomId?: Prisma.StringWithAggregatesFilter<"UserOnRoom"> | string;
    role?: Prisma.EnumRoomRoleWithAggregatesFilter<"UserOnRoom"> | $Enums.RoomRole;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"UserOnRoom"> | Date | string;
    updatedAt?: Prisma.DateTimeWithAggregatesFilter<"UserOnRoom"> | Date | string;
};
export type UserOnRoomCreateInput = {
    id?: string;
    role?: $Enums.RoomRole;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    user: Prisma.UserCreateNestedOneWithoutUserOnRoomsInput;
    room: Prisma.RoomCreateNestedOneWithoutUserOnRoomsInput;
    attendances?: Prisma.AttendanceCreateNestedManyWithoutUserOnRoomInput;
};
export type UserOnRoomUncheckedCreateInput = {
    id?: string;
    userId: string;
    roomId: string;
    role?: $Enums.RoomRole;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    attendances?: Prisma.AttendanceUncheckedCreateNestedManyWithoutUserOnRoomInput;
};
export type UserOnRoomUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumRoomRoleFieldUpdateOperationsInput | $Enums.RoomRole;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    user?: Prisma.UserUpdateOneRequiredWithoutUserOnRoomsNestedInput;
    room?: Prisma.RoomUpdateOneRequiredWithoutUserOnRoomsNestedInput;
    attendances?: Prisma.AttendanceUpdateManyWithoutUserOnRoomNestedInput;
};
export type UserOnRoomUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.StringFieldUpdateOperationsInput | string;
    roomId?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumRoomRoleFieldUpdateOperationsInput | $Enums.RoomRole;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    attendances?: Prisma.AttendanceUncheckedUpdateManyWithoutUserOnRoomNestedInput;
};
export type UserOnRoomCreateManyInput = {
    id?: string;
    userId: string;
    roomId: string;
    role?: $Enums.RoomRole;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type UserOnRoomUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumRoomRoleFieldUpdateOperationsInput | $Enums.RoomRole;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type UserOnRoomUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.StringFieldUpdateOperationsInput | string;
    roomId?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumRoomRoleFieldUpdateOperationsInput | $Enums.RoomRole;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type UserOnRoomListRelationFilter = {
    every?: Prisma.UserOnRoomWhereInput;
    some?: Prisma.UserOnRoomWhereInput;
    none?: Prisma.UserOnRoomWhereInput;
};
export type UserOnRoomOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type UserOnRoomOrderByRelevanceInput = {
    fields: Prisma.UserOnRoomOrderByRelevanceFieldEnum | Prisma.UserOnRoomOrderByRelevanceFieldEnum[];
    sort: Prisma.SortOrder;
    search: string;
};
export type UserOnRoomUserIdRoomIdCompoundUniqueInput = {
    userId: string;
    roomId: string;
};
export type UserOnRoomCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    roomId?: Prisma.SortOrder;
    role?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type UserOnRoomMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    roomId?: Prisma.SortOrder;
    role?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type UserOnRoomMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    roomId?: Prisma.SortOrder;
    role?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type UserOnRoomScalarRelationFilter = {
    is?: Prisma.UserOnRoomWhereInput;
    isNot?: Prisma.UserOnRoomWhereInput;
};
export type UserOnRoomCreateNestedManyWithoutUserInput = {
    create?: Prisma.XOR<Prisma.UserOnRoomCreateWithoutUserInput, Prisma.UserOnRoomUncheckedCreateWithoutUserInput> | Prisma.UserOnRoomCreateWithoutUserInput[] | Prisma.UserOnRoomUncheckedCreateWithoutUserInput[];
    connectOrCreate?: Prisma.UserOnRoomCreateOrConnectWithoutUserInput | Prisma.UserOnRoomCreateOrConnectWithoutUserInput[];
    createMany?: Prisma.UserOnRoomCreateManyUserInputEnvelope;
    connect?: Prisma.UserOnRoomWhereUniqueInput | Prisma.UserOnRoomWhereUniqueInput[];
};
export type UserOnRoomUncheckedCreateNestedManyWithoutUserInput = {
    create?: Prisma.XOR<Prisma.UserOnRoomCreateWithoutUserInput, Prisma.UserOnRoomUncheckedCreateWithoutUserInput> | Prisma.UserOnRoomCreateWithoutUserInput[] | Prisma.UserOnRoomUncheckedCreateWithoutUserInput[];
    connectOrCreate?: Prisma.UserOnRoomCreateOrConnectWithoutUserInput | Prisma.UserOnRoomCreateOrConnectWithoutUserInput[];
    createMany?: Prisma.UserOnRoomCreateManyUserInputEnvelope;
    connect?: Prisma.UserOnRoomWhereUniqueInput | Prisma.UserOnRoomWhereUniqueInput[];
};
export type UserOnRoomUpdateManyWithoutUserNestedInput = {
    create?: Prisma.XOR<Prisma.UserOnRoomCreateWithoutUserInput, Prisma.UserOnRoomUncheckedCreateWithoutUserInput> | Prisma.UserOnRoomCreateWithoutUserInput[] | Prisma.UserOnRoomUncheckedCreateWithoutUserInput[];
    connectOrCreate?: Prisma.UserOnRoomCreateOrConnectWithoutUserInput | Prisma.UserOnRoomCreateOrConnectWithoutUserInput[];
    upsert?: Prisma.UserOnRoomUpsertWithWhereUniqueWithoutUserInput | Prisma.UserOnRoomUpsertWithWhereUniqueWithoutUserInput[];
    createMany?: Prisma.UserOnRoomCreateManyUserInputEnvelope;
    set?: Prisma.UserOnRoomWhereUniqueInput | Prisma.UserOnRoomWhereUniqueInput[];
    disconnect?: Prisma.UserOnRoomWhereUniqueInput | Prisma.UserOnRoomWhereUniqueInput[];
    delete?: Prisma.UserOnRoomWhereUniqueInput | Prisma.UserOnRoomWhereUniqueInput[];
    connect?: Prisma.UserOnRoomWhereUniqueInput | Prisma.UserOnRoomWhereUniqueInput[];
    update?: Prisma.UserOnRoomUpdateWithWhereUniqueWithoutUserInput | Prisma.UserOnRoomUpdateWithWhereUniqueWithoutUserInput[];
    updateMany?: Prisma.UserOnRoomUpdateManyWithWhereWithoutUserInput | Prisma.UserOnRoomUpdateManyWithWhereWithoutUserInput[];
    deleteMany?: Prisma.UserOnRoomScalarWhereInput | Prisma.UserOnRoomScalarWhereInput[];
};
export type UserOnRoomUncheckedUpdateManyWithoutUserNestedInput = {
    create?: Prisma.XOR<Prisma.UserOnRoomCreateWithoutUserInput, Prisma.UserOnRoomUncheckedCreateWithoutUserInput> | Prisma.UserOnRoomCreateWithoutUserInput[] | Prisma.UserOnRoomUncheckedCreateWithoutUserInput[];
    connectOrCreate?: Prisma.UserOnRoomCreateOrConnectWithoutUserInput | Prisma.UserOnRoomCreateOrConnectWithoutUserInput[];
    upsert?: Prisma.UserOnRoomUpsertWithWhereUniqueWithoutUserInput | Prisma.UserOnRoomUpsertWithWhereUniqueWithoutUserInput[];
    createMany?: Prisma.UserOnRoomCreateManyUserInputEnvelope;
    set?: Prisma.UserOnRoomWhereUniqueInput | Prisma.UserOnRoomWhereUniqueInput[];
    disconnect?: Prisma.UserOnRoomWhereUniqueInput | Prisma.UserOnRoomWhereUniqueInput[];
    delete?: Prisma.UserOnRoomWhereUniqueInput | Prisma.UserOnRoomWhereUniqueInput[];
    connect?: Prisma.UserOnRoomWhereUniqueInput | Prisma.UserOnRoomWhereUniqueInput[];
    update?: Prisma.UserOnRoomUpdateWithWhereUniqueWithoutUserInput | Prisma.UserOnRoomUpdateWithWhereUniqueWithoutUserInput[];
    updateMany?: Prisma.UserOnRoomUpdateManyWithWhereWithoutUserInput | Prisma.UserOnRoomUpdateManyWithWhereWithoutUserInput[];
    deleteMany?: Prisma.UserOnRoomScalarWhereInput | Prisma.UserOnRoomScalarWhereInput[];
};
export type UserOnRoomCreateNestedManyWithoutRoomInput = {
    create?: Prisma.XOR<Prisma.UserOnRoomCreateWithoutRoomInput, Prisma.UserOnRoomUncheckedCreateWithoutRoomInput> | Prisma.UserOnRoomCreateWithoutRoomInput[] | Prisma.UserOnRoomUncheckedCreateWithoutRoomInput[];
    connectOrCreate?: Prisma.UserOnRoomCreateOrConnectWithoutRoomInput | Prisma.UserOnRoomCreateOrConnectWithoutRoomInput[];
    createMany?: Prisma.UserOnRoomCreateManyRoomInputEnvelope;
    connect?: Prisma.UserOnRoomWhereUniqueInput | Prisma.UserOnRoomWhereUniqueInput[];
};
export type UserOnRoomUncheckedCreateNestedManyWithoutRoomInput = {
    create?: Prisma.XOR<Prisma.UserOnRoomCreateWithoutRoomInput, Prisma.UserOnRoomUncheckedCreateWithoutRoomInput> | Prisma.UserOnRoomCreateWithoutRoomInput[] | Prisma.UserOnRoomUncheckedCreateWithoutRoomInput[];
    connectOrCreate?: Prisma.UserOnRoomCreateOrConnectWithoutRoomInput | Prisma.UserOnRoomCreateOrConnectWithoutRoomInput[];
    createMany?: Prisma.UserOnRoomCreateManyRoomInputEnvelope;
    connect?: Prisma.UserOnRoomWhereUniqueInput | Prisma.UserOnRoomWhereUniqueInput[];
};
export type UserOnRoomUpdateManyWithoutRoomNestedInput = {
    create?: Prisma.XOR<Prisma.UserOnRoomCreateWithoutRoomInput, Prisma.UserOnRoomUncheckedCreateWithoutRoomInput> | Prisma.UserOnRoomCreateWithoutRoomInput[] | Prisma.UserOnRoomUncheckedCreateWithoutRoomInput[];
    connectOrCreate?: Prisma.UserOnRoomCreateOrConnectWithoutRoomInput | Prisma.UserOnRoomCreateOrConnectWithoutRoomInput[];
    upsert?: Prisma.UserOnRoomUpsertWithWhereUniqueWithoutRoomInput | Prisma.UserOnRoomUpsertWithWhereUniqueWithoutRoomInput[];
    createMany?: Prisma.UserOnRoomCreateManyRoomInputEnvelope;
    set?: Prisma.UserOnRoomWhereUniqueInput | Prisma.UserOnRoomWhereUniqueInput[];
    disconnect?: Prisma.UserOnRoomWhereUniqueInput | Prisma.UserOnRoomWhereUniqueInput[];
    delete?: Prisma.UserOnRoomWhereUniqueInput | Prisma.UserOnRoomWhereUniqueInput[];
    connect?: Prisma.UserOnRoomWhereUniqueInput | Prisma.UserOnRoomWhereUniqueInput[];
    update?: Prisma.UserOnRoomUpdateWithWhereUniqueWithoutRoomInput | Prisma.UserOnRoomUpdateWithWhereUniqueWithoutRoomInput[];
    updateMany?: Prisma.UserOnRoomUpdateManyWithWhereWithoutRoomInput | Prisma.UserOnRoomUpdateManyWithWhereWithoutRoomInput[];
    deleteMany?: Prisma.UserOnRoomScalarWhereInput | Prisma.UserOnRoomScalarWhereInput[];
};
export type UserOnRoomUncheckedUpdateManyWithoutRoomNestedInput = {
    create?: Prisma.XOR<Prisma.UserOnRoomCreateWithoutRoomInput, Prisma.UserOnRoomUncheckedCreateWithoutRoomInput> | Prisma.UserOnRoomCreateWithoutRoomInput[] | Prisma.UserOnRoomUncheckedCreateWithoutRoomInput[];
    connectOrCreate?: Prisma.UserOnRoomCreateOrConnectWithoutRoomInput | Prisma.UserOnRoomCreateOrConnectWithoutRoomInput[];
    upsert?: Prisma.UserOnRoomUpsertWithWhereUniqueWithoutRoomInput | Prisma.UserOnRoomUpsertWithWhereUniqueWithoutRoomInput[];
    createMany?: Prisma.UserOnRoomCreateManyRoomInputEnvelope;
    set?: Prisma.UserOnRoomWhereUniqueInput | Prisma.UserOnRoomWhereUniqueInput[];
    disconnect?: Prisma.UserOnRoomWhereUniqueInput | Prisma.UserOnRoomWhereUniqueInput[];
    delete?: Prisma.UserOnRoomWhereUniqueInput | Prisma.UserOnRoomWhereUniqueInput[];
    connect?: Prisma.UserOnRoomWhereUniqueInput | Prisma.UserOnRoomWhereUniqueInput[];
    update?: Prisma.UserOnRoomUpdateWithWhereUniqueWithoutRoomInput | Prisma.UserOnRoomUpdateWithWhereUniqueWithoutRoomInput[];
    updateMany?: Prisma.UserOnRoomUpdateManyWithWhereWithoutRoomInput | Prisma.UserOnRoomUpdateManyWithWhereWithoutRoomInput[];
    deleteMany?: Prisma.UserOnRoomScalarWhereInput | Prisma.UserOnRoomScalarWhereInput[];
};
export type EnumRoomRoleFieldUpdateOperationsInput = {
    set?: $Enums.RoomRole;
};
export type UserOnRoomCreateNestedOneWithoutAttendancesInput = {
    create?: Prisma.XOR<Prisma.UserOnRoomCreateWithoutAttendancesInput, Prisma.UserOnRoomUncheckedCreateWithoutAttendancesInput>;
    connectOrCreate?: Prisma.UserOnRoomCreateOrConnectWithoutAttendancesInput;
    connect?: Prisma.UserOnRoomWhereUniqueInput;
};
export type UserOnRoomUpdateOneRequiredWithoutAttendancesNestedInput = {
    create?: Prisma.XOR<Prisma.UserOnRoomCreateWithoutAttendancesInput, Prisma.UserOnRoomUncheckedCreateWithoutAttendancesInput>;
    connectOrCreate?: Prisma.UserOnRoomCreateOrConnectWithoutAttendancesInput;
    upsert?: Prisma.UserOnRoomUpsertWithoutAttendancesInput;
    connect?: Prisma.UserOnRoomWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.UserOnRoomUpdateToOneWithWhereWithoutAttendancesInput, Prisma.UserOnRoomUpdateWithoutAttendancesInput>, Prisma.UserOnRoomUncheckedUpdateWithoutAttendancesInput>;
};
export type UserOnRoomCreateWithoutUserInput = {
    id?: string;
    role?: $Enums.RoomRole;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    room: Prisma.RoomCreateNestedOneWithoutUserOnRoomsInput;
    attendances?: Prisma.AttendanceCreateNestedManyWithoutUserOnRoomInput;
};
export type UserOnRoomUncheckedCreateWithoutUserInput = {
    id?: string;
    roomId: string;
    role?: $Enums.RoomRole;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    attendances?: Prisma.AttendanceUncheckedCreateNestedManyWithoutUserOnRoomInput;
};
export type UserOnRoomCreateOrConnectWithoutUserInput = {
    where: Prisma.UserOnRoomWhereUniqueInput;
    create: Prisma.XOR<Prisma.UserOnRoomCreateWithoutUserInput, Prisma.UserOnRoomUncheckedCreateWithoutUserInput>;
};
export type UserOnRoomCreateManyUserInputEnvelope = {
    data: Prisma.UserOnRoomCreateManyUserInput | Prisma.UserOnRoomCreateManyUserInput[];
    skipDuplicates?: boolean;
};
export type UserOnRoomUpsertWithWhereUniqueWithoutUserInput = {
    where: Prisma.UserOnRoomWhereUniqueInput;
    update: Prisma.XOR<Prisma.UserOnRoomUpdateWithoutUserInput, Prisma.UserOnRoomUncheckedUpdateWithoutUserInput>;
    create: Prisma.XOR<Prisma.UserOnRoomCreateWithoutUserInput, Prisma.UserOnRoomUncheckedCreateWithoutUserInput>;
};
export type UserOnRoomUpdateWithWhereUniqueWithoutUserInput = {
    where: Prisma.UserOnRoomWhereUniqueInput;
    data: Prisma.XOR<Prisma.UserOnRoomUpdateWithoutUserInput, Prisma.UserOnRoomUncheckedUpdateWithoutUserInput>;
};
export type UserOnRoomUpdateManyWithWhereWithoutUserInput = {
    where: Prisma.UserOnRoomScalarWhereInput;
    data: Prisma.XOR<Prisma.UserOnRoomUpdateManyMutationInput, Prisma.UserOnRoomUncheckedUpdateManyWithoutUserInput>;
};
export type UserOnRoomScalarWhereInput = {
    AND?: Prisma.UserOnRoomScalarWhereInput | Prisma.UserOnRoomScalarWhereInput[];
    OR?: Prisma.UserOnRoomScalarWhereInput[];
    NOT?: Prisma.UserOnRoomScalarWhereInput | Prisma.UserOnRoomScalarWhereInput[];
    id?: Prisma.StringFilter<"UserOnRoom"> | string;
    userId?: Prisma.StringFilter<"UserOnRoom"> | string;
    roomId?: Prisma.StringFilter<"UserOnRoom"> | string;
    role?: Prisma.EnumRoomRoleFilter<"UserOnRoom"> | $Enums.RoomRole;
    createdAt?: Prisma.DateTimeFilter<"UserOnRoom"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"UserOnRoom"> | Date | string;
};
export type UserOnRoomCreateWithoutRoomInput = {
    id?: string;
    role?: $Enums.RoomRole;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    user: Prisma.UserCreateNestedOneWithoutUserOnRoomsInput;
    attendances?: Prisma.AttendanceCreateNestedManyWithoutUserOnRoomInput;
};
export type UserOnRoomUncheckedCreateWithoutRoomInput = {
    id?: string;
    userId: string;
    role?: $Enums.RoomRole;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    attendances?: Prisma.AttendanceUncheckedCreateNestedManyWithoutUserOnRoomInput;
};
export type UserOnRoomCreateOrConnectWithoutRoomInput = {
    where: Prisma.UserOnRoomWhereUniqueInput;
    create: Prisma.XOR<Prisma.UserOnRoomCreateWithoutRoomInput, Prisma.UserOnRoomUncheckedCreateWithoutRoomInput>;
};
export type UserOnRoomCreateManyRoomInputEnvelope = {
    data: Prisma.UserOnRoomCreateManyRoomInput | Prisma.UserOnRoomCreateManyRoomInput[];
    skipDuplicates?: boolean;
};
export type UserOnRoomUpsertWithWhereUniqueWithoutRoomInput = {
    where: Prisma.UserOnRoomWhereUniqueInput;
    update: Prisma.XOR<Prisma.UserOnRoomUpdateWithoutRoomInput, Prisma.UserOnRoomUncheckedUpdateWithoutRoomInput>;
    create: Prisma.XOR<Prisma.UserOnRoomCreateWithoutRoomInput, Prisma.UserOnRoomUncheckedCreateWithoutRoomInput>;
};
export type UserOnRoomUpdateWithWhereUniqueWithoutRoomInput = {
    where: Prisma.UserOnRoomWhereUniqueInput;
    data: Prisma.XOR<Prisma.UserOnRoomUpdateWithoutRoomInput, Prisma.UserOnRoomUncheckedUpdateWithoutRoomInput>;
};
export type UserOnRoomUpdateManyWithWhereWithoutRoomInput = {
    where: Prisma.UserOnRoomScalarWhereInput;
    data: Prisma.XOR<Prisma.UserOnRoomUpdateManyMutationInput, Prisma.UserOnRoomUncheckedUpdateManyWithoutRoomInput>;
};
export type UserOnRoomCreateWithoutAttendancesInput = {
    id?: string;
    role?: $Enums.RoomRole;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    user: Prisma.UserCreateNestedOneWithoutUserOnRoomsInput;
    room: Prisma.RoomCreateNestedOneWithoutUserOnRoomsInput;
};
export type UserOnRoomUncheckedCreateWithoutAttendancesInput = {
    id?: string;
    userId: string;
    roomId: string;
    role?: $Enums.RoomRole;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type UserOnRoomCreateOrConnectWithoutAttendancesInput = {
    where: Prisma.UserOnRoomWhereUniqueInput;
    create: Prisma.XOR<Prisma.UserOnRoomCreateWithoutAttendancesInput, Prisma.UserOnRoomUncheckedCreateWithoutAttendancesInput>;
};
export type UserOnRoomUpsertWithoutAttendancesInput = {
    update: Prisma.XOR<Prisma.UserOnRoomUpdateWithoutAttendancesInput, Prisma.UserOnRoomUncheckedUpdateWithoutAttendancesInput>;
    create: Prisma.XOR<Prisma.UserOnRoomCreateWithoutAttendancesInput, Prisma.UserOnRoomUncheckedCreateWithoutAttendancesInput>;
    where?: Prisma.UserOnRoomWhereInput;
};
export type UserOnRoomUpdateToOneWithWhereWithoutAttendancesInput = {
    where?: Prisma.UserOnRoomWhereInput;
    data: Prisma.XOR<Prisma.UserOnRoomUpdateWithoutAttendancesInput, Prisma.UserOnRoomUncheckedUpdateWithoutAttendancesInput>;
};
export type UserOnRoomUpdateWithoutAttendancesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumRoomRoleFieldUpdateOperationsInput | $Enums.RoomRole;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    user?: Prisma.UserUpdateOneRequiredWithoutUserOnRoomsNestedInput;
    room?: Prisma.RoomUpdateOneRequiredWithoutUserOnRoomsNestedInput;
};
export type UserOnRoomUncheckedUpdateWithoutAttendancesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.StringFieldUpdateOperationsInput | string;
    roomId?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumRoomRoleFieldUpdateOperationsInput | $Enums.RoomRole;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type UserOnRoomCreateManyUserInput = {
    id?: string;
    roomId: string;
    role?: $Enums.RoomRole;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type UserOnRoomUpdateWithoutUserInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumRoomRoleFieldUpdateOperationsInput | $Enums.RoomRole;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    room?: Prisma.RoomUpdateOneRequiredWithoutUserOnRoomsNestedInput;
    attendances?: Prisma.AttendanceUpdateManyWithoutUserOnRoomNestedInput;
};
export type UserOnRoomUncheckedUpdateWithoutUserInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    roomId?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumRoomRoleFieldUpdateOperationsInput | $Enums.RoomRole;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    attendances?: Prisma.AttendanceUncheckedUpdateManyWithoutUserOnRoomNestedInput;
};
export type UserOnRoomUncheckedUpdateManyWithoutUserInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    roomId?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumRoomRoleFieldUpdateOperationsInput | $Enums.RoomRole;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type UserOnRoomCreateManyRoomInput = {
    id?: string;
    userId: string;
    role?: $Enums.RoomRole;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type UserOnRoomUpdateWithoutRoomInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumRoomRoleFieldUpdateOperationsInput | $Enums.RoomRole;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    user?: Prisma.UserUpdateOneRequiredWithoutUserOnRoomsNestedInput;
    attendances?: Prisma.AttendanceUpdateManyWithoutUserOnRoomNestedInput;
};
export type UserOnRoomUncheckedUpdateWithoutRoomInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumRoomRoleFieldUpdateOperationsInput | $Enums.RoomRole;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    attendances?: Prisma.AttendanceUncheckedUpdateManyWithoutUserOnRoomNestedInput;
};
export type UserOnRoomUncheckedUpdateManyWithoutRoomInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumRoomRoleFieldUpdateOperationsInput | $Enums.RoomRole;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
/**
 * Count Type UserOnRoomCountOutputType
 */
export type UserOnRoomCountOutputType = {
    attendances: number;
};
export type UserOnRoomCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    attendances?: boolean | UserOnRoomCountOutputTypeCountAttendancesArgs;
};
/**
 * UserOnRoomCountOutputType without action
 */
export type UserOnRoomCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserOnRoomCountOutputType
     */
    select?: Prisma.UserOnRoomCountOutputTypeSelect<ExtArgs> | null;
};
/**
 * UserOnRoomCountOutputType without action
 */
export type UserOnRoomCountOutputTypeCountAttendancesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.AttendanceWhereInput;
};
export type UserOnRoomSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    userId?: boolean;
    roomId?: boolean;
    role?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    room?: boolean | Prisma.RoomDefaultArgs<ExtArgs>;
    attendances?: boolean | Prisma.UserOnRoom$attendancesArgs<ExtArgs>;
    _count?: boolean | Prisma.UserOnRoomCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["userOnRoom"]>;
export type UserOnRoomSelectScalar = {
    id?: boolean;
    userId?: boolean;
    roomId?: boolean;
    role?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
};
export type UserOnRoomOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "userId" | "roomId" | "role" | "createdAt" | "updatedAt", ExtArgs["result"]["userOnRoom"]>;
export type UserOnRoomInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    room?: boolean | Prisma.RoomDefaultArgs<ExtArgs>;
    attendances?: boolean | Prisma.UserOnRoom$attendancesArgs<ExtArgs>;
    _count?: boolean | Prisma.UserOnRoomCountOutputTypeDefaultArgs<ExtArgs>;
};
export type $UserOnRoomPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "UserOnRoom";
    objects: {
        user: Prisma.$UserPayload<ExtArgs>;
        room: Prisma.$RoomPayload<ExtArgs>;
        attendances: Prisma.$AttendancePayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        userId: string;
        roomId: string;
        role: $Enums.RoomRole;
        createdAt: Date;
        updatedAt: Date;
    }, ExtArgs["result"]["userOnRoom"]>;
    composites: {};
};
export type UserOnRoomGetPayload<S extends boolean | null | undefined | UserOnRoomDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$UserOnRoomPayload, S>;
export type UserOnRoomCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<UserOnRoomFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: UserOnRoomCountAggregateInputType | true;
};
export interface UserOnRoomDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['UserOnRoom'];
        meta: {
            name: 'UserOnRoom';
        };
    };
    /**
     * Find zero or one UserOnRoom that matches the filter.
     * @param {UserOnRoomFindUniqueArgs} args - Arguments to find a UserOnRoom
     * @example
     * // Get one UserOnRoom
     * const userOnRoom = await prisma.userOnRoom.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends UserOnRoomFindUniqueArgs>(args: Prisma.SelectSubset<T, UserOnRoomFindUniqueArgs<ExtArgs>>): Prisma.Prisma__UserOnRoomClient<runtime.Types.Result.GetResult<Prisma.$UserOnRoomPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one UserOnRoom that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {UserOnRoomFindUniqueOrThrowArgs} args - Arguments to find a UserOnRoom
     * @example
     * // Get one UserOnRoom
     * const userOnRoom = await prisma.userOnRoom.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends UserOnRoomFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, UserOnRoomFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__UserOnRoomClient<runtime.Types.Result.GetResult<Prisma.$UserOnRoomPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first UserOnRoom that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserOnRoomFindFirstArgs} args - Arguments to find a UserOnRoom
     * @example
     * // Get one UserOnRoom
     * const userOnRoom = await prisma.userOnRoom.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends UserOnRoomFindFirstArgs>(args?: Prisma.SelectSubset<T, UserOnRoomFindFirstArgs<ExtArgs>>): Prisma.Prisma__UserOnRoomClient<runtime.Types.Result.GetResult<Prisma.$UserOnRoomPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first UserOnRoom that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserOnRoomFindFirstOrThrowArgs} args - Arguments to find a UserOnRoom
     * @example
     * // Get one UserOnRoom
     * const userOnRoom = await prisma.userOnRoom.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends UserOnRoomFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, UserOnRoomFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__UserOnRoomClient<runtime.Types.Result.GetResult<Prisma.$UserOnRoomPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more UserOnRooms that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserOnRoomFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all UserOnRooms
     * const userOnRooms = await prisma.userOnRoom.findMany()
     *
     * // Get first 10 UserOnRooms
     * const userOnRooms = await prisma.userOnRoom.findMany({ take: 10 })
     *
     * // Only select the `id`
     * const userOnRoomWithIdOnly = await prisma.userOnRoom.findMany({ select: { id: true } })
     *
     */
    findMany<T extends UserOnRoomFindManyArgs>(args?: Prisma.SelectSubset<T, UserOnRoomFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$UserOnRoomPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a UserOnRoom.
     * @param {UserOnRoomCreateArgs} args - Arguments to create a UserOnRoom.
     * @example
     * // Create one UserOnRoom
     * const UserOnRoom = await prisma.userOnRoom.create({
     *   data: {
     *     // ... data to create a UserOnRoom
     *   }
     * })
     *
     */
    create<T extends UserOnRoomCreateArgs>(args: Prisma.SelectSubset<T, UserOnRoomCreateArgs<ExtArgs>>): Prisma.Prisma__UserOnRoomClient<runtime.Types.Result.GetResult<Prisma.$UserOnRoomPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many UserOnRooms.
     * @param {UserOnRoomCreateManyArgs} args - Arguments to create many UserOnRooms.
     * @example
     * // Create many UserOnRooms
     * const userOnRoom = await prisma.userOnRoom.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends UserOnRoomCreateManyArgs>(args?: Prisma.SelectSubset<T, UserOnRoomCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Delete a UserOnRoom.
     * @param {UserOnRoomDeleteArgs} args - Arguments to delete one UserOnRoom.
     * @example
     * // Delete one UserOnRoom
     * const UserOnRoom = await prisma.userOnRoom.delete({
     *   where: {
     *     // ... filter to delete one UserOnRoom
     *   }
     * })
     *
     */
    delete<T extends UserOnRoomDeleteArgs>(args: Prisma.SelectSubset<T, UserOnRoomDeleteArgs<ExtArgs>>): Prisma.Prisma__UserOnRoomClient<runtime.Types.Result.GetResult<Prisma.$UserOnRoomPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one UserOnRoom.
     * @param {UserOnRoomUpdateArgs} args - Arguments to update one UserOnRoom.
     * @example
     * // Update one UserOnRoom
     * const userOnRoom = await prisma.userOnRoom.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends UserOnRoomUpdateArgs>(args: Prisma.SelectSubset<T, UserOnRoomUpdateArgs<ExtArgs>>): Prisma.Prisma__UserOnRoomClient<runtime.Types.Result.GetResult<Prisma.$UserOnRoomPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more UserOnRooms.
     * @param {UserOnRoomDeleteManyArgs} args - Arguments to filter UserOnRooms to delete.
     * @example
     * // Delete a few UserOnRooms
     * const { count } = await prisma.userOnRoom.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends UserOnRoomDeleteManyArgs>(args?: Prisma.SelectSubset<T, UserOnRoomDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more UserOnRooms.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserOnRoomUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many UserOnRooms
     * const userOnRoom = await prisma.userOnRoom.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends UserOnRoomUpdateManyArgs>(args: Prisma.SelectSubset<T, UserOnRoomUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create or update one UserOnRoom.
     * @param {UserOnRoomUpsertArgs} args - Arguments to update or create a UserOnRoom.
     * @example
     * // Update or create a UserOnRoom
     * const userOnRoom = await prisma.userOnRoom.upsert({
     *   create: {
     *     // ... data to create a UserOnRoom
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the UserOnRoom we want to update
     *   }
     * })
     */
    upsert<T extends UserOnRoomUpsertArgs>(args: Prisma.SelectSubset<T, UserOnRoomUpsertArgs<ExtArgs>>): Prisma.Prisma__UserOnRoomClient<runtime.Types.Result.GetResult<Prisma.$UserOnRoomPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of UserOnRooms.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserOnRoomCountArgs} args - Arguments to filter UserOnRooms to count.
     * @example
     * // Count the number of UserOnRooms
     * const count = await prisma.userOnRoom.count({
     *   where: {
     *     // ... the filter for the UserOnRooms we want to count
     *   }
     * })
    **/
    count<T extends UserOnRoomCountArgs>(args?: Prisma.Subset<T, UserOnRoomCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], UserOnRoomCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a UserOnRoom.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserOnRoomAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends UserOnRoomAggregateArgs>(args: Prisma.Subset<T, UserOnRoomAggregateArgs>): Prisma.PrismaPromise<GetUserOnRoomAggregateType<T>>;
    /**
     * Group by UserOnRoom.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserOnRoomGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     *
    **/
    groupBy<T extends UserOnRoomGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: UserOnRoomGroupByArgs['orderBy'];
    } : {
        orderBy?: UserOnRoomGroupByArgs['orderBy'];
    }, OrderFields extends Prisma.ExcludeUnderscoreKeys<Prisma.Keys<Prisma.MaybeTupleToUnion<T['orderBy']>>>, ByFields extends Prisma.MaybeTupleToUnion<T['by']>, ByValid extends Prisma.Has<ByFields, OrderFields>, HavingFields extends Prisma.GetHavingFields<T['having']>, HavingValid extends Prisma.Has<ByFields, HavingFields>, ByEmpty extends T['by'] extends never[] ? Prisma.True : Prisma.False, InputErrors extends ByEmpty extends Prisma.True ? `Error: "by" must not be empty.` : HavingValid extends Prisma.False ? {
        [P in HavingFields]: P extends ByFields ? never : P extends string ? `Error: Field "${P}" used in "having" needs to be provided in "by".` : [
            Error,
            'Field ',
            P,
            ` in "having" needs to be provided in "by"`
        ];
    }[HavingFields] : 'take' extends Prisma.Keys<T> ? 'orderBy' extends Prisma.Keys<T> ? ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields] : 'Error: If you provide "take", you also need to provide "orderBy"' : 'skip' extends Prisma.Keys<T> ? 'orderBy' extends Prisma.Keys<T> ? ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields] : 'Error: If you provide "skip", you also need to provide "orderBy"' : ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, UserOnRoomGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetUserOnRoomGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the UserOnRoom model
     */
    readonly fields: UserOnRoomFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for UserOnRoom.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__UserOnRoomClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    user<T extends Prisma.UserDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.UserDefaultArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    room<T extends Prisma.RoomDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.RoomDefaultArgs<ExtArgs>>): Prisma.Prisma__RoomClient<runtime.Types.Result.GetResult<Prisma.$RoomPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    attendances<T extends Prisma.UserOnRoom$attendancesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.UserOnRoom$attendancesArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AttendancePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
/**
 * Fields of the UserOnRoom model
 */
export interface UserOnRoomFieldRefs {
    readonly id: Prisma.FieldRef<"UserOnRoom", 'String'>;
    readonly userId: Prisma.FieldRef<"UserOnRoom", 'String'>;
    readonly roomId: Prisma.FieldRef<"UserOnRoom", 'String'>;
    readonly role: Prisma.FieldRef<"UserOnRoom", 'RoomRole'>;
    readonly createdAt: Prisma.FieldRef<"UserOnRoom", 'DateTime'>;
    readonly updatedAt: Prisma.FieldRef<"UserOnRoom", 'DateTime'>;
}
/**
 * UserOnRoom findUnique
 */
export type UserOnRoomFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserOnRoom
     */
    select?: Prisma.UserOnRoomSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the UserOnRoom
     */
    omit?: Prisma.UserOnRoomOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.UserOnRoomInclude<ExtArgs> | null;
    /**
     * Filter, which UserOnRoom to fetch.
     */
    where: Prisma.UserOnRoomWhereUniqueInput;
};
/**
 * UserOnRoom findUniqueOrThrow
 */
export type UserOnRoomFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserOnRoom
     */
    select?: Prisma.UserOnRoomSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the UserOnRoom
     */
    omit?: Prisma.UserOnRoomOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.UserOnRoomInclude<ExtArgs> | null;
    /**
     * Filter, which UserOnRoom to fetch.
     */
    where: Prisma.UserOnRoomWhereUniqueInput;
};
/**
 * UserOnRoom findFirst
 */
export type UserOnRoomFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserOnRoom
     */
    select?: Prisma.UserOnRoomSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the UserOnRoom
     */
    omit?: Prisma.UserOnRoomOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.UserOnRoomInclude<ExtArgs> | null;
    /**
     * Filter, which UserOnRoom to fetch.
     */
    where?: Prisma.UserOnRoomWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of UserOnRooms to fetch.
     */
    orderBy?: Prisma.UserOnRoomOrderByWithRelationInput | Prisma.UserOnRoomOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for UserOnRooms.
     */
    cursor?: Prisma.UserOnRoomWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` UserOnRooms from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` UserOnRooms.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of UserOnRooms.
     */
    distinct?: Prisma.UserOnRoomScalarFieldEnum | Prisma.UserOnRoomScalarFieldEnum[];
};
/**
 * UserOnRoom findFirstOrThrow
 */
export type UserOnRoomFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserOnRoom
     */
    select?: Prisma.UserOnRoomSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the UserOnRoom
     */
    omit?: Prisma.UserOnRoomOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.UserOnRoomInclude<ExtArgs> | null;
    /**
     * Filter, which UserOnRoom to fetch.
     */
    where?: Prisma.UserOnRoomWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of UserOnRooms to fetch.
     */
    orderBy?: Prisma.UserOnRoomOrderByWithRelationInput | Prisma.UserOnRoomOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for UserOnRooms.
     */
    cursor?: Prisma.UserOnRoomWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` UserOnRooms from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` UserOnRooms.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of UserOnRooms.
     */
    distinct?: Prisma.UserOnRoomScalarFieldEnum | Prisma.UserOnRoomScalarFieldEnum[];
};
/**
 * UserOnRoom findMany
 */
export type UserOnRoomFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserOnRoom
     */
    select?: Prisma.UserOnRoomSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the UserOnRoom
     */
    omit?: Prisma.UserOnRoomOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.UserOnRoomInclude<ExtArgs> | null;
    /**
     * Filter, which UserOnRooms to fetch.
     */
    where?: Prisma.UserOnRoomWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of UserOnRooms to fetch.
     */
    orderBy?: Prisma.UserOnRoomOrderByWithRelationInput | Prisma.UserOnRoomOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing UserOnRooms.
     */
    cursor?: Prisma.UserOnRoomWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` UserOnRooms from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` UserOnRooms.
     */
    skip?: number;
    distinct?: Prisma.UserOnRoomScalarFieldEnum | Prisma.UserOnRoomScalarFieldEnum[];
};
/**
 * UserOnRoom create
 */
export type UserOnRoomCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserOnRoom
     */
    select?: Prisma.UserOnRoomSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the UserOnRoom
     */
    omit?: Prisma.UserOnRoomOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.UserOnRoomInclude<ExtArgs> | null;
    /**
     * The data needed to create a UserOnRoom.
     */
    data: Prisma.XOR<Prisma.UserOnRoomCreateInput, Prisma.UserOnRoomUncheckedCreateInput>;
};
/**
 * UserOnRoom createMany
 */
export type UserOnRoomCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many UserOnRooms.
     */
    data: Prisma.UserOnRoomCreateManyInput | Prisma.UserOnRoomCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * UserOnRoom update
 */
export type UserOnRoomUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserOnRoom
     */
    select?: Prisma.UserOnRoomSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the UserOnRoom
     */
    omit?: Prisma.UserOnRoomOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.UserOnRoomInclude<ExtArgs> | null;
    /**
     * The data needed to update a UserOnRoom.
     */
    data: Prisma.XOR<Prisma.UserOnRoomUpdateInput, Prisma.UserOnRoomUncheckedUpdateInput>;
    /**
     * Choose, which UserOnRoom to update.
     */
    where: Prisma.UserOnRoomWhereUniqueInput;
};
/**
 * UserOnRoom updateMany
 */
export type UserOnRoomUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update UserOnRooms.
     */
    data: Prisma.XOR<Prisma.UserOnRoomUpdateManyMutationInput, Prisma.UserOnRoomUncheckedUpdateManyInput>;
    /**
     * Filter which UserOnRooms to update
     */
    where?: Prisma.UserOnRoomWhereInput;
    /**
     * Limit how many UserOnRooms to update.
     */
    limit?: number;
};
/**
 * UserOnRoom upsert
 */
export type UserOnRoomUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserOnRoom
     */
    select?: Prisma.UserOnRoomSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the UserOnRoom
     */
    omit?: Prisma.UserOnRoomOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.UserOnRoomInclude<ExtArgs> | null;
    /**
     * The filter to search for the UserOnRoom to update in case it exists.
     */
    where: Prisma.UserOnRoomWhereUniqueInput;
    /**
     * In case the UserOnRoom found by the `where` argument doesn't exist, create a new UserOnRoom with this data.
     */
    create: Prisma.XOR<Prisma.UserOnRoomCreateInput, Prisma.UserOnRoomUncheckedCreateInput>;
    /**
     * In case the UserOnRoom was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.UserOnRoomUpdateInput, Prisma.UserOnRoomUncheckedUpdateInput>;
};
/**
 * UserOnRoom delete
 */
export type UserOnRoomDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserOnRoom
     */
    select?: Prisma.UserOnRoomSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the UserOnRoom
     */
    omit?: Prisma.UserOnRoomOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.UserOnRoomInclude<ExtArgs> | null;
    /**
     * Filter which UserOnRoom to delete.
     */
    where: Prisma.UserOnRoomWhereUniqueInput;
};
/**
 * UserOnRoom deleteMany
 */
export type UserOnRoomDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which UserOnRooms to delete
     */
    where?: Prisma.UserOnRoomWhereInput;
    /**
     * Limit how many UserOnRooms to delete.
     */
    limit?: number;
};
/**
 * UserOnRoom.attendances
 */
export type UserOnRoom$attendancesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Attendance
     */
    select?: Prisma.AttendanceSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Attendance
     */
    omit?: Prisma.AttendanceOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.AttendanceInclude<ExtArgs> | null;
    where?: Prisma.AttendanceWhereInput;
    orderBy?: Prisma.AttendanceOrderByWithRelationInput | Prisma.AttendanceOrderByWithRelationInput[];
    cursor?: Prisma.AttendanceWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.AttendanceScalarFieldEnum | Prisma.AttendanceScalarFieldEnum[];
};
/**
 * UserOnRoom without action
 */
export type UserOnRoomDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserOnRoom
     */
    select?: Prisma.UserOnRoomSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the UserOnRoom
     */
    omit?: Prisma.UserOnRoomOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.UserOnRoomInclude<ExtArgs> | null;
};
export {};
