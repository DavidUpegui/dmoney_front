import type {
  Category,
  CreateCategoryRequest,
  CreateSubcategoryRequest,
  EditCategoryRequest,
  EditSubcategoryRequest,
  MergeCategoryRequest,
  MergeCategoryResult,
  MergeSubcategoryRequest,
  MergeSubcategoryResult,
  Subcategory,
} from '@/types';

import { api } from './client';

export function listCategories(): Promise<Category[]> {
  return api.get<Category[]>('/api/categories');
}

export function getCategory(id: string): Promise<Category> {
  return api.get<Category>(`/api/categories/${id}`);
}

export function createCategory(body: CreateCategoryRequest): Promise<Category> {
  return api.post<Category>('/api/categories', body);
}

export function editCategory(id: string, body: EditCategoryRequest): Promise<Category> {
  return api.patch<Category>(`/api/categories/${id}`, body);
}

export function deleteCategory(id: string): Promise<void> {
  return api.delete<void>(`/api/categories/${id}`);
}

export function archiveCategory(id: string): Promise<Category> {
  return api.post<Category>(`/api/categories/${id}/archive`);
}

export function unarchiveCategory(id: string): Promise<Category> {
  return api.post<Category>(`/api/categories/${id}/unarchive`);
}

export function listSubcategories(categoryId: string): Promise<Subcategory[]> {
  return api.get<Subcategory[]>(`/api/categories/${categoryId}/subcategories`);
}

export function createSubcategory(
  categoryId: string,
  body: CreateSubcategoryRequest,
): Promise<Subcategory> {
  return api.post<Subcategory>(`/api/categories/${categoryId}/subcategories`, body);
}

export function editSubcategory(
  categoryId: string,
  subcategoryId: string,
  body: EditSubcategoryRequest,
): Promise<Subcategory> {
  return api.patch<Subcategory>(
    `/api/categories/${categoryId}/subcategories/${subcategoryId}`,
    body,
  );
}

export function deleteSubcategory(categoryId: string, subcategoryId: string): Promise<void> {
  return api.delete<void>(`/api/categories/${categoryId}/subcategories/${subcategoryId}`);
}

export function archiveSubcategory(
  categoryId: string,
  subcategoryId: string,
): Promise<Subcategory> {
  return api.post<Subcategory>(
    `/api/categories/${categoryId}/subcategories/${subcategoryId}/archive`,
  );
}

export function unarchiveSubcategory(
  categoryId: string,
  subcategoryId: string,
): Promise<Subcategory> {
  return api.post<Subcategory>(
    `/api/categories/${categoryId}/subcategories/${subcategoryId}/unarchive`,
  );
}

export function mergeCategory(
  sourceCategoryId: string,
  body: MergeCategoryRequest,
): Promise<MergeCategoryResult> {
  return api.post<MergeCategoryResult>(`/api/categories/${sourceCategoryId}/merge`, body);
}

export function mergeSubcategory(
  categoryId: string,
  sourceSubcategoryId: string,
  body: MergeSubcategoryRequest,
): Promise<MergeSubcategoryResult> {
  return api.post<MergeSubcategoryResult>(
    `/api/categories/${categoryId}/subcategories/${sourceSubcategoryId}/merge`,
    body,
  );
}
