import { useState, useEffect } from 'react';
import { Story } from "../data/mockData";

type StoryModalProps = {
  story: Story | null;
  mode: 'create' | 'edit';
  onClose: () => void;
  onSave: (storyData: Omit<Story, 'id' | 'status'> & { id?: string }) => void;
  onDelete: (storyId: string) => void;
};

const StoryModal = ({ story, mode, onClose, onSave, onDelete }: StoryModalProps) => {
  const [isEditing, setIsEditing] = useState(mode === 'create');
  const [formData, setFormData] = useState({
    title: '',
    assignee: '',
    points: 0,
    description: '',
  });

  useEffect(() => {
    if (mode === 'edit' && story) {
      setFormData({
        title: story.title,
        assignee: story.assignee,
        points: story.points,
        description: story.description,
      });
      setIsEditing(false);
    } else {
      setFormData({ title: '', assignee: '', points: 0, description: '' });
      setIsEditing(true);
    }
  }, [story, mode]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: name === 'points' ? parseInt(value) || 0 : value }));
  };

  const handleSave = () => {
    onSave({ id: story?.id, ...formData });
  };

  const handleDelete = () => {
    if (story?.id) {
      if (window.confirm('Are you sure you want to delete this story?')) {
        onDelete(story.id);
      }
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center" onClick={onClose}>
      <div className="bg-white rounded-lg shadow-2xl w-full max-w-2xl p-8 relative" onClick={e => e.stopPropagation()}>
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-500 hover:text-gray-800 text-2xl">&times;</button>
        
        {isEditing ? (
          <input 
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            className="text-3xl font-bold mb-4 text-gray-800 w-full border-b-2 border-gray-300 focus:outline-none focus:border-blue-500"
            placeholder="Story Title"
          />
        ) : (
          <h2 className="text-3xl font-bold mb-4 text-gray-800">{formData.title}</h2>
        )}

        <div className="grid grid-cols-3 gap-4 mb-6 text-lg">
          {isEditing ? (
            <>
              <input type="text" name="assignee" value={formData.assignee} onChange={handleChange} className="bg-gray-100 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Assignee" />
              <input type="number" name="points" value={formData.points} onChange={handleChange} className="bg-gray-100 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Points" />
              <div className="bg-gray-100 p-3 rounded-lg"><span className="font-semibold">Status:</span> {story?.status || 'New'}</div>
            </>
          ) : (
            <>
              <div className="bg-gray-100 p-3 rounded-lg"><span className="font-semibold">担当者:</span> {formData.assignee}</div>
              <div className="bg-gray-100 p-3 rounded-lg"><span className="font-semibold">ポイント:</span> {formData.points}</div>
              <div className="bg-gray-100 p-3 rounded-lg"><span className="font-semibold">ステータス:</span> {story?.status}</div>
            </>
          )}
        </div>

        <div className="mb-6">
          <h3 className="text-xl font-semibold mb-2 border-b pb-2">説明</h3>
          {isEditing ? (
            <textarea 
              name="description"
              value={formData.description}
              onChange={handleChange}
              className="text-gray-700 whitespace-pre-wrap w-full h-32 p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Story Description"
            />
          ) : (
            <p className="text-gray-700 whitespace-pre-wrap min-h-[8rem]">{formData.description}</p>
          )}
        </div>

        <div className="flex justify-end space-x-4 mt-8">
          {mode === 'edit' && (
            <button onClick={handleDelete} className="bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-4 rounded">Delete</button>
          )}
          {isEditing ? (
            <button onClick={handleSave} className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded">Save</button>
          ) : (
            <button onClick={() => setIsEditing(true)} className="bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-4 rounded">Edit</button>
          )}
        </div>
      </div>
    </div>
  );
};

export default StoryModal;
