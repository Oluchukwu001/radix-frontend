// CampusTable.tsx
'use client';

import { useState } from 'react';
import { Pencil, Trash2, Plus, Search } from 'lucide-react';
import { useCampusStore } from '../../utils/campus.store';
import { useCampuses } from '../../utils/campus.api';
import { CampusResponseDTO } from '../../utils/campus.types';

export default function CampusTable() {
  const [searchTerm, setSearchTerm] = useState('');
  
  // Use the hook with object parameters
  const { data, isLoading, error } = useCampuses({
    page: 0,
    size: 100,
    sortBy: 'name',
    sortDir: 'asc'
  });
  
  const { openCreateModal, openUpdateModal, openDeleteModal, setSelectedCampus } = useCampusStore();

  // ─── Filter campuses by search term ──────────────────────────
  const filteredCampuses = data?.content?.filter((campus) =>
    campus.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    campus.campusCode.toLowerCase().includes(searchTerm.toLowerCase()) ||
    campus.address.toLowerCase().includes(searchTerm.toLowerCase())
  ) || [];

  // ─── Handlers ──────────────────────────────────────────────────
  const handleCreate = () => {
    openCreateModal();
  };

  const handleEdit = (campus: CampusResponseDTO) => {
    setSelectedCampus(campus);
    openUpdateModal(campus);
  };

  const handleDelete = (campus: CampusResponseDTO) => {
    setSelectedCampus(campus);
    openDeleteModal(campus);
  };

  // ─── Loading State ────────────────────────────────────────────
  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 border-4 border-blue-500 rounded-full animate-spin border-t-transparent"></div>
      </div>
    );
  }

  // ─── Error State ──────────────────────────────────────────────
  if (error) {
    return (
      <div className="flex items-center justify-center h-64 text-red-500">
        <p>Error loading campuses: {error.message}</p>
      </div>
    );
  }

  // ─── Render ──────────────────────────────────────────────────
  return (
    <div className="w-full">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
        <div className="relative w-full sm:w-80">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search campuses..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-2 text-sm border border-gray-200 rounded-xl focus:outline-none focus:border-blue-400 transition-colors"
          />
        </div>
        <button
          onClick={handleCreate}
          className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-xl hover:bg-blue-700 transition-colors whitespace-nowrap"
        >
          <Plus className="w-4 h-4" />
          Add Campus
        </button>
      </div>

      {/* Table */}
      <div className="overflow-x-auto bg-white rounded-2xl border border-gray-200">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-200 bg-gray-50">
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Code
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Name
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Address
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Coordinates
              </th>
              <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {filteredCampuses.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-4 py-8 text-center text-gray-500">
                  {searchTerm ? 'No campuses match your search' : 'No campuses found'}
                </td>
              </tr>
            ) : (
              filteredCampuses.map((campus) => (
                <tr
                  key={campus.id}
                  className="hover:bg-gray-50 transition-colors"
                >
                  <td className="px-4 py-3 font-mono text-xs text-gray-600">
                    {campus.campusCode}
                  </td>
                  <td className="px-4 py-3 font-medium text-gray-900">
                    {campus.name}
                  </td>
                  <td className="px-4 py-3 text-gray-600 max-w-xs truncate">
                    {campus.address}
                  </td>
                  <td className="px-4 py-3 text-xs text-gray-500">
                    {campus.latitude.toFixed(6)}, {campus.longitude.toFixed(6)}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => handleEdit(campus)}
                        className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                        title="Edit"
                      >
                        <Pencil className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(campus)}
                        className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                        title="Delete"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Footer - showing total count */}
      <div className="mt-4 text-sm text-gray-500">
        Showing {filteredCampuses.length} of {data?.totalElements || 0} campuses
      </div>
    </div>
  );
}