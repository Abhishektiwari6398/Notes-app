import React from "react";
import { Edit, Trash2, Clock } from 'lucide-react';
import { formatDate, truncateText, getTagColor } from '../utils/helpers';

const NoteCard = ({ note, onEdit, onDelete }) => {
  return (
    <div className="card p-5 hover:scale-[1.02] transition-transform duration-200">
      <div className="flex justify-between items-start mb-3">
        <h3 className="text-xl font-semibold text-gray-900 flex-1 pr-4">
          {note.title}
        </h3>
        <div className="flex space-x-2">
          <button
            onClick={() => onEdit(note)}
            className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
            title="Edit"
          >
            <Edit className="w-5 h-5" />
          </button>
          <button
            onClick={() => onDelete(note._id)}
            className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
            title="Delete"
          >
            <Trash2 className="w-5 h-5" />
          </button>
        </div>
      </div>

      <p className="text-gray-600 mb-4 whitespace-pre-wrap">
        {truncateText(note.content, 150)}
      </p>

      {/* Tags */}
      {note.tags && note.tags.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-4">
          {note.tags.map((tag, index) => (
            <span
              key={index}
              className={`px-3 py-1 rounded-full text-xs font-medium ${getTagColor(index)}`}
            >
              {tag}
            </span>
          ))}
        </div>
      )}

      {/* Date */}
      <div className="flex items-center text-sm text-gray-500">
        <Clock className="w-4 h-4 mr-1" />
        {formatDate(note.createdAt)}
      </div>
    </div>
  );
};

export default NoteCard;