import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import { useCampusStore } from "./campus.store";
import { useCreateCampus, useUpdateCampus } from "./campus.api";
import { CampusRequestDTO } from "./campus.types";

// ─── Validation Schema ──────────────────────────────────────────

export const campusSchema = z.object({
  campusCode: z
    .string()
    .min(1, "Campus code is required")
    .max(10, "Campus code must be 10 characters or less"),

  name: z
    .string()
    .min(1, "Campus name is required")
    .max(100, "Campus name must be 100 characters or less"),

  address: z
    .string()
    .min(1, "Address is required"),

  description: z.string(),

  latitude: z
    .string()
    .min(1, "Latitude is required")
    .regex(/^-?\d*\.?\d+$/, "Must be a valid number"),

  longitude: z
    .string()
    .min(1, "Longitude is required")
    .regex(/^-?\d*\.?\d+$/, "Must be a valid number"),
});

export type CampusFormData = z.infer<typeof campusSchema>;

// ─── Hook ────────────────────────────────────────────────────────

interface UseCampusFormProps {
  onSuccess?: () => void;
  onError?: (error: Error) => void;
}

const defaultValues: CampusFormData = {
  campusCode: "",
  name: "",
  address: "",
  description: "",
  latitude: "",
  longitude: "",
};

export function useCampusForm({
  onSuccess,
  onError,
}: UseCampusFormProps = {}) {
  const {
    selectedCampus,
    modalType,
    isModalOpen,
    closeModal,
  } = useCampusStore();

  const createMutation = useCreateCampus();
  const updateMutation = useUpdateCampus();

  const isEditMode = modalType === "UPDATE";
  const isSubmitting =
    createMutation.isPending || updateMutation.isPending;

  const form = useForm<CampusFormData>({
    resolver: zodResolver(campusSchema),
    defaultValues,
  });

  const { reset, handleSubmit } = form;

  useEffect(() => {
    if (!isModalOpen) return;

    if (isEditMode && selectedCampus) {
      reset({
        campusCode: selectedCampus.campusCode,
        name: selectedCampus.name,
        address: selectedCampus.address,
        description: selectedCampus.description ?? "",
        latitude: String(selectedCampus.latitude),
        longitude: String(selectedCampus.longitude),
      });
    } else {
      reset(defaultValues);
    }
  }, [isModalOpen, isEditMode, selectedCampus, reset]);

  const submit = async (values: CampusFormData) => {
    try {
      const payload: CampusRequestDTO = {
        campusCode: values.campusCode,
        name: values.name,
        address: values.address,
        description: values.description,
        latitude: Number(values.latitude),
        longitude: Number(values.longitude),
      };

      if (isEditMode && selectedCampus) {
        await updateMutation.mutateAsync({
          id: selectedCampus.id,
          data: payload,
        });
      } else {
        await createMutation.mutateAsync(payload);
      }

      reset(defaultValues);
      closeModal();
      onSuccess?.();
    } catch (error) {
      onError?.(error as Error);
    }
  };

  const handleClose = () => {
    reset(defaultValues);
    closeModal();
  };

  return {
    form,
    isEditMode,
    isSubmitting,
    isModalOpen,
    selectedCampus,
    onSubmit: handleSubmit(submit),
    handleClose,
    error: createMutation.error ?? updateMutation.error,
  };
}