import { useState } from 'react';
import { DragDropContext, DropResult } from 'react-beautiful-dnd';
import { initialBoardData, BoardData, Story } from '../data/mockData';
import Column from './Column';
import StoryModal from './StoryModal';

const KanbanBoard = () => {
  const [boardData, setBoardData] = useState<BoardData>(initialBoardData);
  const [selectedStory, setSelectedStory] = useState<Story | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<'create' | 'edit'>('edit');
  const [selectedColumnId, setSelectedColumnId] = useState<string | null>(null);


  const onDragEnd = (result: DropResult) => {
    const { destination, source, draggableId } = result;

    if (!destination) return;

    if (
      destination.droppableId === source.droppableId &&
      destination.index === source.index
    ) {
      return;
    }

    const startColumn = boardData.columns[source.droppableId];
    const finishColumn = boardData.columns[destination.droppableId];

    if (startColumn === finishColumn) {
      const newStoryIds = Array.from(startColumn.storyIds);
      newStoryIds.splice(source.index, 1);
      newStoryIds.splice(destination.index, 0, draggableId);

      const newColumn = { ...startColumn, storyIds: newStoryIds };
      const newBoardData = {
        ...boardData,
        columns: { ...boardData.columns, [newColumn.id]: newColumn },
      };
      setBoardData(newBoardData);
      return;
    }

    const startStoryIds = Array.from(startColumn.storyIds);
    startStoryIds.splice(source.index, 1);
    const newStartColumn = { ...startColumn, storyIds: startStoryIds };

    const finishStoryIds = Array.from(finishColumn.storyIds);
    finishStoryIds.splice(destination.index, 0, draggableId);
    const newFinishColumn = { ...finishColumn, storyIds: finishStoryIds };

    const newBoardData = {
      ...boardData,
      columns: {
        ...boardData.columns,
        [newStartColumn.id]: newStartColumn,
        [newFinishColumn.id]: newFinishColumn,
      },
    };
    setBoardData(newBoardData);
  };

  const openEditModal = (storyId: string) => {
    setSelectedStory(boardData.stories[storyId]);
    setModalMode('edit');
    setIsModalOpen(true);
  };

  const openCreateModal = (columnId: string) => {
    setSelectedStory(null);
    setModalMode('create');
    setSelectedColumnId(columnId);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedStory(null);
    setSelectedColumnId(null);
  };

  const handleSaveStory = (storyData: Omit<Story, 'id' | 'status'> & { id?: string }) => {
    // Edit mode
    if (modalMode === 'edit' && storyData.id) {
      const updatedStory = { ...boardData.stories[storyData.id], ...storyData };
      const newStories = { ...boardData.stories, [storyData.id]: updatedStory };
      setBoardData({ ...boardData, stories: newStories });
    } 
    // Create mode
    else if (modalMode === 'create' && selectedColumnId) {
      const newStoryId = `story-${Date.now()}`;
      const column = boardData.columns[selectedColumnId];
      const newStory: Story = {
        id: newStoryId,
        title: storyData.title,
        points: storyData.points,
        assignee: storyData.assignee,
        description: storyData.description,
        status: column.title as Story['status'],
      };

      const newStories = { ...boardData.stories, [newStoryId]: newStory };
      const newStoryIds = [...column.storyIds, newStoryId];
      const newColumn = { ...column, storyIds: newStoryIds };

      setBoardData({
        ...boardData,
        stories: newStories,
        columns: { ...boardData.columns, [selectedColumnId]: newColumn },
      });
    }
    closeModal();
  };

  const handleDeleteStory = (storyId: string) => {
    const newStories = { ...boardData.stories };
    delete newStories[storyId];

    const newColumns = { ...boardData.columns };
    Object.keys(newColumns).forEach(columnId => {
      newColumns[columnId].storyIds = newColumns[columnId].storyIds.filter(id => id !== storyId);
    });

    setBoardData({ ...boardData, stories: newStories, columns: newColumns });
    closeModal();
  };

  return (
    <>
      <DragDropContext onDragEnd={onDragEnd}>
        <div className="flex overflow-x-auto space-x-4 p-4">
          {boardData.columnOrder.map(columnId => {
            const column = boardData.columns[columnId];
            const stories = column.storyIds.map(storyId => boardData.stories[storyId]);
            return (
              <Column
                key={column.id}
                column={column}
                stories={stories}
                onCardClick={openEditModal}
                onAddStoryClick={() => openCreateModal(column.id)}
              />
            );
          })}
        </div>
      </DragDropContext>
      {isModalOpen && (
        <StoryModal
          story={selectedStory}
          mode={modalMode}
          onClose={closeModal}
          onSave={handleSaveStory}
          onDelete={handleDeleteStory}
        />
      )}
    </>
  );
};

export default KanbanBoard;

''