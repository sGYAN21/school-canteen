import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "../api";

import Modal from "./ui/Modal";
import Button from "./ui/Button";
import Input from "./ui/Input";

const orderSchema = z.object({
  studentId: z.string().min(1, "Please select a student"),
  quantity: z.coerce.number().min(1, "Minimum 1").max(5, "Maximum 5 allowed"),
});

export default function OrderModal({ isOpen, onClose, defaultSnackId, defaultStudentId }) {
  const queryClient = useQueryClient();
  
  const { data: students, isLoading: loadingStudents } = useQuery({
    queryKey: ["students"],
    queryFn: api.getStudents,
    enabled: isOpen,
  });

  const { data: snacks } = useQuery({
    queryKey: ["snacks"],
    queryFn: api.getSnacks,
    enabled: isOpen,
  });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(orderSchema),
    defaultValues: { studentId: defaultStudentId || "", quantity: 1 },
  });

  useEffect(() => {
    if (isOpen) {
      reset({ studentId: defaultStudentId || "", quantity: 1 });
    }
  }, [isOpen, defaultStudentId, reset]);

  const orderMutation = useMutation({
    mutationFn: api.createOrder,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["snacks"] });
      queryClient.invalidateQueries({ queryKey: ["students"] });
      if (defaultStudentId) {
        queryClient.invalidateQueries({ queryKey: ["student", defaultStudentId] });
      }
      onClose();
      reset();
    },
  });

  const onSubmit = (data) => {
    orderMutation.mutate({
      studentId: data.studentId,
      snackId: defaultSnackId,
      quantity: data.quantity,
    });
  };

  const selectedSnack = snacks?.find((s) => s.id === defaultSnackId);

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={`Order ${selectedSnack?.name || "Snack"}`}>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        {!defaultStudentId && (
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Select Student</label>
            <select
              {...register("studentId")}
              className={`w-full px-4 py-2.5 bg-gray-50 border rounded-xl shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 sm:text-sm transition-all ${
                errors.studentId ? "border-red-500" : "border-gray-200"
              }`}
            >
              <option value="">-- Choose a student --</option>
              {loadingStudents ? (
                <option disabled>Loading students...</option>
              ) : (
                students?.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name} (ID: {s.referralCode})
                  </option>
                ))
              )}
            </select>
            {errors.studentId && <p className="mt-1.5 text-sm font-medium text-red-600">{errors.studentId.message}</p>}
          </div>
        )}

        <Input
          type="number"
          label="Quantity (1-5)"
          min="1"
          max="5"
          {...register("quantity")}
          error={errors.quantity?.message}
          className="bg-gray-50 py-2.5 rounded-xl border-gray-200 font-medium"
        />

        <div className="pt-2 flex justify-end space-x-3">
          <Button type="button" variant="secondary" onClick={onClose} disabled={isSubmitting}>
            Cancel
          </Button>
          <Button type="submit" variant="primary" isLoading={isSubmitting}>
            Confirm Order
          </Button>
        </div>
      </form>
    </Modal>
  );
}
