import React, { useState, useEffect } from 'react';
import { Plus, AlertCircle } from 'lucide-react';
import Navbar from '../components/Navbar';
import NoteCard from '../components/NoteCard';
import NoteModal from '../components/NoteModal';
import FilterBar from '../components/FilterBar';
import Loader from '../components/Loader';
import { notesService } from '../services/notesService';

const Dashboard = () => {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedNote, setSelectedNote] = useState(null);
  const [error, setError] = useState('');
  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalPages: 1,
    hasNextPage: false,
    hasPrevPage: false,
  });
  const [filters, setFilters] = useState({
    query: '',
    sortBy: 'createdAt',
    sortType: 'desc',
    tags: '',
    page: 1,
    limit: 9,
  });

  useEffect(() => {
    fetchNotes();
  }, [filters]);

  // const fetchNotes = async () => {
  //   setLoading(true);
  //   setError('');
  //   try {
  //     const response = await notesService.getNotes(filters);
  //     console.log('Notes response:', response);
      
      
  //     if (response.data) {
  //       setNotes(response.data.notes || []); 
  //       if (response.data.pagination) {
  //         setPagination(response.data.pagination);
  //       }
  //     } else {
  //       setNotes([]);
  //     }
  //   } catch (error) {
  //     console.error('Fetch notes error:', error);
  //     setError(error.response?.data?.message || 'Failed to fetch notes');
  //     setNotes([]);
  //   } finally {
  //     setLoading(false);
  //   }
  // };

const fetchNotes = async () => {
  setLoading(true);
  setError('');
  try {
    const response = await notesService.getNotes(filters);
    // console.log('Notes response:', response);

    const notesFromRes =
      response?.data?.notes ??
      response?.message?.notes ??
      response?.data ??
      [];

    const paginationFromRes =
      response?.data?.pagination ??
      response?.message?.pagination ??
      response?.pagination ??
      { currentPage: 1, totalPages: 1, hasNextPage: false, hasPrevPage: false };

  
    const notesArr = Array.isArray(notesFromRes) ? notesFromRes : [];

    setNotes(notesArr);
    setPagination(prev => ({ ...prev, ...paginationFromRes }));

  } catch (err) {
    console.error('Fetch notes error:', err);
    setError(err.response?.data?.message || err.message || 'Failed to fetch notes');
    setNotes([]);
  } finally {
    setLoading(false);
  }
};


  const handleCreateNote = async (noteData) => {
    setActionLoading(true);
    setError('');
    try {
      const payload = {
        title: noteData.title,
        content: noteData.content,
        tags: noteData.tags ? noteData.tags.split(',').map(t => t.trim()).filter(Boolean) : [],
      };

      if (selectedNote) {
        await notesService.updateNote(selectedNote._id, payload);
      } else {
        await notesService.createNote(payload);
      }

      setIsModalOpen(false);
      setSelectedNote(null);
      fetchNotes();
    } catch (error) {
      setError(error.response?.data?.message || 'Failed to save note');
    } finally {
      setActionLoading(false);
    }
  };

  const handleEditNote = (note) => {
    setSelectedNote(note);
    setIsModalOpen(true);
  };

  const handleDeleteNote = async (noteId) => {
    if (!window.confirm('Are you sure you want to delete this note?')) return;

    setError('');
    try {
      await notesService.deleteNote(noteId);
      fetchNotes();
    } catch (error) {
      setError(error.response?.data?.message || 'Failed to delete note');
    }
  };

  const handleClearFilters = () => {
    setFilters({
      ...filters,
      query: '',
      tags: '',
      page: 1,
    });
  };

  const handlePageChange = (newPage) => {
    setFilters({ ...filters, page: newPage });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">My Notes</h1>
            <p className="text-gray-600 mt-1">
              {notes.length} {notes.length === 1 ? 'note' : 'notes'} found
            </p>
          </div>
          <button
            onClick={() => {
              setSelectedNote(null);
              setIsModalOpen(true);
            }}
            className="btn-primary flex items-center space-x-2"
          >
            <Plus className="w-5 h-5" />
            <span>Create Note</span>
          </button>
        </div>

        {/* Filter Bar */}
        <FilterBar
          filters={filters}
          setFilters={setFilters}
          onClearFilters={handleClearFilters}
        />

        {/* Error Message */}
        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-center">
            <AlertCircle className="w-5 h-5 text-red-600 mr-3" />
            <p className="text-sm text-red-600">{error}</p>
          </div>
        )}

        {/* Notes Grid */}
        {loading ? (
          <div className="flex justify-center items-center py-20">
            <Loader size="lg" />
          </div>
        ) : notes.length === 0 ? (
          <div className="text-center py-20">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gray-100 mb-4">
              <Plus className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No notes found</h3>
            <p className="text-gray-600 mb-6">
              {filters.query || filters.tags
                ? 'Try adjusting your filters'
                : 'Get started by creating your first note'}
            </p>
            {!filters.query && !filters.tags && (
              <button
                onClick={() => setIsModalOpen(true)}
                className="btn-primary inline-flex items-center space-x-2"
              >
                <Plus className="w-5 h-5" />
                <span>Create Your First Note</span>
              </button>
            )}
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {notes.map((note) => (
                <NoteCard
                  key={note._id}
                  note={note}
                  onEdit={handleEditNote}
                  onDelete={handleDeleteNote}
                />
              ))}
            </div>

            {/* Pagination */}
            {pagination.totalPages > 1 && (
              <div className="mt-8 flex justify-center items-center space-x-2">
                <button
                  onClick={() => handlePageChange(filters.page - 1)}
                  disabled={!pagination.hasPrevPage}
                  className="px-4 py-2 bg-white border border-gray-300 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
                >
                  Previous
                </button>
                <span className="text-gray-700 px-4">
                  Page {pagination.currentPage} of {pagination.totalPages}
                </span>
                <button
                  onClick={() => handlePageChange(filters.page + 1)}
                  disabled={!pagination.hasNextPage}
                  className="px-4 py-2 bg-white border border-gray-300 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
                >
                  Next
                </button>
              </div>
            )}
          </>
        )}
      </div>

      {/* Note Modal */}
      <NoteModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setSelectedNote(null);
        }}
        onSave={handleCreateNote}
        note={selectedNote}
        loading={actionLoading}
      />
    </div>
  );
};

export default Dashboard;