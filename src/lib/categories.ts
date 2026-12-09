import { useMutation, useQueries, useQuery, useQueryClient } from '@tanstack/react-query';

import * as categoriesApi from '@/lib/api/categories';
import { movementKeys } from '@/lib/movements';
import type {
  CreateCategoryRequest,
  CreateSubcategoryRequest,
  EditCategoryRequest,
  EditSubcategoryRequest,
  MergeCategoryRequest,
  MergeSubcategoryRequest,
} from '@/types';

export const categoryKeys = {
  all: ['categories'] as const,
  detail: (id: string) => ['categories', id] as const,
  subcategories: (categoryId: string) => ['categories', categoryId, 'subcategories'] as const,
};

export function useCategories() {
  return useQuery({ queryKey: categoryKeys.all, queryFn: categoriesApi.listCategories });
}

export function useCategory(id: string) {
  return useQuery({
    queryKey: categoryKeys.detail(id),
    queryFn: () => categoriesApi.getCategory(id),
    enabled: id.length > 0,
  });
}

export function useSubcategories(categoryId: string) {
  return useQuery({
    queryKey: categoryKeys.subcategories(categoryId),
    queryFn: () => categoriesApi.listSubcategories(categoryId),
    enabled: categoryId.length > 0,
  });
}

export function useAllSubcategories(categoryIds: string[]) {
  return useQueries({
    queries: categoryIds.map((categoryId) => ({
      queryKey: categoryKeys.subcategories(categoryId),
      queryFn: () => categoriesApi.listSubcategories(categoryId),
      enabled: categoryId.length > 0,
    })),
  });
}

export function useCreateCategory() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (body: CreateCategoryRequest) => categoriesApi.createCategory(body),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: categoryKeys.all });
    },
  });
}

export function useEditCategory() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, body }: { id: string; body: EditCategoryRequest }) =>
      categoriesApi.editCategory(id, body),
    onSuccess: (_data, { id }) => {
      void queryClient.invalidateQueries({ queryKey: categoryKeys.all });
      void queryClient.invalidateQueries({ queryKey: categoryKeys.detail(id) });
    },
  });
}

export function useDeleteCategory() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => categoriesApi.deleteCategory(id),
    onSuccess: (_data, id) => {
      queryClient.removeQueries({ queryKey: categoryKeys.detail(id) });
      void queryClient.invalidateQueries({ queryKey: categoryKeys.all });
    },
  });
}

export function useCreateSubcategory() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ categoryId, body }: { categoryId: string; body: CreateSubcategoryRequest }) =>
      categoriesApi.createSubcategory(categoryId, body),
    onSuccess: (_data, { categoryId }) => {
      void queryClient.invalidateQueries({ queryKey: categoryKeys.subcategories(categoryId) });
    },
  });
}

export function useEditSubcategory() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      categoryId,
      subcategoryId,
      body,
    }: {
      categoryId: string;
      subcategoryId: string;
      body: EditSubcategoryRequest;
    }) => categoriesApi.editSubcategory(categoryId, subcategoryId, body),
    onSuccess: (_data, { categoryId }) => {
      void queryClient.invalidateQueries({ queryKey: categoryKeys.subcategories(categoryId) });
    },
  });
}

export function useDeleteSubcategory() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ categoryId, subcategoryId }: { categoryId: string; subcategoryId: string }) =>
      categoriesApi.deleteSubcategory(categoryId, subcategoryId),
    onSuccess: (_data, { categoryId }) => {
      void queryClient.invalidateQueries({ queryKey: categoryKeys.subcategories(categoryId) });
    },
  });
}

export function useArchiveCategory() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, archived }: { id: string; archived: boolean }) =>
      archived ? categoriesApi.archiveCategory(id) : categoriesApi.unarchiveCategory(id),
    onSuccess: (_data, { id }) => {
      void queryClient.invalidateQueries({ queryKey: categoryKeys.all });
      void queryClient.invalidateQueries({ queryKey: categoryKeys.detail(id) });
    },
  });
}

export function useMergeCategory() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ sourceId, body }: { sourceId: string; body: MergeCategoryRequest }) =>
      categoriesApi.mergeCategory(sourceId, body),
    onSuccess: (_data, { sourceId }) => {
      queryClient.removeQueries({ queryKey: categoryKeys.detail(sourceId) });
      queryClient.removeQueries({ queryKey: categoryKeys.subcategories(sourceId) });
      void queryClient.invalidateQueries({ queryKey: categoryKeys.all });
      void queryClient.invalidateQueries({ queryKey: movementKeys.all });
    },
  });
}

export function useMergeSubcategory() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      categoryId,
      sourceSubcategoryId,
      body,
    }: {
      categoryId: string;
      sourceSubcategoryId: string;
      body: MergeSubcategoryRequest;
    }) => categoriesApi.mergeSubcategory(categoryId, sourceSubcategoryId, body),
    onSuccess: (_data, { categoryId }) => {
      void queryClient.invalidateQueries({ queryKey: categoryKeys.subcategories(categoryId) });
      void queryClient.invalidateQueries({ queryKey: categoryKeys.detail(categoryId) });
      void queryClient.invalidateQueries({ queryKey: movementKeys.all });
    },
  });
}

export function useArchiveSubcategory() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      categoryId,
      subcategoryId,
      archived,
    }: {
      categoryId: string;
      subcategoryId: string;
      archived: boolean;
    }) =>
      archived
        ? categoriesApi.archiveSubcategory(categoryId, subcategoryId)
        : categoriesApi.unarchiveSubcategory(categoryId, subcategoryId),
    onSuccess: (_data, { categoryId }) => {
      void queryClient.invalidateQueries({ queryKey: categoryKeys.subcategories(categoryId) });
      void queryClient.invalidateQueries({ queryKey: categoryKeys.detail(categoryId) });
    },
  });
}
