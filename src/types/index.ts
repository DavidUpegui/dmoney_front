export class ApiError extends Error {
  readonly status: number;
  readonly error: string;
  readonly timestamp: string;
  readonly details?: Record<string, unknown>;

  constructor(
    status: number,
    error: string,
    message: string,
    timestamp = new Date().toISOString(),
    details?: Record<string, unknown>,
  ) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.error = error;
    this.timestamp = timestamp;
    this.details = details;
  }
}

export type CategoryType = 'INCOME' | 'OUTCOME';

export type MovementType = 'INCOME' | 'OUTCOME' | 'TRANSFER';

export type LoginRequest = {
  email: string;
  password: string;
};

export type LoginResponse = {
  token: string;
};

export type RegisterRequest = {
  email: string;
  password: string;
  name: string;
};

export type RegisterResponse = {
  userId: string;
};

export type Category = {
  id: string;
  name: string;
  description: string;
  type: CategoryType;
  icon: string | null;
  color: string | null;
  archivedAt?: string | null;
};

export type Subcategory = {
  categoryId: string;
  subcategoryId: string;
  subcategoryName: string;
  subcategoryDescription: string;
  icon: string | null;
  color: string | null;
  archivedAt?: string | null;
};

export type CreateCategoryRequest = {
  name: string;
  description?: string;
  type: CategoryType;
  icon?: string | null;
  color?: string | null;
};

export type EditCategoryRequest = {
  name?: string;
  description?: string;
  type?: CategoryType;
  icon?: string | null;
  color?: string | null;
};

export type CreateSubcategoryRequest = {
  name: string;
  description?: string;
  icon?: string | null;
  color?: string | null;
};

export type EditSubcategoryRequest = {
  name?: string;
  description?: string;
  icon?: string | null;
  color?: string | null;
};

export type MergeCategoryRequest = {
  targetCategoryId: string;
  targetSubcategoryId: string;
};

export type MergeSubcategoryRequest = {
  targetSubcategoryId: string;
};

export type MergeCategoryResult = {
  movedMovements: number;
  deletedSubcategories: number;
};

export type MergeSubcategoryResult = {
  movedMovements: number;
};

export type Tag = {
  id: string;
  name: string;
  description: string;
};

export type CreateTagRequest = {
  name: string;
  description?: string;
};

export type EditTagRequest = {
  name?: string;
  description?: string;
};

export type Movement = {
  movementId: string;
  categoryId: string;
  subcategoryId: string;
  amount: number;
  type: MovementType;
  description: string;
  date: string;
  tagIds: string[];
};

export type CreateMovementRequest = {
  categoryId: string;
  subcategoryId: string;
  amount: number;
  type: MovementType;
  description?: string;
  date: string;
  tagIds?: string[];
};

export type EditMovementRequest = Partial<CreateMovementRequest>;

export type MovementFilters = {
  categoryIds?: string[];
  subcategoryIds?: string[];
  tagIds?: string[];
  type?: MovementType;
  dateFrom?: string;
  dateTo?: string;
  search?: string;
};

export interface TokenStore {
  get(): Promise<string | null>;
  set(token: string): Promise<void>;
  clear(): Promise<void>;
}
