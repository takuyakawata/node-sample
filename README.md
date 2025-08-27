# NestJS Todo API アプリケーション

このプロジェクトは、NestJSフレームワークを使用して作成したシンプルなTodo管理APIです。TypeORMとPostgreSQLデータベースを使用してデータを管理し、Dockerを活用した開発環境を提供します。

## 📚 学習目標

このプロジェクトを通して以下を学べます：

- NestJSの基本的なアーキテクチャ（モジュール、コントローラー、サービス）
- TypeORMを使用したデータベース操作
- PostgreSQLとの連携
- Dockerを使用した開発環境の構築
- RESTful APIの設計と実装
- バリデーションとエラーハンドリング

## 🛠 技術スタック

- **フレームワーク**: NestJS 10.x
- **言語**: TypeScript
- **データベース**: PostgreSQL 15
- **ORM**: TypeORM 0.3.x
- **コンテナ**: Docker & Docker Compose
- **バリデーション**: class-validator, class-transformer

## 📋 前提条件

開発を始める前に、以下がインストールされていることを確認してください：

- Node.js (v18以上)
- npm または yarn
- Docker & Docker Compose
- Git

## 🚀 セットアップ手順

### ステップ1: プロジェクトのクローンと依存関係のインストール

```bash
# プロジェクトディレクトリに移動
cd nestjs-todo-api

# 依存関係をインストール
npm install
```

### ステップ2: データベースの起動

Dockerを使用してPostgreSQLデータベースを起動します：

```bash
# PostgreSQLコンテナを起動（バックグラウンド実行）
docker-compose up -d

# データベースの状態を確認
docker-compose ps
```

**データベース接続情報:**
- ホスト: localhost
- ポート: 5432
- データベース名: todoapp
- ユーザー名: todouser
- パスワード: todopass

### ステップ3: アプリケーションの起動

```bash
# 開発モードでアプリケーションを起動
npm run start:dev
```

アプリケーションは `http://localhost:3000` で起動します。

初回起動時、TypeORMが自動的にPostgreSQLにテーブルを作成します：

```sql
CREATE TABLE "todos" (
  "id" SERIAL NOT NULL,
  "title" character varying(255) NOT NULL,
  "description" text,
  "completed" boolean NOT NULL DEFAULT false,
  "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
  "updatedAt" TIMESTAMP NOT NULL DEFAULT now(),
  CONSTRAINT "PK_ca8cafd59ca6faaf67995344225" PRIMARY KEY ("id")
)
```

## 📖 プロジェクト構造

```
src/
├── todos/                      # Todoモジュール
│   ├── dto/                    # データ転送オブジェクト
│   │   ├── create-todo.dto.ts  # Todo作成用DTO
│   │   └── update-todo.dto.ts  # Todo更新用DTO
│   ├── entities/               # エンティティ（データベーステーブル定義）
│   │   └── todo.entity.ts      # Todoエンティティ
│   ├── todos.controller.ts     # HTTPリクエストを処理するコントローラー
│   ├── todos.service.ts        # ビジネスロジックを含むサービス
│   └── todos.module.ts         # Todoモジュールの定義
├── database/                   # データベース設定
│   └── database.config.ts      # TypeORM設定
├── app.module.ts              # アプリケーションのルートモジュール
└── main.ts                    # アプリケーションのエントリーポイント
```

### 🏗 アーキテクチャの説明

#### 1. **Controller（コントローラー）**
- HTTPリクエストを処理し、適切なサービスメソッドを呼び出す
- ルーティング、リクエスト/レスポンスの変換を担当
- `@Get()`, `@Post()`, `@Patch()`, `@Delete()`デコレータでHTTPメソッドを定義

#### 2. **Service（サービス）**
- ビジネスロジックを実装
- データベースとの実際のやり取りを行う
- `@Injectable()`デコレータで依存性注入を可能にする

#### 3. **Entity（エンティティ）**
- データベーステーブルの構造を定義
- TypeORMデコレータ（`@Entity`, `@Column`など）を使用

#### 4. **DTO（Data Transfer Object）**
- クライアントとサーバー間でやり取りするデータの形式を定義
- バリデーションルールを含む

#### 5. **Module（モジュール）**
- 関連するコントローラー、サービス、エンティティをグループ化
- 依存性注入の管理

## 🔌 API エンドポイント

### 基本URL: `http://localhost:3000`

| メソッド | エンドポイント | 説明 | リクエストボディ |
|---------|---------------|------|-----------------|
| GET | `/todos` | 全てのTodoを取得 | なし |
| GET | `/todos/:id` | 特定のTodoを取得 | なし |
| POST | `/todos` | 新しいTodoを作成 | `{ "title": "string", "description": "string" }` |
| PATCH | `/todos/:id` | Todoを更新 | `{ "title"?: "string", "description"?: "string", "completed"?: boolean }` |
| DELETE | `/todos/:id` | Todoを削除 | なし |

## 🧪 API テスト例

### 1. 全てのTodoを取得

```bash
curl -X GET http://localhost:3000/todos
```

**レスポンス例:**
```json
[
  {
    "id": 1,
    "title": "買い物をする",
    "description": "牛乳とパンを買う",
    "completed": false,
    "createdAt": "2025-08-27T12:00:00.000Z",
    "updatedAt": "2025-08-27T12:00:00.000Z"
  }
]
```

### 2. 新しいTodoを作成

```bash
curl -X POST http://localhost:3000/todos \
  -H "Content-Type: application/json" \
  -d '{"title": "プロジェクト完了", "description": "NestJSアプリケーションを完成させる"}'
```

### 3. Todoを更新

```bash
curl -X PATCH http://localhost:3000/todos/1 \
  -H "Content-Type: application/json" \
  -d '{"completed": true}'
```

### 4. Todoを削除

```bash
curl -X DELETE http://localhost:3000/todos/1
```

## 🔍 重要な概念とコード解説

### バリデーション

DTOクラスでclass-validatorを使用してリクエストデータを検証：

```typescript
export class CreateTodoDto {
  @IsNotEmpty({ message: 'タイトルは必須です' })
  @IsString({ message: 'タイトルは文字列である必要があります' })
  title: string;

  @IsString({ message: '説明は文字列である必要があります' })
  description?: string;
}
```

### TypeORMエンティティ

データベーステーブルの定義：

```typescript
@Entity('todos')
export class Todo {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 255 })
  title: string;

  @Column({ type: 'text', nullable: true })
  description: string;

  @Column({ type: 'boolean', default: false })
  completed: boolean;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
```

### リポジトリパターン

ServiceでTypeORMリポジトリを使用してデータベース操作：

```typescript
@Injectable()
export class TodosService {
  constructor(
    @InjectRepository(Todo)
    private readonly todoRepository: Repository<Todo>,
  ) {}

  async findAll(): Promise<Todo[]> {
    return await this.todoRepository.find({
      order: { createdAt: 'DESC' },
    });
  }
}
```

## 🐳 Docker設定

### docker-compose.yml

```yaml
version: '3.8'

services:
  postgres:
    image: postgres:15-alpine
    container_name: nestjs-todo-postgres
    restart: always
    environment:
      POSTGRES_DB: todoapp
      POSTGRES_USER: todouser
      POSTGRES_PASSWORD: todopass
    ports:
      - "5432:5432"
    volumes:
      - postgres_data:/var/lib/postgresql/data

volumes:
  postgres_data:
```

## 🎯 学習のポイント

### 初心者向けのステップ

1. **基本概念の理解**
   - モジュール、コントローラー、サービスの役割
   - 依存性注入（Dependency Injection）の仕組み

2. **データベース操作**
   - TypeORMの基本的な使い方
   - エンティティとリポジトリパターン

3. **API設計**
   - RESTfulな設計原則
   - HTTPステータスコードの適切な使用

4. **バリデーションとエラーハンドリング**
   - DTOを使った入力検証
   - 例外処理の実装

### 発展学習

- 認証・認可の実装（JWT）
- テストの作成（Unit Test, E2E Test）
- ドキュメント生成（Swagger）
- ロギングとモニタリング
- マイグレーションの管理

## 🛠 開発コマンド

```bash
# 開発モードで起動
npm run start:dev

# 本番用ビルド
npm run build

# 本番モードで起動
npm run start:prod

# テスト実行
npm run test

# データベースコンテナの管理
docker-compose up -d      # 起動
docker-compose down       # 停止
docker-compose ps         # 状態確認
docker-compose logs       # ログ確認
```

## 🚨 トラブルシューティング

### データベース接続エラー

1. **PostgreSQLコンテナが起動しているか確認**
   ```bash
   docker-compose ps
   ```

2. **データベースログを確認**
   ```bash
   docker-compose logs postgres
   ```

3. **環境変数の設定を確認**
   `.env`ファイルの内容を確認

### TypeORMエラー

1. **synchronize設定**
   開発環境では`synchronize: true`で自動テーブル作成
   本番環境では`false`に設定してマイグレーションを使用

2. **エンティティの登録**
   `database.config.ts`の`entities`配列に追加されているか確認

## 📚 参考資料

- [NestJS公式ドキュメント](https://docs.nestjs.com/)
- [TypeORM公式ドキュメント](https://typeorm.io/)
- [PostgreSQL公式ドキュメント](https://www.postgresql.org/docs/)
- [Docker公式ドキュメント](https://docs.docker.com/)

## 📄 ライセンス

このプロジェクトはMITライセンスの下で公開されています。

---

**Happy Learning! 🎉**

このプロジェクトを通じてNestJSの基本を楽しく学習してください。質問や改善点があれば、お気軽にお知らせください。