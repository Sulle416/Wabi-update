"use client";

import { useState, useEffect } from "react";
import { useSubjectStore, type Subject } from "../_store/subjectStore";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Edit2, Trash2 } from "lucide-react";
import { SubjectFormModal } from "./SubjectFormModal";

export function SubjectsTable() {
  const subjects = useSubjectStore((state) => state.subjects);
  const fetchSubjects = useSubjectStore((state) => state.fetchSubjects);
  const deleteSubject = useSubjectStore((state) => state.deleteSubject);
  const isLoading = useSubjectStore((state) => state.isLoading);

  const [selectedSubject, setSelectedSubject] = useState<Subject | null>(null);
  const [formOpen, setFormOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [subjectToDelete, setSubjectToDelete] = useState<Subject | null>(null);

  useEffect(() => {
    fetchSubjects();
  }, [fetchSubjects]);

  const handleEdit = (subject: Subject) => {
    setSelectedSubject(subject);
    setFormOpen(true);
  };

  const handleDeleteClick = (subject: Subject) => {
    setSubjectToDelete(subject);
    setDeleteOpen(true);
  };

  const handleDelete = async () => {
    if (subjectToDelete) {
      await deleteSubject(subjectToDelete.id);
      setDeleteOpen(false);
      setSubjectToDelete(null);
    }
  };

  const handleFormOpenChange = (open: boolean) => {
    setFormOpen(open);
    if (!open) setSelectedSubject(null);
  };

  if (isLoading) {
    return (
      <div className="space-y-3 p-4">
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-16 bg-muted/20 animate-pulse rounded-lg" />
        ))}
      </div>
    );
  }

  return (
    <>
      <div className="sm:hidden bg-card">
        {subjects.length === 0 ? (
          <div className="px-4 py-8 text-center text-sm text-muted-foreground">
            No subjects found. Add a subject to get started.
          </div>
        ) : (
          <div className="divide-y divide-[#E9E9E7] dark:divide-[#2F2F2F]">
            {subjects.map((subject) => (
              <article key={subject.id} className="px-4 py-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0 flex-1">
                    <p className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#9b9a97] dark:text-[#5F5E5B]">
                      Subject Name
                    </p>
                    <h3 className="mt-1 break-words text-sm font-semibold text-[#37352f] dark:text-[#EBEBEB]">
                      {subject.name}
                    </h3>
                  </div>
                  <div className="flex shrink-0 gap-1">
                    <Button
                      size="icon"
                      variant="ghost"
                      onClick={() => handleEdit(subject)}
                      className="h-8 w-8 hover:bg-primary/10"
                      aria-label={`Edit ${subject.name}`}
                    >
                      <Edit2 className="w-4 h-4 text-primary" />
                    </Button>
                    <Button
                      size="icon"
                      variant="ghost"
                      onClick={() => handleDeleteClick(subject)}
                      className="h-8 w-8 hover:bg-destructive/10"
                      aria-label={`Delete ${subject.name}`}
                    >
                      <Trash2 className="w-4 h-4 text-destructive" />
                    </Button>
                  </div>
                </div>

                <div className="mt-4">
                  <p className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#9b9a97] dark:text-[#5F5E5B]">
                    Description
                  </p>
                  <p className="mt-1 break-words text-sm leading-6 text-muted-foreground">
                    {subject.description || "No description"}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between gap-3 text-xs text-muted-foreground">
                  <span>Created</span>
                  <time dateTime={new Date(subject.createdAt).toISOString()}>
                    {new Date(subject.createdAt).toLocaleDateString()}
                  </time>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      <div className="hidden overflow-hidden bg-card sm:block">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Subject Name</TableHead>
              <TableHead>Description</TableHead>
              <TableHead>Created At</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {subjects.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={4}
                  className="text-center py-8 text-muted-foreground"
                >
                  No subjects found. Add a subject to get started.
                </TableCell>
              </TableRow>
            ) : (
              subjects.map((subject) => (
                <TableRow key={subject.id}>
                  <TableCell className="font-medium">{subject.name}</TableCell>
                  <TableCell className="text-muted-foreground">
                    {subject.description || "No description"}
                  </TableCell>
                  <TableCell className="text-muted-foreground text-sm">
                    {new Date(subject.createdAt).toLocaleDateString()}
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => handleEdit(subject)}
                        className="hover:bg-primary/10"
                      >
                        <Edit2 className="w-4 h-4 text-primary" />
                      </Button>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => handleDeleteClick(subject)}
                        className="hover:bg-destructive/10"
                      >
                        <Trash2 className="w-4 h-4 text-destructive" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      <SubjectFormModal
        open={formOpen}
        onOpenChange={handleFormOpenChange}
        subject={selectedSubject}
      />

      <AlertDialog open={deleteOpen} onOpenChange={setDeleteOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Subject</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete &quot;{subjectToDelete?.name}
              &quot;? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <div className="flex justify-end gap-3 mt-4">
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              Delete
            </AlertDialogAction>
          </div>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
