import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace";
/**
 * Model SubjectOnSchedule
 *
 */
export type SubjectOnScheduleModel = runtime.Types.Result.DefaultSelection<Prisma.$SubjectOnSchedulePayload>;
export type AggregateSubjectOnSchedule = {
    _count: SubjectOnScheduleCountAggregateOutputType | null;
    _min: SubjectOnScheduleMinAggregateOutputType | null;
    _max: SubjectOnScheduleMaxAggregateOutputType | null;
};
export type SubjectOnScheduleMinAggregateOutputType = {
    id: string | null;
    subjectId: string | null;
    ScheduleId: string | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type SubjectOnScheduleMaxAggregateOutputType = {
    id: string | null;
    subjectId: string | null;
    ScheduleId: string | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type SubjectOnScheduleCountAggregateOutputType = {
    id: number;
    subjectId: number;
    ScheduleId: number;
    createdAt: number;
    updatedAt: number;
    _all: number;
};
export type SubjectOnScheduleMinAggregateInputType = {
    id?: true;
    subjectId?: true;
    ScheduleId?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type SubjectOnScheduleMaxAggregateInputType = {
    id?: true;
    subjectId?: true;
    ScheduleId?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type SubjectOnScheduleCountAggregateInputType = {
    id?: true;
    subjectId?: true;
    ScheduleId?: true;
    createdAt?: true;
    updatedAt?: true;
    _all?: true;
};
export type SubjectOnScheduleAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which SubjectOnSchedule to aggregate.
     */
    where?: Prisma.SubjectOnScheduleWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of SubjectOnSchedules to fetch.
     */
    orderBy?: Prisma.SubjectOnScheduleOrderByWithRelationInput | Prisma.SubjectOnScheduleOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.SubjectOnScheduleWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` SubjectOnSchedules from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` SubjectOnSchedules.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned SubjectOnSchedules
    **/
    _count?: true | SubjectOnScheduleCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: SubjectOnScheduleMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: SubjectOnScheduleMaxAggregateInputType;
};
export type GetSubjectOnScheduleAggregateType<T extends SubjectOnScheduleAggregateArgs> = {
    [P in keyof T & keyof AggregateSubjectOnSchedule]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateSubjectOnSchedule[P]> : Prisma.GetScalarType<T[P], AggregateSubjectOnSchedule[P]>;
};
export type SubjectOnScheduleGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.SubjectOnScheduleWhereInput;
    orderBy?: Prisma.SubjectOnScheduleOrderByWithAggregationInput | Prisma.SubjectOnScheduleOrderByWithAggregationInput[];
    by: Prisma.SubjectOnScheduleScalarFieldEnum[] | Prisma.SubjectOnScheduleScalarFieldEnum;
    having?: Prisma.SubjectOnScheduleScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: SubjectOnScheduleCountAggregateInputType | true;
    _min?: SubjectOnScheduleMinAggregateInputType;
    _max?: SubjectOnScheduleMaxAggregateInputType;
};
export type SubjectOnScheduleGroupByOutputType = {
    id: string;
    subjectId: string;
    ScheduleId: string;
    createdAt: Date;
    updatedAt: Date;
    _count: SubjectOnScheduleCountAggregateOutputType | null;
    _min: SubjectOnScheduleMinAggregateOutputType | null;
    _max: SubjectOnScheduleMaxAggregateOutputType | null;
};
type GetSubjectOnScheduleGroupByPayload<T extends SubjectOnScheduleGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<SubjectOnScheduleGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof SubjectOnScheduleGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], SubjectOnScheduleGroupByOutputType[P]> : Prisma.GetScalarType<T[P], SubjectOnScheduleGroupByOutputType[P]>;
}>>;
export type SubjectOnScheduleWhereInput = {
    AND?: Prisma.SubjectOnScheduleWhereInput | Prisma.SubjectOnScheduleWhereInput[];
    OR?: Prisma.SubjectOnScheduleWhereInput[];
    NOT?: Prisma.SubjectOnScheduleWhereInput | Prisma.SubjectOnScheduleWhereInput[];
    id?: Prisma.StringFilter<"SubjectOnSchedule"> | string;
    subjectId?: Prisma.StringFilter<"SubjectOnSchedule"> | string;
    ScheduleId?: Prisma.StringFilter<"SubjectOnSchedule"> | string;
    createdAt?: Prisma.DateTimeFilter<"SubjectOnSchedule"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"SubjectOnSchedule"> | Date | string;
    subject?: Prisma.XOR<Prisma.SubjectScalarRelationFilter, Prisma.SubjectWhereInput>;
    Schedule?: Prisma.XOR<Prisma.ScheduleScalarRelationFilter, Prisma.ScheduleWhereInput>;
};
export type SubjectOnScheduleOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    subjectId?: Prisma.SortOrder;
    ScheduleId?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    subject?: Prisma.SubjectOrderByWithRelationInput;
    Schedule?: Prisma.ScheduleOrderByWithRelationInput;
    _relevance?: Prisma.SubjectOnScheduleOrderByRelevanceInput;
};
export type SubjectOnScheduleWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    subjectId_ScheduleId?: Prisma.SubjectOnScheduleSubjectIdScheduleIdCompoundUniqueInput;
    AND?: Prisma.SubjectOnScheduleWhereInput | Prisma.SubjectOnScheduleWhereInput[];
    OR?: Prisma.SubjectOnScheduleWhereInput[];
    NOT?: Prisma.SubjectOnScheduleWhereInput | Prisma.SubjectOnScheduleWhereInput[];
    subjectId?: Prisma.StringFilter<"SubjectOnSchedule"> | string;
    ScheduleId?: Prisma.StringFilter<"SubjectOnSchedule"> | string;
    createdAt?: Prisma.DateTimeFilter<"SubjectOnSchedule"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"SubjectOnSchedule"> | Date | string;
    subject?: Prisma.XOR<Prisma.SubjectScalarRelationFilter, Prisma.SubjectWhereInput>;
    Schedule?: Prisma.XOR<Prisma.ScheduleScalarRelationFilter, Prisma.ScheduleWhereInput>;
}, "id" | "subjectId_ScheduleId">;
export type SubjectOnScheduleOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    subjectId?: Prisma.SortOrder;
    ScheduleId?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    _count?: Prisma.SubjectOnScheduleCountOrderByAggregateInput;
    _max?: Prisma.SubjectOnScheduleMaxOrderByAggregateInput;
    _min?: Prisma.SubjectOnScheduleMinOrderByAggregateInput;
};
export type SubjectOnScheduleScalarWhereWithAggregatesInput = {
    AND?: Prisma.SubjectOnScheduleScalarWhereWithAggregatesInput | Prisma.SubjectOnScheduleScalarWhereWithAggregatesInput[];
    OR?: Prisma.SubjectOnScheduleScalarWhereWithAggregatesInput[];
    NOT?: Prisma.SubjectOnScheduleScalarWhereWithAggregatesInput | Prisma.SubjectOnScheduleScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"SubjectOnSchedule"> | string;
    subjectId?: Prisma.StringWithAggregatesFilter<"SubjectOnSchedule"> | string;
    ScheduleId?: Prisma.StringWithAggregatesFilter<"SubjectOnSchedule"> | string;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"SubjectOnSchedule"> | Date | string;
    updatedAt?: Prisma.DateTimeWithAggregatesFilter<"SubjectOnSchedule"> | Date | string;
};
export type SubjectOnScheduleCreateInput = {
    id?: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    subject: Prisma.SubjectCreateNestedOneWithoutSubjectOnScheduleInput;
    Schedule: Prisma.ScheduleCreateNestedOneWithoutSubjectOnRoomsInput;
};
export type SubjectOnScheduleUncheckedCreateInput = {
    id?: string;
    subjectId: string;
    ScheduleId: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type SubjectOnScheduleUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    subject?: Prisma.SubjectUpdateOneRequiredWithoutSubjectOnScheduleNestedInput;
    Schedule?: Prisma.ScheduleUpdateOneRequiredWithoutSubjectOnRoomsNestedInput;
};
export type SubjectOnScheduleUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    subjectId?: Prisma.StringFieldUpdateOperationsInput | string;
    ScheduleId?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type SubjectOnScheduleCreateManyInput = {
    id?: string;
    subjectId: string;
    ScheduleId: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type SubjectOnScheduleUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type SubjectOnScheduleUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    subjectId?: Prisma.StringFieldUpdateOperationsInput | string;
    ScheduleId?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type SubjectOnScheduleListRelationFilter = {
    every?: Prisma.SubjectOnScheduleWhereInput;
    some?: Prisma.SubjectOnScheduleWhereInput;
    none?: Prisma.SubjectOnScheduleWhereInput;
};
export type SubjectOnScheduleOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type SubjectOnScheduleOrderByRelevanceInput = {
    fields: Prisma.SubjectOnScheduleOrderByRelevanceFieldEnum | Prisma.SubjectOnScheduleOrderByRelevanceFieldEnum[];
    sort: Prisma.SortOrder;
    search: string;
};
export type SubjectOnScheduleSubjectIdScheduleIdCompoundUniqueInput = {
    subjectId: string;
    ScheduleId: string;
};
export type SubjectOnScheduleCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    subjectId?: Prisma.SortOrder;
    ScheduleId?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type SubjectOnScheduleMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    subjectId?: Prisma.SortOrder;
    ScheduleId?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type SubjectOnScheduleMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    subjectId?: Prisma.SortOrder;
    ScheduleId?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type SubjectOnScheduleCreateNestedManyWithoutSubjectInput = {
    create?: Prisma.XOR<Prisma.SubjectOnScheduleCreateWithoutSubjectInput, Prisma.SubjectOnScheduleUncheckedCreateWithoutSubjectInput> | Prisma.SubjectOnScheduleCreateWithoutSubjectInput[] | Prisma.SubjectOnScheduleUncheckedCreateWithoutSubjectInput[];
    connectOrCreate?: Prisma.SubjectOnScheduleCreateOrConnectWithoutSubjectInput | Prisma.SubjectOnScheduleCreateOrConnectWithoutSubjectInput[];
    createMany?: Prisma.SubjectOnScheduleCreateManySubjectInputEnvelope;
    connect?: Prisma.SubjectOnScheduleWhereUniqueInput | Prisma.SubjectOnScheduleWhereUniqueInput[];
};
export type SubjectOnScheduleUncheckedCreateNestedManyWithoutSubjectInput = {
    create?: Prisma.XOR<Prisma.SubjectOnScheduleCreateWithoutSubjectInput, Prisma.SubjectOnScheduleUncheckedCreateWithoutSubjectInput> | Prisma.SubjectOnScheduleCreateWithoutSubjectInput[] | Prisma.SubjectOnScheduleUncheckedCreateWithoutSubjectInput[];
    connectOrCreate?: Prisma.SubjectOnScheduleCreateOrConnectWithoutSubjectInput | Prisma.SubjectOnScheduleCreateOrConnectWithoutSubjectInput[];
    createMany?: Prisma.SubjectOnScheduleCreateManySubjectInputEnvelope;
    connect?: Prisma.SubjectOnScheduleWhereUniqueInput | Prisma.SubjectOnScheduleWhereUniqueInput[];
};
export type SubjectOnScheduleUpdateManyWithoutSubjectNestedInput = {
    create?: Prisma.XOR<Prisma.SubjectOnScheduleCreateWithoutSubjectInput, Prisma.SubjectOnScheduleUncheckedCreateWithoutSubjectInput> | Prisma.SubjectOnScheduleCreateWithoutSubjectInput[] | Prisma.SubjectOnScheduleUncheckedCreateWithoutSubjectInput[];
    connectOrCreate?: Prisma.SubjectOnScheduleCreateOrConnectWithoutSubjectInput | Prisma.SubjectOnScheduleCreateOrConnectWithoutSubjectInput[];
    upsert?: Prisma.SubjectOnScheduleUpsertWithWhereUniqueWithoutSubjectInput | Prisma.SubjectOnScheduleUpsertWithWhereUniqueWithoutSubjectInput[];
    createMany?: Prisma.SubjectOnScheduleCreateManySubjectInputEnvelope;
    set?: Prisma.SubjectOnScheduleWhereUniqueInput | Prisma.SubjectOnScheduleWhereUniqueInput[];
    disconnect?: Prisma.SubjectOnScheduleWhereUniqueInput | Prisma.SubjectOnScheduleWhereUniqueInput[];
    delete?: Prisma.SubjectOnScheduleWhereUniqueInput | Prisma.SubjectOnScheduleWhereUniqueInput[];
    connect?: Prisma.SubjectOnScheduleWhereUniqueInput | Prisma.SubjectOnScheduleWhereUniqueInput[];
    update?: Prisma.SubjectOnScheduleUpdateWithWhereUniqueWithoutSubjectInput | Prisma.SubjectOnScheduleUpdateWithWhereUniqueWithoutSubjectInput[];
    updateMany?: Prisma.SubjectOnScheduleUpdateManyWithWhereWithoutSubjectInput | Prisma.SubjectOnScheduleUpdateManyWithWhereWithoutSubjectInput[];
    deleteMany?: Prisma.SubjectOnScheduleScalarWhereInput | Prisma.SubjectOnScheduleScalarWhereInput[];
};
export type SubjectOnScheduleUncheckedUpdateManyWithoutSubjectNestedInput = {
    create?: Prisma.XOR<Prisma.SubjectOnScheduleCreateWithoutSubjectInput, Prisma.SubjectOnScheduleUncheckedCreateWithoutSubjectInput> | Prisma.SubjectOnScheduleCreateWithoutSubjectInput[] | Prisma.SubjectOnScheduleUncheckedCreateWithoutSubjectInput[];
    connectOrCreate?: Prisma.SubjectOnScheduleCreateOrConnectWithoutSubjectInput | Prisma.SubjectOnScheduleCreateOrConnectWithoutSubjectInput[];
    upsert?: Prisma.SubjectOnScheduleUpsertWithWhereUniqueWithoutSubjectInput | Prisma.SubjectOnScheduleUpsertWithWhereUniqueWithoutSubjectInput[];
    createMany?: Prisma.SubjectOnScheduleCreateManySubjectInputEnvelope;
    set?: Prisma.SubjectOnScheduleWhereUniqueInput | Prisma.SubjectOnScheduleWhereUniqueInput[];
    disconnect?: Prisma.SubjectOnScheduleWhereUniqueInput | Prisma.SubjectOnScheduleWhereUniqueInput[];
    delete?: Prisma.SubjectOnScheduleWhereUniqueInput | Prisma.SubjectOnScheduleWhereUniqueInput[];
    connect?: Prisma.SubjectOnScheduleWhereUniqueInput | Prisma.SubjectOnScheduleWhereUniqueInput[];
    update?: Prisma.SubjectOnScheduleUpdateWithWhereUniqueWithoutSubjectInput | Prisma.SubjectOnScheduleUpdateWithWhereUniqueWithoutSubjectInput[];
    updateMany?: Prisma.SubjectOnScheduleUpdateManyWithWhereWithoutSubjectInput | Prisma.SubjectOnScheduleUpdateManyWithWhereWithoutSubjectInput[];
    deleteMany?: Prisma.SubjectOnScheduleScalarWhereInput | Prisma.SubjectOnScheduleScalarWhereInput[];
};
export type SubjectOnScheduleCreateNestedManyWithoutScheduleInput = {
    create?: Prisma.XOR<Prisma.SubjectOnScheduleCreateWithoutScheduleInput, Prisma.SubjectOnScheduleUncheckedCreateWithoutScheduleInput> | Prisma.SubjectOnScheduleCreateWithoutScheduleInput[] | Prisma.SubjectOnScheduleUncheckedCreateWithoutScheduleInput[];
    connectOrCreate?: Prisma.SubjectOnScheduleCreateOrConnectWithoutScheduleInput | Prisma.SubjectOnScheduleCreateOrConnectWithoutScheduleInput[];
    createMany?: Prisma.SubjectOnScheduleCreateManyScheduleInputEnvelope;
    connect?: Prisma.SubjectOnScheduleWhereUniqueInput | Prisma.SubjectOnScheduleWhereUniqueInput[];
};
export type SubjectOnScheduleUncheckedCreateNestedManyWithoutScheduleInput = {
    create?: Prisma.XOR<Prisma.SubjectOnScheduleCreateWithoutScheduleInput, Prisma.SubjectOnScheduleUncheckedCreateWithoutScheduleInput> | Prisma.SubjectOnScheduleCreateWithoutScheduleInput[] | Prisma.SubjectOnScheduleUncheckedCreateWithoutScheduleInput[];
    connectOrCreate?: Prisma.SubjectOnScheduleCreateOrConnectWithoutScheduleInput | Prisma.SubjectOnScheduleCreateOrConnectWithoutScheduleInput[];
    createMany?: Prisma.SubjectOnScheduleCreateManyScheduleInputEnvelope;
    connect?: Prisma.SubjectOnScheduleWhereUniqueInput | Prisma.SubjectOnScheduleWhereUniqueInput[];
};
export type SubjectOnScheduleUpdateManyWithoutScheduleNestedInput = {
    create?: Prisma.XOR<Prisma.SubjectOnScheduleCreateWithoutScheduleInput, Prisma.SubjectOnScheduleUncheckedCreateWithoutScheduleInput> | Prisma.SubjectOnScheduleCreateWithoutScheduleInput[] | Prisma.SubjectOnScheduleUncheckedCreateWithoutScheduleInput[];
    connectOrCreate?: Prisma.SubjectOnScheduleCreateOrConnectWithoutScheduleInput | Prisma.SubjectOnScheduleCreateOrConnectWithoutScheduleInput[];
    upsert?: Prisma.SubjectOnScheduleUpsertWithWhereUniqueWithoutScheduleInput | Prisma.SubjectOnScheduleUpsertWithWhereUniqueWithoutScheduleInput[];
    createMany?: Prisma.SubjectOnScheduleCreateManyScheduleInputEnvelope;
    set?: Prisma.SubjectOnScheduleWhereUniqueInput | Prisma.SubjectOnScheduleWhereUniqueInput[];
    disconnect?: Prisma.SubjectOnScheduleWhereUniqueInput | Prisma.SubjectOnScheduleWhereUniqueInput[];
    delete?: Prisma.SubjectOnScheduleWhereUniqueInput | Prisma.SubjectOnScheduleWhereUniqueInput[];
    connect?: Prisma.SubjectOnScheduleWhereUniqueInput | Prisma.SubjectOnScheduleWhereUniqueInput[];
    update?: Prisma.SubjectOnScheduleUpdateWithWhereUniqueWithoutScheduleInput | Prisma.SubjectOnScheduleUpdateWithWhereUniqueWithoutScheduleInput[];
    updateMany?: Prisma.SubjectOnScheduleUpdateManyWithWhereWithoutScheduleInput | Prisma.SubjectOnScheduleUpdateManyWithWhereWithoutScheduleInput[];
    deleteMany?: Prisma.SubjectOnScheduleScalarWhereInput | Prisma.SubjectOnScheduleScalarWhereInput[];
};
export type SubjectOnScheduleUncheckedUpdateManyWithoutScheduleNestedInput = {
    create?: Prisma.XOR<Prisma.SubjectOnScheduleCreateWithoutScheduleInput, Prisma.SubjectOnScheduleUncheckedCreateWithoutScheduleInput> | Prisma.SubjectOnScheduleCreateWithoutScheduleInput[] | Prisma.SubjectOnScheduleUncheckedCreateWithoutScheduleInput[];
    connectOrCreate?: Prisma.SubjectOnScheduleCreateOrConnectWithoutScheduleInput | Prisma.SubjectOnScheduleCreateOrConnectWithoutScheduleInput[];
    upsert?: Prisma.SubjectOnScheduleUpsertWithWhereUniqueWithoutScheduleInput | Prisma.SubjectOnScheduleUpsertWithWhereUniqueWithoutScheduleInput[];
    createMany?: Prisma.SubjectOnScheduleCreateManyScheduleInputEnvelope;
    set?: Prisma.SubjectOnScheduleWhereUniqueInput | Prisma.SubjectOnScheduleWhereUniqueInput[];
    disconnect?: Prisma.SubjectOnScheduleWhereUniqueInput | Prisma.SubjectOnScheduleWhereUniqueInput[];
    delete?: Prisma.SubjectOnScheduleWhereUniqueInput | Prisma.SubjectOnScheduleWhereUniqueInput[];
    connect?: Prisma.SubjectOnScheduleWhereUniqueInput | Prisma.SubjectOnScheduleWhereUniqueInput[];
    update?: Prisma.SubjectOnScheduleUpdateWithWhereUniqueWithoutScheduleInput | Prisma.SubjectOnScheduleUpdateWithWhereUniqueWithoutScheduleInput[];
    updateMany?: Prisma.SubjectOnScheduleUpdateManyWithWhereWithoutScheduleInput | Prisma.SubjectOnScheduleUpdateManyWithWhereWithoutScheduleInput[];
    deleteMany?: Prisma.SubjectOnScheduleScalarWhereInput | Prisma.SubjectOnScheduleScalarWhereInput[];
};
export type SubjectOnScheduleCreateWithoutSubjectInput = {
    id?: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    Schedule: Prisma.ScheduleCreateNestedOneWithoutSubjectOnRoomsInput;
};
export type SubjectOnScheduleUncheckedCreateWithoutSubjectInput = {
    id?: string;
    ScheduleId: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type SubjectOnScheduleCreateOrConnectWithoutSubjectInput = {
    where: Prisma.SubjectOnScheduleWhereUniqueInput;
    create: Prisma.XOR<Prisma.SubjectOnScheduleCreateWithoutSubjectInput, Prisma.SubjectOnScheduleUncheckedCreateWithoutSubjectInput>;
};
export type SubjectOnScheduleCreateManySubjectInputEnvelope = {
    data: Prisma.SubjectOnScheduleCreateManySubjectInput | Prisma.SubjectOnScheduleCreateManySubjectInput[];
    skipDuplicates?: boolean;
};
export type SubjectOnScheduleUpsertWithWhereUniqueWithoutSubjectInput = {
    where: Prisma.SubjectOnScheduleWhereUniqueInput;
    update: Prisma.XOR<Prisma.SubjectOnScheduleUpdateWithoutSubjectInput, Prisma.SubjectOnScheduleUncheckedUpdateWithoutSubjectInput>;
    create: Prisma.XOR<Prisma.SubjectOnScheduleCreateWithoutSubjectInput, Prisma.SubjectOnScheduleUncheckedCreateWithoutSubjectInput>;
};
export type SubjectOnScheduleUpdateWithWhereUniqueWithoutSubjectInput = {
    where: Prisma.SubjectOnScheduleWhereUniqueInput;
    data: Prisma.XOR<Prisma.SubjectOnScheduleUpdateWithoutSubjectInput, Prisma.SubjectOnScheduleUncheckedUpdateWithoutSubjectInput>;
};
export type SubjectOnScheduleUpdateManyWithWhereWithoutSubjectInput = {
    where: Prisma.SubjectOnScheduleScalarWhereInput;
    data: Prisma.XOR<Prisma.SubjectOnScheduleUpdateManyMutationInput, Prisma.SubjectOnScheduleUncheckedUpdateManyWithoutSubjectInput>;
};
export type SubjectOnScheduleScalarWhereInput = {
    AND?: Prisma.SubjectOnScheduleScalarWhereInput | Prisma.SubjectOnScheduleScalarWhereInput[];
    OR?: Prisma.SubjectOnScheduleScalarWhereInput[];
    NOT?: Prisma.SubjectOnScheduleScalarWhereInput | Prisma.SubjectOnScheduleScalarWhereInput[];
    id?: Prisma.StringFilter<"SubjectOnSchedule"> | string;
    subjectId?: Prisma.StringFilter<"SubjectOnSchedule"> | string;
    ScheduleId?: Prisma.StringFilter<"SubjectOnSchedule"> | string;
    createdAt?: Prisma.DateTimeFilter<"SubjectOnSchedule"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"SubjectOnSchedule"> | Date | string;
};
export type SubjectOnScheduleCreateWithoutScheduleInput = {
    id?: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    subject: Prisma.SubjectCreateNestedOneWithoutSubjectOnScheduleInput;
};
export type SubjectOnScheduleUncheckedCreateWithoutScheduleInput = {
    id?: string;
    subjectId: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type SubjectOnScheduleCreateOrConnectWithoutScheduleInput = {
    where: Prisma.SubjectOnScheduleWhereUniqueInput;
    create: Prisma.XOR<Prisma.SubjectOnScheduleCreateWithoutScheduleInput, Prisma.SubjectOnScheduleUncheckedCreateWithoutScheduleInput>;
};
export type SubjectOnScheduleCreateManyScheduleInputEnvelope = {
    data: Prisma.SubjectOnScheduleCreateManyScheduleInput | Prisma.SubjectOnScheduleCreateManyScheduleInput[];
    skipDuplicates?: boolean;
};
export type SubjectOnScheduleUpsertWithWhereUniqueWithoutScheduleInput = {
    where: Prisma.SubjectOnScheduleWhereUniqueInput;
    update: Prisma.XOR<Prisma.SubjectOnScheduleUpdateWithoutScheduleInput, Prisma.SubjectOnScheduleUncheckedUpdateWithoutScheduleInput>;
    create: Prisma.XOR<Prisma.SubjectOnScheduleCreateWithoutScheduleInput, Prisma.SubjectOnScheduleUncheckedCreateWithoutScheduleInput>;
};
export type SubjectOnScheduleUpdateWithWhereUniqueWithoutScheduleInput = {
    where: Prisma.SubjectOnScheduleWhereUniqueInput;
    data: Prisma.XOR<Prisma.SubjectOnScheduleUpdateWithoutScheduleInput, Prisma.SubjectOnScheduleUncheckedUpdateWithoutScheduleInput>;
};
export type SubjectOnScheduleUpdateManyWithWhereWithoutScheduleInput = {
    where: Prisma.SubjectOnScheduleScalarWhereInput;
    data: Prisma.XOR<Prisma.SubjectOnScheduleUpdateManyMutationInput, Prisma.SubjectOnScheduleUncheckedUpdateManyWithoutScheduleInput>;
};
export type SubjectOnScheduleCreateManySubjectInput = {
    id?: string;
    ScheduleId: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type SubjectOnScheduleUpdateWithoutSubjectInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    Schedule?: Prisma.ScheduleUpdateOneRequiredWithoutSubjectOnRoomsNestedInput;
};
export type SubjectOnScheduleUncheckedUpdateWithoutSubjectInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    ScheduleId?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type SubjectOnScheduleUncheckedUpdateManyWithoutSubjectInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    ScheduleId?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type SubjectOnScheduleCreateManyScheduleInput = {
    id?: string;
    subjectId: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type SubjectOnScheduleUpdateWithoutScheduleInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    subject?: Prisma.SubjectUpdateOneRequiredWithoutSubjectOnScheduleNestedInput;
};
export type SubjectOnScheduleUncheckedUpdateWithoutScheduleInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    subjectId?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type SubjectOnScheduleUncheckedUpdateManyWithoutScheduleInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    subjectId?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type SubjectOnScheduleSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    subjectId?: boolean;
    ScheduleId?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    subject?: boolean | Prisma.SubjectDefaultArgs<ExtArgs>;
    Schedule?: boolean | Prisma.ScheduleDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["subjectOnSchedule"]>;
export type SubjectOnScheduleSelectScalar = {
    id?: boolean;
    subjectId?: boolean;
    ScheduleId?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
};
export type SubjectOnScheduleOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "subjectId" | "ScheduleId" | "createdAt" | "updatedAt", ExtArgs["result"]["subjectOnSchedule"]>;
export type SubjectOnScheduleInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    subject?: boolean | Prisma.SubjectDefaultArgs<ExtArgs>;
    Schedule?: boolean | Prisma.ScheduleDefaultArgs<ExtArgs>;
};
export type $SubjectOnSchedulePayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "SubjectOnSchedule";
    objects: {
        subject: Prisma.$SubjectPayload<ExtArgs>;
        Schedule: Prisma.$SchedulePayload<ExtArgs>;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        subjectId: string;
        ScheduleId: string;
        createdAt: Date;
        updatedAt: Date;
    }, ExtArgs["result"]["subjectOnSchedule"]>;
    composites: {};
};
export type SubjectOnScheduleGetPayload<S extends boolean | null | undefined | SubjectOnScheduleDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$SubjectOnSchedulePayload, S>;
export type SubjectOnScheduleCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<SubjectOnScheduleFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: SubjectOnScheduleCountAggregateInputType | true;
};
export interface SubjectOnScheduleDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['SubjectOnSchedule'];
        meta: {
            name: 'SubjectOnSchedule';
        };
    };
    /**
     * Find zero or one SubjectOnSchedule that matches the filter.
     * @param {SubjectOnScheduleFindUniqueArgs} args - Arguments to find a SubjectOnSchedule
     * @example
     * // Get one SubjectOnSchedule
     * const subjectOnSchedule = await prisma.subjectOnSchedule.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends SubjectOnScheduleFindUniqueArgs>(args: Prisma.SelectSubset<T, SubjectOnScheduleFindUniqueArgs<ExtArgs>>): Prisma.Prisma__SubjectOnScheduleClient<runtime.Types.Result.GetResult<Prisma.$SubjectOnSchedulePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one SubjectOnSchedule that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {SubjectOnScheduleFindUniqueOrThrowArgs} args - Arguments to find a SubjectOnSchedule
     * @example
     * // Get one SubjectOnSchedule
     * const subjectOnSchedule = await prisma.subjectOnSchedule.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends SubjectOnScheduleFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, SubjectOnScheduleFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__SubjectOnScheduleClient<runtime.Types.Result.GetResult<Prisma.$SubjectOnSchedulePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first SubjectOnSchedule that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SubjectOnScheduleFindFirstArgs} args - Arguments to find a SubjectOnSchedule
     * @example
     * // Get one SubjectOnSchedule
     * const subjectOnSchedule = await prisma.subjectOnSchedule.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends SubjectOnScheduleFindFirstArgs>(args?: Prisma.SelectSubset<T, SubjectOnScheduleFindFirstArgs<ExtArgs>>): Prisma.Prisma__SubjectOnScheduleClient<runtime.Types.Result.GetResult<Prisma.$SubjectOnSchedulePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first SubjectOnSchedule that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SubjectOnScheduleFindFirstOrThrowArgs} args - Arguments to find a SubjectOnSchedule
     * @example
     * // Get one SubjectOnSchedule
     * const subjectOnSchedule = await prisma.subjectOnSchedule.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends SubjectOnScheduleFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, SubjectOnScheduleFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__SubjectOnScheduleClient<runtime.Types.Result.GetResult<Prisma.$SubjectOnSchedulePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more SubjectOnSchedules that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SubjectOnScheduleFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all SubjectOnSchedules
     * const subjectOnSchedules = await prisma.subjectOnSchedule.findMany()
     *
     * // Get first 10 SubjectOnSchedules
     * const subjectOnSchedules = await prisma.subjectOnSchedule.findMany({ take: 10 })
     *
     * // Only select the `id`
     * const subjectOnScheduleWithIdOnly = await prisma.subjectOnSchedule.findMany({ select: { id: true } })
     *
     */
    findMany<T extends SubjectOnScheduleFindManyArgs>(args?: Prisma.SelectSubset<T, SubjectOnScheduleFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$SubjectOnSchedulePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a SubjectOnSchedule.
     * @param {SubjectOnScheduleCreateArgs} args - Arguments to create a SubjectOnSchedule.
     * @example
     * // Create one SubjectOnSchedule
     * const SubjectOnSchedule = await prisma.subjectOnSchedule.create({
     *   data: {
     *     // ... data to create a SubjectOnSchedule
     *   }
     * })
     *
     */
    create<T extends SubjectOnScheduleCreateArgs>(args: Prisma.SelectSubset<T, SubjectOnScheduleCreateArgs<ExtArgs>>): Prisma.Prisma__SubjectOnScheduleClient<runtime.Types.Result.GetResult<Prisma.$SubjectOnSchedulePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many SubjectOnSchedules.
     * @param {SubjectOnScheduleCreateManyArgs} args - Arguments to create many SubjectOnSchedules.
     * @example
     * // Create many SubjectOnSchedules
     * const subjectOnSchedule = await prisma.subjectOnSchedule.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends SubjectOnScheduleCreateManyArgs>(args?: Prisma.SelectSubset<T, SubjectOnScheduleCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Delete a SubjectOnSchedule.
     * @param {SubjectOnScheduleDeleteArgs} args - Arguments to delete one SubjectOnSchedule.
     * @example
     * // Delete one SubjectOnSchedule
     * const SubjectOnSchedule = await prisma.subjectOnSchedule.delete({
     *   where: {
     *     // ... filter to delete one SubjectOnSchedule
     *   }
     * })
     *
     */
    delete<T extends SubjectOnScheduleDeleteArgs>(args: Prisma.SelectSubset<T, SubjectOnScheduleDeleteArgs<ExtArgs>>): Prisma.Prisma__SubjectOnScheduleClient<runtime.Types.Result.GetResult<Prisma.$SubjectOnSchedulePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one SubjectOnSchedule.
     * @param {SubjectOnScheduleUpdateArgs} args - Arguments to update one SubjectOnSchedule.
     * @example
     * // Update one SubjectOnSchedule
     * const subjectOnSchedule = await prisma.subjectOnSchedule.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends SubjectOnScheduleUpdateArgs>(args: Prisma.SelectSubset<T, SubjectOnScheduleUpdateArgs<ExtArgs>>): Prisma.Prisma__SubjectOnScheduleClient<runtime.Types.Result.GetResult<Prisma.$SubjectOnSchedulePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more SubjectOnSchedules.
     * @param {SubjectOnScheduleDeleteManyArgs} args - Arguments to filter SubjectOnSchedules to delete.
     * @example
     * // Delete a few SubjectOnSchedules
     * const { count } = await prisma.subjectOnSchedule.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends SubjectOnScheduleDeleteManyArgs>(args?: Prisma.SelectSubset<T, SubjectOnScheduleDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more SubjectOnSchedules.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SubjectOnScheduleUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many SubjectOnSchedules
     * const subjectOnSchedule = await prisma.subjectOnSchedule.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends SubjectOnScheduleUpdateManyArgs>(args: Prisma.SelectSubset<T, SubjectOnScheduleUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create or update one SubjectOnSchedule.
     * @param {SubjectOnScheduleUpsertArgs} args - Arguments to update or create a SubjectOnSchedule.
     * @example
     * // Update or create a SubjectOnSchedule
     * const subjectOnSchedule = await prisma.subjectOnSchedule.upsert({
     *   create: {
     *     // ... data to create a SubjectOnSchedule
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the SubjectOnSchedule we want to update
     *   }
     * })
     */
    upsert<T extends SubjectOnScheduleUpsertArgs>(args: Prisma.SelectSubset<T, SubjectOnScheduleUpsertArgs<ExtArgs>>): Prisma.Prisma__SubjectOnScheduleClient<runtime.Types.Result.GetResult<Prisma.$SubjectOnSchedulePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of SubjectOnSchedules.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SubjectOnScheduleCountArgs} args - Arguments to filter SubjectOnSchedules to count.
     * @example
     * // Count the number of SubjectOnSchedules
     * const count = await prisma.subjectOnSchedule.count({
     *   where: {
     *     // ... the filter for the SubjectOnSchedules we want to count
     *   }
     * })
    **/
    count<T extends SubjectOnScheduleCountArgs>(args?: Prisma.Subset<T, SubjectOnScheduleCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], SubjectOnScheduleCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a SubjectOnSchedule.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SubjectOnScheduleAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends SubjectOnScheduleAggregateArgs>(args: Prisma.Subset<T, SubjectOnScheduleAggregateArgs>): Prisma.PrismaPromise<GetSubjectOnScheduleAggregateType<T>>;
    /**
     * Group by SubjectOnSchedule.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SubjectOnScheduleGroupByArgs} args - Group by arguments.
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
    groupBy<T extends SubjectOnScheduleGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: SubjectOnScheduleGroupByArgs['orderBy'];
    } : {
        orderBy?: SubjectOnScheduleGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, SubjectOnScheduleGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetSubjectOnScheduleGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the SubjectOnSchedule model
     */
    readonly fields: SubjectOnScheduleFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for SubjectOnSchedule.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__SubjectOnScheduleClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    subject<T extends Prisma.SubjectDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.SubjectDefaultArgs<ExtArgs>>): Prisma.Prisma__SubjectClient<runtime.Types.Result.GetResult<Prisma.$SubjectPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    Schedule<T extends Prisma.ScheduleDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.ScheduleDefaultArgs<ExtArgs>>): Prisma.Prisma__ScheduleClient<runtime.Types.Result.GetResult<Prisma.$SchedulePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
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
 * Fields of the SubjectOnSchedule model
 */
export interface SubjectOnScheduleFieldRefs {
    readonly id: Prisma.FieldRef<"SubjectOnSchedule", 'String'>;
    readonly subjectId: Prisma.FieldRef<"SubjectOnSchedule", 'String'>;
    readonly ScheduleId: Prisma.FieldRef<"SubjectOnSchedule", 'String'>;
    readonly createdAt: Prisma.FieldRef<"SubjectOnSchedule", 'DateTime'>;
    readonly updatedAt: Prisma.FieldRef<"SubjectOnSchedule", 'DateTime'>;
}
/**
 * SubjectOnSchedule findUnique
 */
export type SubjectOnScheduleFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SubjectOnSchedule
     */
    select?: Prisma.SubjectOnScheduleSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the SubjectOnSchedule
     */
    omit?: Prisma.SubjectOnScheduleOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.SubjectOnScheduleInclude<ExtArgs> | null;
    /**
     * Filter, which SubjectOnSchedule to fetch.
     */
    where: Prisma.SubjectOnScheduleWhereUniqueInput;
};
/**
 * SubjectOnSchedule findUniqueOrThrow
 */
export type SubjectOnScheduleFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SubjectOnSchedule
     */
    select?: Prisma.SubjectOnScheduleSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the SubjectOnSchedule
     */
    omit?: Prisma.SubjectOnScheduleOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.SubjectOnScheduleInclude<ExtArgs> | null;
    /**
     * Filter, which SubjectOnSchedule to fetch.
     */
    where: Prisma.SubjectOnScheduleWhereUniqueInput;
};
/**
 * SubjectOnSchedule findFirst
 */
export type SubjectOnScheduleFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SubjectOnSchedule
     */
    select?: Prisma.SubjectOnScheduleSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the SubjectOnSchedule
     */
    omit?: Prisma.SubjectOnScheduleOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.SubjectOnScheduleInclude<ExtArgs> | null;
    /**
     * Filter, which SubjectOnSchedule to fetch.
     */
    where?: Prisma.SubjectOnScheduleWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of SubjectOnSchedules to fetch.
     */
    orderBy?: Prisma.SubjectOnScheduleOrderByWithRelationInput | Prisma.SubjectOnScheduleOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for SubjectOnSchedules.
     */
    cursor?: Prisma.SubjectOnScheduleWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` SubjectOnSchedules from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` SubjectOnSchedules.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of SubjectOnSchedules.
     */
    distinct?: Prisma.SubjectOnScheduleScalarFieldEnum | Prisma.SubjectOnScheduleScalarFieldEnum[];
};
/**
 * SubjectOnSchedule findFirstOrThrow
 */
export type SubjectOnScheduleFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SubjectOnSchedule
     */
    select?: Prisma.SubjectOnScheduleSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the SubjectOnSchedule
     */
    omit?: Prisma.SubjectOnScheduleOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.SubjectOnScheduleInclude<ExtArgs> | null;
    /**
     * Filter, which SubjectOnSchedule to fetch.
     */
    where?: Prisma.SubjectOnScheduleWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of SubjectOnSchedules to fetch.
     */
    orderBy?: Prisma.SubjectOnScheduleOrderByWithRelationInput | Prisma.SubjectOnScheduleOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for SubjectOnSchedules.
     */
    cursor?: Prisma.SubjectOnScheduleWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` SubjectOnSchedules from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` SubjectOnSchedules.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of SubjectOnSchedules.
     */
    distinct?: Prisma.SubjectOnScheduleScalarFieldEnum | Prisma.SubjectOnScheduleScalarFieldEnum[];
};
/**
 * SubjectOnSchedule findMany
 */
export type SubjectOnScheduleFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SubjectOnSchedule
     */
    select?: Prisma.SubjectOnScheduleSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the SubjectOnSchedule
     */
    omit?: Prisma.SubjectOnScheduleOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.SubjectOnScheduleInclude<ExtArgs> | null;
    /**
     * Filter, which SubjectOnSchedules to fetch.
     */
    where?: Prisma.SubjectOnScheduleWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of SubjectOnSchedules to fetch.
     */
    orderBy?: Prisma.SubjectOnScheduleOrderByWithRelationInput | Prisma.SubjectOnScheduleOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing SubjectOnSchedules.
     */
    cursor?: Prisma.SubjectOnScheduleWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` SubjectOnSchedules from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` SubjectOnSchedules.
     */
    skip?: number;
    distinct?: Prisma.SubjectOnScheduleScalarFieldEnum | Prisma.SubjectOnScheduleScalarFieldEnum[];
};
/**
 * SubjectOnSchedule create
 */
export type SubjectOnScheduleCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SubjectOnSchedule
     */
    select?: Prisma.SubjectOnScheduleSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the SubjectOnSchedule
     */
    omit?: Prisma.SubjectOnScheduleOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.SubjectOnScheduleInclude<ExtArgs> | null;
    /**
     * The data needed to create a SubjectOnSchedule.
     */
    data: Prisma.XOR<Prisma.SubjectOnScheduleCreateInput, Prisma.SubjectOnScheduleUncheckedCreateInput>;
};
/**
 * SubjectOnSchedule createMany
 */
export type SubjectOnScheduleCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many SubjectOnSchedules.
     */
    data: Prisma.SubjectOnScheduleCreateManyInput | Prisma.SubjectOnScheduleCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * SubjectOnSchedule update
 */
export type SubjectOnScheduleUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SubjectOnSchedule
     */
    select?: Prisma.SubjectOnScheduleSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the SubjectOnSchedule
     */
    omit?: Prisma.SubjectOnScheduleOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.SubjectOnScheduleInclude<ExtArgs> | null;
    /**
     * The data needed to update a SubjectOnSchedule.
     */
    data: Prisma.XOR<Prisma.SubjectOnScheduleUpdateInput, Prisma.SubjectOnScheduleUncheckedUpdateInput>;
    /**
     * Choose, which SubjectOnSchedule to update.
     */
    where: Prisma.SubjectOnScheduleWhereUniqueInput;
};
/**
 * SubjectOnSchedule updateMany
 */
export type SubjectOnScheduleUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update SubjectOnSchedules.
     */
    data: Prisma.XOR<Prisma.SubjectOnScheduleUpdateManyMutationInput, Prisma.SubjectOnScheduleUncheckedUpdateManyInput>;
    /**
     * Filter which SubjectOnSchedules to update
     */
    where?: Prisma.SubjectOnScheduleWhereInput;
    /**
     * Limit how many SubjectOnSchedules to update.
     */
    limit?: number;
};
/**
 * SubjectOnSchedule upsert
 */
export type SubjectOnScheduleUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SubjectOnSchedule
     */
    select?: Prisma.SubjectOnScheduleSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the SubjectOnSchedule
     */
    omit?: Prisma.SubjectOnScheduleOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.SubjectOnScheduleInclude<ExtArgs> | null;
    /**
     * The filter to search for the SubjectOnSchedule to update in case it exists.
     */
    where: Prisma.SubjectOnScheduleWhereUniqueInput;
    /**
     * In case the SubjectOnSchedule found by the `where` argument doesn't exist, create a new SubjectOnSchedule with this data.
     */
    create: Prisma.XOR<Prisma.SubjectOnScheduleCreateInput, Prisma.SubjectOnScheduleUncheckedCreateInput>;
    /**
     * In case the SubjectOnSchedule was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.SubjectOnScheduleUpdateInput, Prisma.SubjectOnScheduleUncheckedUpdateInput>;
};
/**
 * SubjectOnSchedule delete
 */
export type SubjectOnScheduleDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SubjectOnSchedule
     */
    select?: Prisma.SubjectOnScheduleSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the SubjectOnSchedule
     */
    omit?: Prisma.SubjectOnScheduleOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.SubjectOnScheduleInclude<ExtArgs> | null;
    /**
     * Filter which SubjectOnSchedule to delete.
     */
    where: Prisma.SubjectOnScheduleWhereUniqueInput;
};
/**
 * SubjectOnSchedule deleteMany
 */
export type SubjectOnScheduleDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which SubjectOnSchedules to delete
     */
    where?: Prisma.SubjectOnScheduleWhereInput;
    /**
     * Limit how many SubjectOnSchedules to delete.
     */
    limit?: number;
};
/**
 * SubjectOnSchedule without action
 */
export type SubjectOnScheduleDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SubjectOnSchedule
     */
    select?: Prisma.SubjectOnScheduleSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the SubjectOnSchedule
     */
    omit?: Prisma.SubjectOnScheduleOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.SubjectOnScheduleInclude<ExtArgs> | null;
};
export {};
