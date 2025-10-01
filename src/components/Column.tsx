import { Droppable } from 'react-beautiful-dnd';
import Card from './Card';
import { Column as ColumnType, Story } from '../data/mockData';

type ColumnProps = {
  column: ColumnType;
  stories: Story[];
  onCardClick: (storyId: string) => void;
};

const Column = ({ column, stories, onCardClick }: ColumnProps) => {
  return (
    <div className="flex-shrink-0 w-80 bg-gray-200 rounded-lg shadow-md">
      <h3 className="font-bold text-lg p-4 bg-white rounded-t-lg border-b">{column.title}</h3>
      {/*
        Droppable: カードをドロップできる領域を定義する
        droppableId: ボード内で一意のID
      */}
      <Droppable droppableId={column.id}>
        {(provided, snapshot) => (
          <div
            ref={provided.innerRef} // Droppable要素としてDOMをライブラリに渡す
            {...provided.droppableProps} // ドロップ領域に必要なprops
            className={`p-4 min-h-[500px] transition-colors duration-200 ${snapshot.isDraggingOver ? 'bg-blue-100' : 'bg-gray-200'}`}
          >
            {stories.map((story, index) => (
              <Card key={story.id} story={story} index={index} onClick={onCardClick} />
            ))}
            {provided.placeholder} {/* ドロップ領域の高さを確保するためのプレースホルダー */}
          </div>
        )}
      </Droppable>
    </div>
  );
};

export default Column;
