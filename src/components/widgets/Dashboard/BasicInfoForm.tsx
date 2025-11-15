"use client";

import { Input } from "@/components/shadcn-ui/ui/input";
import { Label } from "@/components/shadcn-ui/ui/label";
import { Textarea } from "@/components/shadcn-ui/ui/textarea";
import { PhotoUpload } from "./PhotoUpload";
import { User } from "lucide-react";

interface BasicInfoFormProps {
  title: string;
  name: string;
  job: string;
  email: string;
  phone: string;
  address: string;
  summary: string;
  image: string;
  onTitleChange: (value: string) => void;
  onNameChange: (value: string) => void;
  onJobChange: (value: string) => void;
  onEmailChange: (value: string) => void;
  onPhoneChange: (value: string) => void;
  onAddressChange: (value: string) => void;
  onSummaryChange: (value: string) => void;
  onImageChange: (value: string) => void;
}

export function BasicInfoForm({
  title,
  name,
  job,
  email,
  phone,
  address,
  summary,
  image,
  onTitleChange,
  onNameChange,
  onJobChange,
  onEmailChange,
  onPhoneChange,
  onAddressChange,
  onSummaryChange,
  onImageChange,
}: BasicInfoFormProps) {
  return (
    <div className="space-y-6">
      <h3 className="flex items-center text-lg font-semibold text-white">
        <User className="mr-2 h-5 w-5 text-cyan-400" />
        Basic Information
      </h3>

      {/* Photo Upload */}
      <PhotoUpload image={image} onImageChange={onImageChange} />
      
      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="title" className="text-slate-200">Resume Title *</Label>
          <Input
            id="title"
            placeholder="e.g., Senior Software Engineer Resume"
            value={title}
            onChange={(e) => onTitleChange(e.target.value)}
            className="border-white/10 bg-slate-950/50 text-white placeholder:text-slate-500"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="name" className="text-slate-200">Full Name *</Label>
          <Input
            id="name"
            placeholder="John Doe"
            value={name}
            onChange={(e) => onNameChange(e.target.value)}
            className="border-white/10 bg-slate-950/50 text-white placeholder:text-slate-500"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="job" className="text-slate-200">Job Title *</Label>
          <Input
            id="job"
            placeholder="e.g., Full Stack Developer"
            value={job}
            onChange={(e) => onJobChange(e.target.value)}
            className="border-white/10 bg-slate-950/50 text-white placeholder:text-slate-500"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="email" className="text-slate-200">Email</Label>
          <Input
            id="email"
            type="email"
            placeholder="john@example.com"
            value={email}
            onChange={(e) => onEmailChange(e.target.value)}
            className="border-white/10 bg-slate-950/50 text-white placeholder:text-slate-500"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="phone" className="text-slate-200">Phone</Label>
          <Input
            id="phone"
            placeholder="+1 (555) 123-4567"
            value={phone}
            onChange={(e) => onPhoneChange(e.target.value)}
            className="border-white/10 bg-slate-950/50 text-white placeholder:text-slate-500"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="address" className="text-slate-200">Address</Label>
          <Input
            id="address"
            placeholder="City, State, Country"
            value={address}
            onChange={(e) => onAddressChange(e.target.value)}
            className="border-white/10 bg-slate-950/50 text-white placeholder:text-slate-500"
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="summary" className="text-slate-200">Professional Summary</Label>
        <Textarea
          id="summary"
          placeholder="Write a brief professional summary..."
          value={summary}
          onChange={(e) => onSummaryChange(e.target.value)}
          className="min-h-[100px] border-white/10 bg-slate-950/50 text-white placeholder:text-slate-500"
          rows={4}
        />
      </div>
    </div>
  );
}

