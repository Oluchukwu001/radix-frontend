// campus.store.ts
import { create } from 'zustand';
import { CampusResponseDTO } from './campus.types';

export type ModalType = 'CREATE' | 'UPDATE' | 'DELETE' | null;

interface CampusStore {
  // State
  selectedCampus: CampusResponseDTO | null;
  modalType: ModalType;
  isModalOpen: boolean;
  // Actions
  setSelectedCampus: (campus: CampusResponseDTO | null) => void;
  openCreateModal: () => void;
  openUpdateModal: (campus: CampusResponseDTO) => void;
  openDeleteModal: (campus: CampusResponseDTO) => void;
  closeModal: () => void;
  reset: () => void;
}

export const useCampusStore = create<CampusStore>((set) => ({
  // Initial state
  selectedCampus: null,
  modalType: null,
  isModalOpen: false,
  // Actions
  setSelectedCampus: (campus) => 
    set({ selectedCampus: campus }),

  openCreateModal: () => 
    set({ 
      modalType: 'CREATE', 
      selectedCampus: null,
      isModalOpen: true 
    }),

  openUpdateModal: (campus) => 
    set({ 
      modalType: 'UPDATE', 
      selectedCampus: campus,
      isModalOpen: true 
    }),

  openDeleteModal: (campus) => 
    set({ 
      modalType: 'DELETE', 
      selectedCampus: campus,
      isModalOpen: true 
    }),

  closeModal: () => 
    set({ 
      isModalOpen: false, 
      modalType: null,
    }),
  reset: () => 
    set({ 
      selectedCampus: null, 
      modalType: null, 
      isModalOpen: false 
    }),
}));