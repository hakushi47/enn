import { Draggable } from 'react-beautiful-dnd';
import { Story } from '../data/mockData';

type CardProps = {
  story: Story;
  index: number;
  onClick: (storyId: string) => void;
};

const Card = ({ story, index, onClick }: CardProps) => {
  return (
    /*
      Draggable: ドラッグ可能な要素を定義する
      draggableId: ボード内で一意のID
      index: リスト内での順序。パフォーマンス最適化に使われる
    */
    <Draggable draggableId={story.id} index={index}>
      {(provided, snapshot) => (
        <div
          ref={provided.innerRef} // Draggable要素としてDOMをライブラリに渡す
          {...provided.draggableProps} // ドラッグに必要なprops
          {...provided.dragHandleProps} // ドラッグハンドル（どこを掴んで動かすか）のprops
          onClick={() => onClick(story.id)}
          className={`bg-white rounded-lg p-4 mb-4 shadow hover:shadow-lg cursor-pointer transition-shadow duration-200 ${snapshot.isDragging ? 'shadow-xl ring-2 ring-blue-500' : ''}`}
        >
          <h4 className="font-semibold text-base mb-2">{story.title}</h4>
          <div className="flex justify-between items-center text-sm text-gray-600">
            <span>Point: {story.points}</span>
            <span>{story.assignee}</span>
          </div>
        </div>
      )}
    </Draggable>
  );
};

export default Card;
