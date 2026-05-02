"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Trash2, Edit, History as HistoryIcon } from "lucide-react";
import { useRouter } from "next/navigation";

interface HistoryTableProps {
  records: any[];
  isLoading: boolean;
  onDelete: (id: string) => void;
  month: string;
  year: string;
  months: string[];
}

export function HistoryTable({
  records,
  isLoading,
  onDelete,
  month,
  year,
  months,
}: HistoryTableProps) {
  const router = useRouter();

  if (isLoading) {
    return <div className="h-40 flex items-center justify-center text-sm font-medium animate-pulse">Loading transaction history...</div>;
  }

  if (records.length === 0) {
    return (
      <div className="h-60 border-2 border-dashed rounded-3xl flex flex-col items-center justify-center gap-4 bg-muted/5">
        <div className="p-4 bg-primary/5 rounded-full ring-1 ring-primary/10">
          <HistoryIcon className="w-8 h-8 text-primary opacity-40 capitalize" />
        </div>
        <p className="text-sm font-medium text-muted-foreground">
          No payouts recorded for {months[parseInt(month) - 1]} {year}.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-xl border bg-card">
      <Table>
        <TableHeader className="bg-muted/10">
          <TableRow>
            <TableHead className="font-black text-[10px] uppercase tracking-wider py-4 pl-6">Beneficiary</TableHead>
            <TableHead className="text-center font-black text-[10px] uppercase tracking-wider py-4">Transaction Amount</TableHead>
            <TableHead className="text-center font-black text-[10px] uppercase tracking-wider py-4 text-muted-foreground">Processed Date</TableHead>
            <TableHead className="text-right font-black text-[10px] uppercase tracking-wider py-4 pr-6">Management</TableHead>
          </TableRow>
        </TableHeader>
        <TableHeader className="bg-muted/30 invisible h-0">
            <TableRow className="h-0 border-none">
                <TableHead colSpan={4} className="h-0 p-0" />
            </TableRow>
        </TableHeader>
        <TableBody>
          {records.map((record) => (
            <TableRow key={record.id} className="group hover:bg-muted/30 transition-colors">
              <TableCell className="pl-6 py-4">
                <div className="flex flex-col gap-0.5">
                    <p className="font-bold text-sm leading-tight text-foreground/90 group-hover:text-primary transition-colors">
                        {record.teacher?.name}
                    </p>
                    <p className="text-[10px] text-muted-foreground font-semibold uppercase tracking-tight">
                        {record.teacher?.email}
                    </p>
                </div>
              </TableCell>
              <TableCell className="text-center text-sm font-black text-emerald-600 tabular-nums py-4">
                {record.amount.toLocaleString()} <span className="text-[10px] text-muted-foreground ml-1 uppercase">{record.currency}</span>
              </TableCell>
              <TableCell className="text-center text-xs text-muted-foreground font-bold py-4">
                {new Date(record.createdAt).toLocaleDateString(undefined, {
                    day: '2-digit',
                    month: 'short',
                    year: 'numeric'
                })}
              </TableCell>
              <TableCell className="text-right pr-6 space-x-1.5 py-4">
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 hover:bg-primary/5 hover:text-primary active:scale-90 transition-all rounded-lg border border-transparent hover:border-primary/10"
                  onClick={() => router.push(`/staff/salary/record?id=${record.id}`)}
                >
                  <Edit className="w-3.5 h-3.5" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 text-destructive hover:bg-destructive/5 active:scale-90 transition-all rounded-lg border border-transparent hover:border-destructive/10"
                  onClick={() => onDelete(record.id)}
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
