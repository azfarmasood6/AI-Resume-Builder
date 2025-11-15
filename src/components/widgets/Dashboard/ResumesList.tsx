"use client";

import { Card, CardContent } from "@/components/shadcn-ui/ui/card";
import { FileText } from "lucide-react";
import { Resume } from "@/components/types/Resume";
import { ResumeCard } from "./ResumeCard";

interface ResumesListProps {
  resumes: Resume[];
  isLoading: boolean;
  onEdit: (resume: Resume) => void;
  onDelete: (id: string) => void;
}

export function ResumesList({ resumes, isLoading, onEdit, onDelete }: ResumesListProps) {
  if (isLoading) {
    return (
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {[1, 2, 3].map((i) => (
          <Card key={i} className="border-white/10 bg-slate-900/50">
            <CardContent className="p-6">
              <div className="h-40 animate-pulse rounded-lg bg-slate-800" />
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  if (resumes.length === 0) {
    return (
      <Card className="border-white/10 bg-slate-900/50">
        <CardContent className="flex flex-col items-center justify-center py-12 text-center">
          <FileText className="mb-4 h-12 w-12 text-slate-600" />
          <p className="mb-2 text-lg font-semibold text-white">No resumes yet</p>
          <p className="text-slate-400">Create your first resume to get started!</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {resumes.map((resume) => (
        <ResumeCard
          key={resume._id}
          resume={resume}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}

