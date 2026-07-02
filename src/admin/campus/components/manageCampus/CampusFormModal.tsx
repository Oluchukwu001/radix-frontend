'use client';

import { CustomInput, CustomTextArea } from "@/src/admin/shared/components/CustomComponents";
import { useDeleteCampus } from "../../utils/campus.api";
import { useCampusStore } from "../../utils/campus.store";
import { useCampusForm } from "../../utils/useCampusForm";


interface CampusFormModalProps {
  onSuccess?: () => void;
  onError?: (error: Error) => void;
}

export function CampusFormModal({ onSuccess, onError }: CampusFormModalProps) {
  const { modalType, isModalOpen } = useCampusStore();
  const deleteMutation = useDeleteCampus();

  const {
    form: {
      register,
      formState: { errors },
    },
    isEditMode,
    isSubmitting,
    onSubmit,
    handleClose,
    error,
  } = useCampusForm({ onSuccess, onError });

  const isDeleteMode = modalType === 'DELETE';

  const handleDelete = async () => {
    const selectedCampus = useCampusStore.getState().selectedCampus;
    if (!selectedCampus) return;

    try {
      await deleteMutation.mutateAsync(selectedCampus.id);
      handleClose();
      onSuccess?.();
    } catch (error) {
      onError?.(error as Error);
    }
  };

  if (!isModalOpen) return null;

  if (isDeleteMode) {
    const selectedCampus = useCampusStore.getState().selectedCampus;

    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
        <div className="mx-4 w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
          <h2 className="mb-2 text-lg font-semibold text-gray-900">Delete Campus</h2>

          <p className="mb-6 text-sm text-gray-600">
            Are you sure you want to delete <span className="font-medium">{selectedCampus?.name}</span>? This action cannot be undone.
          </p>

          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={handleClose}
              disabled={isSubmitting}
              className="rounded-xl bg-gray-100 px-4 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-200"
            >
              Cancel
            </button>

            <button
              type="button"
              onClick={handleDelete}
              disabled={isSubmitting}
              className="rounded-xl bg-red-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-red-700 disabled:opacity-60"
            >
              {deleteMutation.isPending ? 'Deleting...' : 'Delete'}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="mx-4 max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-6 shadow-xl">
        <h2 className="mb-4 text-lg font-semibold text-gray-900">
          {isEditMode ? 'Edit Campus' : 'Create Campus'}
        </h2>

        <form onSubmit={onSubmit} className="space-y-4">
          <CustomInput
            label="Campus Code"
            placeholder="e.g. CAMPUS-001"
            error={errors.campusCode?.message}
            disabled={isSubmitting}
            {...register('campusCode')}
          />

          <CustomInput
            label="Campus Name"
            placeholder="Enter campus name"
            error={errors.name?.message}
            disabled={isSubmitting}
            {...register('name')}
          />

          <CustomInput
            label="Address"
            placeholder="Enter campus address"
            error={errors.address?.message}
            disabled={isSubmitting}
            {...register('address')}
          />

          <CustomTextArea
            label="Description"
            placeholder="Enter campus description"
            rows={3}
            error={errors.description?.message}
            disabled={isSubmitting}
            {...register('description')}
          />

          <div className="grid grid-cols-2 gap-4">
            <CustomInput
              label="Latitude"
              placeholder="e.g. 40.7128"
              error={errors.latitude?.message}
              disabled={isSubmitting}
              {...register('latitude')}
            />

            <CustomInput
              label="Longitude"
              placeholder="e.g. -74.0060"
              error={errors.longitude?.message}
              disabled={isSubmitting}
              {...register('longitude')}
            />
          </div>

          {error && (
            <p className="text-sm text-red-500">
              {error.message || 'Failed to save campus'}
            </p>
          )}

          <div className="flex justify-end gap-3 border-t border-gray-100 pt-4">
            <button
              type="button"
              onClick={handleClose}
              disabled={isSubmitting}
              className="rounded-xl bg-gray-100 px-4 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-200"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={isSubmitting}
              className="rounded-xl bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700 disabled:opacity-60"
            >
              {isSubmitting ? 'Saving...' : isEditMode ? 'Update' : 'Create'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}