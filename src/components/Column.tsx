import { Droppable } from 'react-beautiful-dnd';
import Card from './Card';
import { Column as ColumnType, Story } from '../data/mockData';

type ColumnProps = {
  column: ColumnType;
  stories: Story[];
  onCardClick: (storyId: string) => void;
  onAddStoryClick: () => void;
};

const Column = ({ column, stories, onCardClick, onAddStoryClick }: ColumnProps) => {
  return (
    <div className="flex-shrink-0 w-80 bg-gray-200 rounded-lg shadow-md flex flex-col">
      <h3 className="font-bold text-lg p-4 bg-white rounded-t-lg border-b">{column.title}</h3>
      <Droppable droppableId={column.id}>
        {(provided, snapshot) => (
          <div
            ref={provided.innerRef}
            {...provided.droppableProps}
            className={`p-4 min-h-[500px] flex-grow transition-colors duration-200 ${snapshot.isDraggingOver ? 'bg-blue-100' : 'bg-gray-200'}`}
          >
            {stories.map((story, index) => (
              <Card key={story.id} story={story} index={index} onClick={onCardClick} />
            ))}
            {provided.placeholder}
          </div>
        )}
      </Droppable>
      <div className="p-2 border-t">
        <button 
          onClick={onAddStoryClick}
          className="w-full bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-2 px-4 rounded"
        >
          + Add Story
        </button>
      </div>
    </div>
  );
};

export default Column;
