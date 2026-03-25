import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "../api";

import Button from "./ui/Button";
import Input from "./ui/Input";
import { UserPlus } from "lucide-react";

const studentSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters letters").max(50, "Name too long"),
});

export default function CreateStudentForm() {
  const queryClient = useQueryClient();
  
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(studentSchema),
  });

  const mutation = useMutation({
    mutationFn: api.createStudent,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["students"] });
      reset();
    },
  });

  const onSubmit = (data) => {
    mutation.mutate(data);
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm sticky top-24">
      <div className="flex items-center space-x-2 mb-6 border-b border-gray-100 pb-4">
        <UserPlus className="text-indigo-600" size={24} />
        <h2 className="text-xl font-bold text-gray-900">Add New Student</h2>
      </div>
      
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        <Input
          label="Full Name"
          placeholder="e.g. John Doe"
          {...register("name")}
          error={errors.name?.message}
          className="bg-gray-50 py-2.5 rounded-xl border-gray-200"
        />
        
        <Button type="submit" variant="primary" className="w-full py-2.5 font-bold mt-2" isLoading={isSubmitting}>
          Create Student
        </Button>
      </form>
    </div>
  );
}
