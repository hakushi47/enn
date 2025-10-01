export interface Story {
  id: string;
  title: string;
  points: number;
  assignee: string;
  status: 'Icebox' | 'Backlog' | 'Current' | 'Done';
  description: string;
}

export interface Column {
  id: string;
  title: string;
  storyIds: string[];
}

export interface BoardData {
  stories: { [key: string]: Story };
  columns: { [key: string]: Column };
  columnOrder: string[];
}

export const initialBoardData: BoardData = {
  stories: {
    'story-1': { id: 'story-1', title: 'ユーザー認証機能の実装', points: 8, assignee: '佐藤', status: 'Current', description: 'メールアドレスとパスワードによる基本的な認証機能を実装する。' },
    'story-2': { id: 'story-2', title: 'KanbanボードのUI作成', points: 5, assignee: '鈴木', status: 'Current', description: 'react-beautiful-dndを使用したドラッグ＆ドロップ可能なUIを構築する。' },
    'story-3': { id: 'story-3', title: 'ストーリー詳細モーダルの表示', points: 3, assignee: '佐藤', status: 'Backlog', description: 'カードクリック時に詳細情報を表示するモーダルを作成する。' },
    'story-4': { id: 'story-4', title: 'データベーススキーマ設計', points: 5, assignee: '高橋', status: 'Backlog', description: 'ユーザー、ストーリー、コメントなどのテーブル設計を行う。' },
    'story-5': { id: 'story-5', title: 'CI/CDパイプラインの構築', points: 8, assignee: '田中', status: 'Icebox', description: 'GitHub Actionsを利用して、テストとデプロイの自動化環境を構築する。' },
    'story-6': { id: 'story-6', title: 'トップページのランディングページ作成', points: 3, assignee: '伊藤', status: 'Done', description: 'サービスの概要を説明する静的なLPを作成済み。' },
    'story-7': { id: 'story-7', title: 'E2Eテストの導入', points: 5, assignee: '田中', status: 'Icebox', description: 'CypressもしくはPlaywrightを使用したE2Eテスト環境をセットアップする。' },
    'story-8': { id: 'story-8', title: 'APIサーバーのセットアップ', points: 5, assignee: '高橋', status: 'Backlog', description: 'ExpressとTypeScriptで基本的なAPIサーバーの雛形を作成する。' },
  },
  columns: {
    'column-1': {
      id: 'column-1',
      title: 'Icebox',
      storyIds: ['story-5', 'story-7'],
    },
    'column-2': {
      id: 'column-2',
      title: 'Backlog',
      storyIds: ['story-3', 'story-4', 'story-8'],
    },
    'column-3': {
      id: 'column-3',
      title: 'Current',
      storyIds: ['story-1', 'story-2'],
    },
    'column-4': {
      id: 'column-4',
      title: 'Done',
      storyIds: ['story-6'],
    },
  },
  columnOrder: ['column-1', 'column-2', 'column-3', 'column-4'],
};
