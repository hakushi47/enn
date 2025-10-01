import { useState } from 'react';
import { DragDropContext, DropResult } from 'react-beautiful-dnd';
import { initialBoardData, BoardData } from '../data/mockData';
import Column from './Column';
import StoryModal from './StoryModal';
import { Story } from '../data/mockData';

const KanbanBoard = () => {
  const [boardData, setBoardData] = useState<BoardData>(initialBoardData);
  const [selectedStory, setSelectedStory] = useState<Story | null>(null);

  /**
   * react-beautiful-dndのドラッグ終了時に呼び出されるコールバック関数
   * @param {DropResult} result - ドラッグ＆ドロップ操作の結果
   */
  const onDragEnd = (result: DropResult) => {
    const { destination, source, draggableId } = result;

    // ドロップ先がない場合（ボード外でのドロップ）は何もしない
    if (!destination) {
      return;
    }

    // 同じ位置にドロップされた場合は何もしない
    if (
      destination.droppableId === source.droppableId &&
      destination.index === source.index
    ) {
      return;
    }

    const startColumn = boardData.columns[source.droppableId];
    const finishColumn = boardData.columns[destination.droppableId];

    // --- 同じカラム内での移動 ---
    if (startColumn === finishColumn) {
      const newTaskIds = Array.from(startColumn.storyIds);
      // 移動元のstoryIdを配列から削除
      newTaskIds.splice(source.index, 1);
      // 移動先の位置にstoryIdを挿入
      newTaskIds.splice(destination.index, 0, draggableId);

      const newColumn = {
        ...startColumn,
        storyIds: newTaskIds,
      };

      const newBoardData: BoardData = {
        ...boardData,
        columns: {
          ...boardData.columns,
          [newColumn.id]: newColumn,
        },
      };

      setBoardData(newBoardData);
      return;
    }

    // --- 異なるカラムへの移動 ---
    const startStoryIds = Array.from(startColumn.storyIds);
    // 移動元のカラムからstoryIdを削除
    startStoryIds.splice(source.index, 1);
    const newStartColumn = {
      ...startColumn,
      storyIds: startStoryIds,
    };

    const finishStoryIds = Array.from(finishColumn.storyIds);
    // 移動先のカラムの指定位置にstoryIdを挿入
    finishStoryIds.splice(destination.index, 0, draggableId);
    const newFinishColumn = {
      ...finishColumn,
      storyIds: finishStoryIds,
    };

    const newBoardData: BoardData = {
      ...boardData,
      columns: {
        ...boardData.columns,
        [newStartColumn.id]: newStartColumn,
        [newFinishColumn.id]: newFinishColumn,
      },
    };
    setBoardData(newBoardData);
  };

  const openModal = (storyId: string) => {
    setSelectedStory(boardData.stories[storyId]);
  };

  const closeModal = () => {
    setSelectedStory(null);
  };

  return (
    <>
      {/* 
        DragDropContext: D&D機能を有効にしたい範囲を囲む
        onDragEnd: ドラッグ操作終了時に発火する必須のコールバック
      */}
      <DragDropContext onDragEnd={onDragEnd}>
        <div className="flex overflow-x-auto space-x-4 p-4">
          {boardData.columnOrder.map(columnId => {
            const column = boardData.columns[columnId];
            const stories = column.storyIds.map(storyId => boardData.stories[storyId]);
            return <Column key={column.id} column={column} stories={stories} onCardClick={openModal} />;
          })}
        </div>
      </DragDropContext>
      <StoryModal story={selectedStory} onClose={closeModal} />
    </>
  );
};

export default KanbanBoard;
''