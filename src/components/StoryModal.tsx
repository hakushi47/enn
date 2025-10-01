import { Story } from "../data/mockData";

type StoryModalProps = {
  story: Story | null;
  onClose: () => void;
};

const StoryModal = ({ story, onClose }: StoryModalProps) => {
  if (!story) return null;

  return (
    // オーバーレイ
    <div 
      className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center"
      onClick={onClose} // オーバーレイのクリックで閉じる
    >
      {/* モーダル本体 */}
      <div 
        className="bg-white rounded-lg shadow-2xl w-full max-w-2xl p-8 relative transform transition-all duration-300 ease-in-out scale-95 hover:scale-100"
        onClick={(e) => e.stopPropagation()} // モーダル内のクリックがオーバーレイに伝播しないようにする
      >
        <button 
          onClick={onClose} 
          className="absolute top-4 right-4 text-gray-500 hover:text-gray-800 text-2xl"
        >
          &times;
        </button>
        
        <h2 className="text-3xl font-bold mb-4 text-gray-800">{story.title}</h2>
        
        <div className="grid grid-cols-3 gap-4 mb-6 text-lg">
            <div className="bg-gray-100 p-3 rounded-lg">
                <span className="font-semibold">担当者:</span> {story.assignee}
            </div>
            <div className="bg-gray-100 p-3 rounded-lg">
                <span className="font-semibold">ポイント:</span> {story.points}
            </div>
            <div className="bg-gray-100 p-3 rounded-lg">
                <span className="font-semibold">ステータス:</span> {story.status}
            </div>
        </div>

        <div className="mb-6">
            <h3 className="text-xl font-semibold mb-2 border-b pb-2">説明</h3>
            <p className="text-gray-700 whitespace-pre-wrap">{story.description}</p>
        </div>

        <div>
            <h3 className="text-xl font-semibold mb-2 border-b pb-2">コメント（モック）</h3>
            <div className="space-y-4 mt-4">
                <div className="bg-gray-50 p-3 rounded-lg">
                    <p className="font-semibold">山田 太郎</p>
                    <p className="text-sm text-gray-600">この仕様について確認ですが、〇〇の場合はどうなりますか？</p>
                </div>
                <div className="bg-gray-50 p-3 rounded-lg">
                    <p className="font-semibold">鈴木 花子</p>
                    <p className="text-sm text-gray-600">デザインのドラフトを添付しました。確認お願いします。</p>
                </div>
            </div>
        </div>

      </div>
    </div>
  );
};

export default StoryModal;
