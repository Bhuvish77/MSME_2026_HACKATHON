import type { QueryKey, UseMutationOptions, UseMutationResult, UseQueryOptions, UseQueryResult } from '@tanstack/react-query';
import type { BusinessProfile, BusinessProfileInput, BusinessProfileOrNull, ChatMessage, ChatMessageInput, ComplianceTask, ComplianceTaskInput, ComplianceTaskUpdate, DashboardSummary, Expense, ExpenseInput, ExplainTermInput, ExplainTermResult, FinanceSummary, HealthScore, HealthStatus, Income, IncomeInput, MonthlySalesTotal, Notification, Product, ProductInput, ProductUpdate, SalesForecast, SalesRecord, SalesRecordInput, SchemeTrackerEntry, SchemeTrackerInput, SchemeTrackerUpdate, SchemeWithMatch } from './api.schemas';
import { customFetch } from '../custom-fetch';
import type { ErrorType, BodyType } from '../custom-fetch';
type AwaitedInput<T> = PromiseLike<T> | T;
type Awaited<O> = O extends AwaitedInput<infer T> ? T : never;
type SecondParameter<T extends (...args: never) => unknown> = Parameters<T>[1];
export declare const getHealthCheckUrl: () => string;
/**
 * Returns server health status
 * @summary Health check
 */
export declare const healthCheck: (options?: RequestInit) => Promise<HealthStatus>;
export declare const getHealthCheckQueryKey: () => readonly ["/api/healthz"];
export declare const getHealthCheckQueryOptions: <TData = Awaited<ReturnType<typeof healthCheck>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof healthCheck>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof healthCheck>>, TError, TData> & {
    queryKey: QueryKey;
};
export type HealthCheckQueryResult = NonNullable<Awaited<ReturnType<typeof healthCheck>>>;
export type HealthCheckQueryError = ErrorType<unknown>;
/**
 * @summary Health check
 */
export declare function useHealthCheck<TData = Awaited<ReturnType<typeof healthCheck>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof healthCheck>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getGetProfileUrl: () => string;
/**
 * @summary Get the current user's business profile
 */
export declare const getProfile: (options?: RequestInit) => Promise<BusinessProfileOrNull | null>;
export declare const getGetProfileQueryKey: () => readonly ["/api/profile"];
export declare const getGetProfileQueryOptions: <TData = Awaited<ReturnType<typeof getProfile>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getProfile>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getProfile>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetProfileQueryResult = NonNullable<Awaited<ReturnType<typeof getProfile>>>;
export type GetProfileQueryError = ErrorType<unknown>;
/**
 * @summary Get the current user's business profile
 */
export declare function useGetProfile<TData = Awaited<ReturnType<typeof getProfile>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getProfile>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getUpsertProfileUrl: () => string;
/**
 * @summary Create or update the current user's business profile
 */
export declare const upsertProfile: (businessProfileInput: BusinessProfileInput, options?: RequestInit) => Promise<BusinessProfile>;
export declare const getUpsertProfileMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof upsertProfile>>, TError, {
        data: BodyType<BusinessProfileInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof upsertProfile>>, TError, {
    data: BodyType<BusinessProfileInput>;
}, TContext>;
export type UpsertProfileMutationResult = NonNullable<Awaited<ReturnType<typeof upsertProfile>>>;
export type UpsertProfileMutationBody = BodyType<BusinessProfileInput>;
export type UpsertProfileMutationError = ErrorType<unknown>;
/**
* @summary Create or update the current user's business profile
*/
export declare const useUpsertProfile: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof upsertProfile>>, TError, {
        data: BodyType<BusinessProfileInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof upsertProfile>>, TError, {
    data: BodyType<BusinessProfileInput>;
}, TContext>;
export declare const getListProductsUrl: () => string;
/**
 * @summary List inventory products
 */
export declare const listProducts: (options?: RequestInit) => Promise<Product[]>;
export declare const getListProductsQueryKey: () => readonly ["/api/products"];
export declare const getListProductsQueryOptions: <TData = Awaited<ReturnType<typeof listProducts>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listProducts>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof listProducts>>, TError, TData> & {
    queryKey: QueryKey;
};
export type ListProductsQueryResult = NonNullable<Awaited<ReturnType<typeof listProducts>>>;
export type ListProductsQueryError = ErrorType<unknown>;
/**
 * @summary List inventory products
 */
export declare function useListProducts<TData = Awaited<ReturnType<typeof listProducts>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listProducts>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getCreateProductUrl: () => string;
/**
 * @summary Create a product
 */
export declare const createProduct: (productInput: ProductInput, options?: RequestInit) => Promise<Product>;
export declare const getCreateProductMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createProduct>>, TError, {
        data: BodyType<ProductInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof createProduct>>, TError, {
    data: BodyType<ProductInput>;
}, TContext>;
export type CreateProductMutationResult = NonNullable<Awaited<ReturnType<typeof createProduct>>>;
export type CreateProductMutationBody = BodyType<ProductInput>;
export type CreateProductMutationError = ErrorType<unknown>;
/**
* @summary Create a product
*/
export declare const useCreateProduct: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createProduct>>, TError, {
        data: BodyType<ProductInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof createProduct>>, TError, {
    data: BodyType<ProductInput>;
}, TContext>;
export declare const getUpdateProductUrl: (id: number) => string;
/**
 * @summary Update a product
 */
export declare const updateProduct: (id: number, productUpdate: ProductUpdate, options?: RequestInit) => Promise<Product>;
export declare const getUpdateProductMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof updateProduct>>, TError, {
        id: number;
        data: BodyType<ProductUpdate>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof updateProduct>>, TError, {
    id: number;
    data: BodyType<ProductUpdate>;
}, TContext>;
export type UpdateProductMutationResult = NonNullable<Awaited<ReturnType<typeof updateProduct>>>;
export type UpdateProductMutationBody = BodyType<ProductUpdate>;
export type UpdateProductMutationError = ErrorType<unknown>;
/**
* @summary Update a product
*/
export declare const useUpdateProduct: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof updateProduct>>, TError, {
        id: number;
        data: BodyType<ProductUpdate>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof updateProduct>>, TError, {
    id: number;
    data: BodyType<ProductUpdate>;
}, TContext>;
export declare const getDeleteProductUrl: (id: number) => string;
/**
 * @summary Delete a product
 */
export declare const deleteProduct: (id: number, options?: RequestInit) => Promise<void>;
export declare const getDeleteProductMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof deleteProduct>>, TError, {
        id: number;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof deleteProduct>>, TError, {
    id: number;
}, TContext>;
export type DeleteProductMutationResult = NonNullable<Awaited<ReturnType<typeof deleteProduct>>>;
export type DeleteProductMutationError = ErrorType<unknown>;
/**
* @summary Delete a product
*/
export declare const useDeleteProduct: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof deleteProduct>>, TError, {
        id: number;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof deleteProduct>>, TError, {
    id: number;
}, TContext>;
export declare const getListSalesUrl: () => string;
/**
 * @summary List sales records
 */
export declare const listSales: (options?: RequestInit) => Promise<SalesRecord[]>;
export declare const getListSalesQueryKey: () => readonly ["/api/sales"];
export declare const getListSalesQueryOptions: <TData = Awaited<ReturnType<typeof listSales>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listSales>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof listSales>>, TError, TData> & {
    queryKey: QueryKey;
};
export type ListSalesQueryResult = NonNullable<Awaited<ReturnType<typeof listSales>>>;
export type ListSalesQueryError = ErrorType<unknown>;
/**
 * @summary List sales records
 */
export declare function useListSales<TData = Awaited<ReturnType<typeof listSales>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listSales>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getCreateSaleUrl: () => string;
/**
 * @summary Log a sales record
 */
export declare const createSale: (salesRecordInput: SalesRecordInput, options?: RequestInit) => Promise<SalesRecord>;
export declare const getCreateSaleMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createSale>>, TError, {
        data: BodyType<SalesRecordInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof createSale>>, TError, {
    data: BodyType<SalesRecordInput>;
}, TContext>;
export type CreateSaleMutationResult = NonNullable<Awaited<ReturnType<typeof createSale>>>;
export type CreateSaleMutationBody = BodyType<SalesRecordInput>;
export type CreateSaleMutationError = ErrorType<unknown>;
/**
* @summary Log a sales record
*/
export declare const useCreateSale: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createSale>>, TError, {
        data: BodyType<SalesRecordInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof createSale>>, TError, {
    data: BodyType<SalesRecordInput>;
}, TContext>;
export declare const getDeleteSaleUrl: (id: number) => string;
/**
 * @summary Delete a sales record
 */
export declare const deleteSale: (id: number, options?: RequestInit) => Promise<void>;
export declare const getDeleteSaleMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof deleteSale>>, TError, {
        id: number;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof deleteSale>>, TError, {
    id: number;
}, TContext>;
export type DeleteSaleMutationResult = NonNullable<Awaited<ReturnType<typeof deleteSale>>>;
export type DeleteSaleMutationError = ErrorType<unknown>;
/**
* @summary Delete a sales record
*/
export declare const useDeleteSale: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof deleteSale>>, TError, {
        id: number;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof deleteSale>>, TError, {
    id: number;
}, TContext>;
export declare const getGetSalesSummaryUrl: () => string;
/**
 * @summary Get monthly sales aggregates for the last 6 months
 */
export declare const getSalesSummary: (options?: RequestInit) => Promise<MonthlySalesTotal[]>;
export declare const getGetSalesSummaryQueryKey: () => readonly ["/api/sales/summary"];
export declare const getGetSalesSummaryQueryOptions: <TData = Awaited<ReturnType<typeof getSalesSummary>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getSalesSummary>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getSalesSummary>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetSalesSummaryQueryResult = NonNullable<Awaited<ReturnType<typeof getSalesSummary>>>;
export type GetSalesSummaryQueryError = ErrorType<unknown>;
/**
 * @summary Get monthly sales aggregates for the last 6 months
 */
export declare function useGetSalesSummary<TData = Awaited<ReturnType<typeof getSalesSummary>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getSalesSummary>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getListExpensesUrl: () => string;
/**
 * @summary List expenses
 */
export declare const listExpenses: (options?: RequestInit) => Promise<Expense[]>;
export declare const getListExpensesQueryKey: () => readonly ["/api/expenses"];
export declare const getListExpensesQueryOptions: <TData = Awaited<ReturnType<typeof listExpenses>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listExpenses>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof listExpenses>>, TError, TData> & {
    queryKey: QueryKey;
};
export type ListExpensesQueryResult = NonNullable<Awaited<ReturnType<typeof listExpenses>>>;
export type ListExpensesQueryError = ErrorType<unknown>;
/**
 * @summary List expenses
 */
export declare function useListExpenses<TData = Awaited<ReturnType<typeof listExpenses>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listExpenses>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getCreateExpenseUrl: () => string;
/**
 * @summary Log an expense
 */
export declare const createExpense: (expenseInput: ExpenseInput, options?: RequestInit) => Promise<Expense>;
export declare const getCreateExpenseMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createExpense>>, TError, {
        data: BodyType<ExpenseInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof createExpense>>, TError, {
    data: BodyType<ExpenseInput>;
}, TContext>;
export type CreateExpenseMutationResult = NonNullable<Awaited<ReturnType<typeof createExpense>>>;
export type CreateExpenseMutationBody = BodyType<ExpenseInput>;
export type CreateExpenseMutationError = ErrorType<unknown>;
/**
* @summary Log an expense
*/
export declare const useCreateExpense: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createExpense>>, TError, {
        data: BodyType<ExpenseInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof createExpense>>, TError, {
    data: BodyType<ExpenseInput>;
}, TContext>;
export declare const getDeleteExpenseUrl: (id: number) => string;
/**
 * @summary Delete an expense
 */
export declare const deleteExpense: (id: number, options?: RequestInit) => Promise<void>;
export declare const getDeleteExpenseMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof deleteExpense>>, TError, {
        id: number;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof deleteExpense>>, TError, {
    id: number;
}, TContext>;
export type DeleteExpenseMutationResult = NonNullable<Awaited<ReturnType<typeof deleteExpense>>>;
export type DeleteExpenseMutationError = ErrorType<unknown>;
/**
* @summary Delete an expense
*/
export declare const useDeleteExpense: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof deleteExpense>>, TError, {
        id: number;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof deleteExpense>>, TError, {
    id: number;
}, TContext>;
export declare const getListIncomeUrl: () => string;
/**
 * @summary List income records
 */
export declare const listIncome: (options?: RequestInit) => Promise<Income[]>;
export declare const getListIncomeQueryKey: () => readonly ["/api/income"];
export declare const getListIncomeQueryOptions: <TData = Awaited<ReturnType<typeof listIncome>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listIncome>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof listIncome>>, TError, TData> & {
    queryKey: QueryKey;
};
export type ListIncomeQueryResult = NonNullable<Awaited<ReturnType<typeof listIncome>>>;
export type ListIncomeQueryError = ErrorType<unknown>;
/**
 * @summary List income records
 */
export declare function useListIncome<TData = Awaited<ReturnType<typeof listIncome>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listIncome>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getCreateIncomeUrl: () => string;
/**
 * @summary Log income
 */
export declare const createIncome: (incomeInput: IncomeInput, options?: RequestInit) => Promise<Income>;
export declare const getCreateIncomeMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createIncome>>, TError, {
        data: BodyType<IncomeInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof createIncome>>, TError, {
    data: BodyType<IncomeInput>;
}, TContext>;
export type CreateIncomeMutationResult = NonNullable<Awaited<ReturnType<typeof createIncome>>>;
export type CreateIncomeMutationBody = BodyType<IncomeInput>;
export type CreateIncomeMutationError = ErrorType<unknown>;
/**
* @summary Log income
*/
export declare const useCreateIncome: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createIncome>>, TError, {
        data: BodyType<IncomeInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof createIncome>>, TError, {
    data: BodyType<IncomeInput>;
}, TContext>;
export declare const getDeleteIncomeUrl: (id: number) => string;
/**
 * @summary Delete an income record
 */
export declare const deleteIncome: (id: number, options?: RequestInit) => Promise<void>;
export declare const getDeleteIncomeMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof deleteIncome>>, TError, {
        id: number;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof deleteIncome>>, TError, {
    id: number;
}, TContext>;
export type DeleteIncomeMutationResult = NonNullable<Awaited<ReturnType<typeof deleteIncome>>>;
export type DeleteIncomeMutationError = ErrorType<unknown>;
/**
* @summary Delete an income record
*/
export declare const useDeleteIncome: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof deleteIncome>>, TError, {
        id: number;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof deleteIncome>>, TError, {
    id: number;
}, TContext>;
export declare const getGetFinanceSummaryUrl: () => string;
/**
 * @summary Get P&L, cash flow, and category breakdown
 */
export declare const getFinanceSummary: (options?: RequestInit) => Promise<FinanceSummary>;
export declare const getGetFinanceSummaryQueryKey: () => readonly ["/api/finance/summary"];
export declare const getGetFinanceSummaryQueryOptions: <TData = Awaited<ReturnType<typeof getFinanceSummary>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getFinanceSummary>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getFinanceSummary>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetFinanceSummaryQueryResult = NonNullable<Awaited<ReturnType<typeof getFinanceSummary>>>;
export type GetFinanceSummaryQueryError = ErrorType<unknown>;
/**
 * @summary Get P&L, cash flow, and category breakdown
 */
export declare function useGetFinanceSummary<TData = Awaited<ReturnType<typeof getFinanceSummary>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getFinanceSummary>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getListSchemesUrl: () => string;
/**
 * @summary List government schemes matched to the business profile
 */
export declare const listSchemes: (options?: RequestInit) => Promise<SchemeWithMatch[]>;
export declare const getListSchemesQueryKey: () => readonly ["/api/schemes"];
export declare const getListSchemesQueryOptions: <TData = Awaited<ReturnType<typeof listSchemes>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listSchemes>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof listSchemes>>, TError, TData> & {
    queryKey: QueryKey;
};
export type ListSchemesQueryResult = NonNullable<Awaited<ReturnType<typeof listSchemes>>>;
export type ListSchemesQueryError = ErrorType<unknown>;
/**
 * @summary List government schemes matched to the business profile
 */
export declare function useListSchemes<TData = Awaited<ReturnType<typeof listSchemes>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listSchemes>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getListSchemeTrackerUrl: () => string;
/**
 * @summary List tracked schemes
 */
export declare const listSchemeTracker: (options?: RequestInit) => Promise<SchemeTrackerEntry[]>;
export declare const getListSchemeTrackerQueryKey: () => readonly ["/api/scheme-tracker"];
export declare const getListSchemeTrackerQueryOptions: <TData = Awaited<ReturnType<typeof listSchemeTracker>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listSchemeTracker>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof listSchemeTracker>>, TError, TData> & {
    queryKey: QueryKey;
};
export type ListSchemeTrackerQueryResult = NonNullable<Awaited<ReturnType<typeof listSchemeTracker>>>;
export type ListSchemeTrackerQueryError = ErrorType<unknown>;
/**
 * @summary List tracked schemes
 */
export declare function useListSchemeTracker<TData = Awaited<ReturnType<typeof listSchemeTracker>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listSchemeTracker>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getTrackSchemeUrl: () => string;
/**
 * @summary Add a scheme to the tracker
 */
export declare const trackScheme: (schemeTrackerInput: SchemeTrackerInput, options?: RequestInit) => Promise<SchemeTrackerEntry>;
export declare const getTrackSchemeMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof trackScheme>>, TError, {
        data: BodyType<SchemeTrackerInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof trackScheme>>, TError, {
    data: BodyType<SchemeTrackerInput>;
}, TContext>;
export type TrackSchemeMutationResult = NonNullable<Awaited<ReturnType<typeof trackScheme>>>;
export type TrackSchemeMutationBody = BodyType<SchemeTrackerInput>;
export type TrackSchemeMutationError = ErrorType<unknown>;
/**
* @summary Add a scheme to the tracker
*/
export declare const useTrackScheme: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof trackScheme>>, TError, {
        data: BodyType<SchemeTrackerInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof trackScheme>>, TError, {
    data: BodyType<SchemeTrackerInput>;
}, TContext>;
export declare const getUpdateSchemeTrackerUrl: (id: number) => string;
/**
 * @summary Update tracked scheme status
 */
export declare const updateSchemeTracker: (id: number, schemeTrackerUpdate: SchemeTrackerUpdate, options?: RequestInit) => Promise<SchemeTrackerEntry>;
export declare const getUpdateSchemeTrackerMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof updateSchemeTracker>>, TError, {
        id: number;
        data: BodyType<SchemeTrackerUpdate>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof updateSchemeTracker>>, TError, {
    id: number;
    data: BodyType<SchemeTrackerUpdate>;
}, TContext>;
export type UpdateSchemeTrackerMutationResult = NonNullable<Awaited<ReturnType<typeof updateSchemeTracker>>>;
export type UpdateSchemeTrackerMutationBody = BodyType<SchemeTrackerUpdate>;
export type UpdateSchemeTrackerMutationError = ErrorType<unknown>;
/**
* @summary Update tracked scheme status
*/
export declare const useUpdateSchemeTracker: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof updateSchemeTracker>>, TError, {
        id: number;
        data: BodyType<SchemeTrackerUpdate>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof updateSchemeTracker>>, TError, {
    id: number;
    data: BodyType<SchemeTrackerUpdate>;
}, TContext>;
export declare const getDeleteSchemeTrackerUrl: (id: number) => string;
/**
 * @summary Remove a scheme from the tracker
 */
export declare const deleteSchemeTracker: (id: number, options?: RequestInit) => Promise<void>;
export declare const getDeleteSchemeTrackerMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof deleteSchemeTracker>>, TError, {
        id: number;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof deleteSchemeTracker>>, TError, {
    id: number;
}, TContext>;
export type DeleteSchemeTrackerMutationResult = NonNullable<Awaited<ReturnType<typeof deleteSchemeTracker>>>;
export type DeleteSchemeTrackerMutationError = ErrorType<unknown>;
/**
* @summary Remove a scheme from the tracker
*/
export declare const useDeleteSchemeTracker: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof deleteSchemeTracker>>, TError, {
        id: number;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof deleteSchemeTracker>>, TError, {
    id: number;
}, TContext>;
export declare const getListComplianceTasksUrl: () => string;
/**
 * @summary List compliance tasks
 */
export declare const listComplianceTasks: (options?: RequestInit) => Promise<ComplianceTask[]>;
export declare const getListComplianceTasksQueryKey: () => readonly ["/api/compliance-tasks"];
export declare const getListComplianceTasksQueryOptions: <TData = Awaited<ReturnType<typeof listComplianceTasks>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listComplianceTasks>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof listComplianceTasks>>, TError, TData> & {
    queryKey: QueryKey;
};
export type ListComplianceTasksQueryResult = NonNullable<Awaited<ReturnType<typeof listComplianceTasks>>>;
export type ListComplianceTasksQueryError = ErrorType<unknown>;
/**
 * @summary List compliance tasks
 */
export declare function useListComplianceTasks<TData = Awaited<ReturnType<typeof listComplianceTasks>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listComplianceTasks>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getCreateComplianceTaskUrl: () => string;
/**
 * @summary Create a compliance task
 */
export declare const createComplianceTask: (complianceTaskInput: ComplianceTaskInput, options?: RequestInit) => Promise<ComplianceTask>;
export declare const getCreateComplianceTaskMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createComplianceTask>>, TError, {
        data: BodyType<ComplianceTaskInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof createComplianceTask>>, TError, {
    data: BodyType<ComplianceTaskInput>;
}, TContext>;
export type CreateComplianceTaskMutationResult = NonNullable<Awaited<ReturnType<typeof createComplianceTask>>>;
export type CreateComplianceTaskMutationBody = BodyType<ComplianceTaskInput>;
export type CreateComplianceTaskMutationError = ErrorType<unknown>;
/**
* @summary Create a compliance task
*/
export declare const useCreateComplianceTask: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createComplianceTask>>, TError, {
        data: BodyType<ComplianceTaskInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof createComplianceTask>>, TError, {
    data: BodyType<ComplianceTaskInput>;
}, TContext>;
export declare const getUpdateComplianceTaskUrl: (id: number) => string;
/**
 * @summary Update a compliance task
 */
export declare const updateComplianceTask: (id: number, complianceTaskUpdate: ComplianceTaskUpdate, options?: RequestInit) => Promise<ComplianceTask>;
export declare const getUpdateComplianceTaskMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof updateComplianceTask>>, TError, {
        id: number;
        data: BodyType<ComplianceTaskUpdate>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof updateComplianceTask>>, TError, {
    id: number;
    data: BodyType<ComplianceTaskUpdate>;
}, TContext>;
export type UpdateComplianceTaskMutationResult = NonNullable<Awaited<ReturnType<typeof updateComplianceTask>>>;
export type UpdateComplianceTaskMutationBody = BodyType<ComplianceTaskUpdate>;
export type UpdateComplianceTaskMutationError = ErrorType<unknown>;
/**
* @summary Update a compliance task
*/
export declare const useUpdateComplianceTask: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof updateComplianceTask>>, TError, {
        id: number;
        data: BodyType<ComplianceTaskUpdate>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof updateComplianceTask>>, TError, {
    id: number;
    data: BodyType<ComplianceTaskUpdate>;
}, TContext>;
export declare const getDeleteComplianceTaskUrl: (id: number) => string;
/**
 * @summary Delete a compliance task
 */
export declare const deleteComplianceTask: (id: number, options?: RequestInit) => Promise<void>;
export declare const getDeleteComplianceTaskMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof deleteComplianceTask>>, TError, {
        id: number;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof deleteComplianceTask>>, TError, {
    id: number;
}, TContext>;
export type DeleteComplianceTaskMutationResult = NonNullable<Awaited<ReturnType<typeof deleteComplianceTask>>>;
export type DeleteComplianceTaskMutationError = ErrorType<unknown>;
/**
* @summary Delete a compliance task
*/
export declare const useDeleteComplianceTask: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof deleteComplianceTask>>, TError, {
        id: number;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof deleteComplianceTask>>, TError, {
    id: number;
}, TContext>;
export declare const getListNotificationsUrl: () => string;
/**
 * @summary List notifications
 */
export declare const listNotifications: (options?: RequestInit) => Promise<Notification[]>;
export declare const getListNotificationsQueryKey: () => readonly ["/api/notifications"];
export declare const getListNotificationsQueryOptions: <TData = Awaited<ReturnType<typeof listNotifications>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listNotifications>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof listNotifications>>, TError, TData> & {
    queryKey: QueryKey;
};
export type ListNotificationsQueryResult = NonNullable<Awaited<ReturnType<typeof listNotifications>>>;
export type ListNotificationsQueryError = ErrorType<unknown>;
/**
 * @summary List notifications
 */
export declare function useListNotifications<TData = Awaited<ReturnType<typeof listNotifications>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listNotifications>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getMarkNotificationReadUrl: (id: number) => string;
/**
 * @summary Mark a notification as read
 */
export declare const markNotificationRead: (id: number, options?: RequestInit) => Promise<Notification>;
export declare const getMarkNotificationReadMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof markNotificationRead>>, TError, {
        id: number;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof markNotificationRead>>, TError, {
    id: number;
}, TContext>;
export type MarkNotificationReadMutationResult = NonNullable<Awaited<ReturnType<typeof markNotificationRead>>>;
export type MarkNotificationReadMutationError = ErrorType<unknown>;
/**
* @summary Mark a notification as read
*/
export declare const useMarkNotificationRead: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof markNotificationRead>>, TError, {
        id: number;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof markNotificationRead>>, TError, {
    id: number;
}, TContext>;
export declare const getMarkAllNotificationsReadUrl: () => string;
/**
 * @summary Mark all notifications as read
 */
export declare const markAllNotificationsRead: (options?: RequestInit) => Promise<void>;
export declare const getMarkAllNotificationsReadMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof markAllNotificationsRead>>, TError, void, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof markAllNotificationsRead>>, TError, void, TContext>;
export type MarkAllNotificationsReadMutationResult = NonNullable<Awaited<ReturnType<typeof markAllNotificationsRead>>>;
export type MarkAllNotificationsReadMutationError = ErrorType<unknown>;
/**
* @summary Mark all notifications as read
*/
export declare const useMarkAllNotificationsRead: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof markAllNotificationsRead>>, TError, void, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof markAllNotificationsRead>>, TError, void, TContext>;
export declare const getListChatMessagesUrl: () => string;
/**
 * @summary List chat message history
 */
export declare const listChatMessages: (options?: RequestInit) => Promise<ChatMessage[]>;
export declare const getListChatMessagesQueryKey: () => readonly ["/api/chat/messages"];
export declare const getListChatMessagesQueryOptions: <TData = Awaited<ReturnType<typeof listChatMessages>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listChatMessages>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof listChatMessages>>, TError, TData> & {
    queryKey: QueryKey;
};
export type ListChatMessagesQueryResult = NonNullable<Awaited<ReturnType<typeof listChatMessages>>>;
export type ListChatMessagesQueryError = ErrorType<unknown>;
/**
 * @summary List chat message history
 */
export declare function useListChatMessages<TData = Awaited<ReturnType<typeof listChatMessages>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listChatMessages>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getSendChatMessageUrl: () => string;
/**
 * @summary Send a message to Ask Saathi and get an AI response
 */
export declare const sendChatMessage: (chatMessageInput: ChatMessageInput, options?: RequestInit) => Promise<ChatMessage>;
export declare const getSendChatMessageMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof sendChatMessage>>, TError, {
        data: BodyType<ChatMessageInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof sendChatMessage>>, TError, {
    data: BodyType<ChatMessageInput>;
}, TContext>;
export type SendChatMessageMutationResult = NonNullable<Awaited<ReturnType<typeof sendChatMessage>>>;
export type SendChatMessageMutationBody = BodyType<ChatMessageInput>;
export type SendChatMessageMutationError = ErrorType<unknown>;
/**
* @summary Send a message to Ask Saathi and get an AI response
*/
export declare const useSendChatMessage: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof sendChatMessage>>, TError, {
        data: BodyType<ChatMessageInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof sendChatMessage>>, TError, {
    data: BodyType<ChatMessageInput>;
}, TContext>;
export declare const getGetDashboardSummaryUrl: () => string;
/**
 * @summary Get aggregated dashboard data
 */
export declare const getDashboardSummary: (options?: RequestInit) => Promise<DashboardSummary>;
export declare const getGetDashboardSummaryQueryKey: () => readonly ["/api/dashboard-summary"];
export declare const getGetDashboardSummaryQueryOptions: <TData = Awaited<ReturnType<typeof getDashboardSummary>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getDashboardSummary>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getDashboardSummary>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetDashboardSummaryQueryResult = NonNullable<Awaited<ReturnType<typeof getDashboardSummary>>>;
export type GetDashboardSummaryQueryError = ErrorType<unknown>;
/**
 * @summary Get aggregated dashboard data
 */
export declare function useGetDashboardSummary<TData = Awaited<ReturnType<typeof getDashboardSummary>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getDashboardSummary>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getGetSalesForecastUrl: () => string;
/**
 * @summary Get AI-generated 30-day sales forecast with narrative
 */
export declare const getSalesForecast: (options?: RequestInit) => Promise<SalesForecast>;
export declare const getGetSalesForecastQueryKey: () => readonly ["/api/insights/forecast"];
export declare const getGetSalesForecastQueryOptions: <TData = Awaited<ReturnType<typeof getSalesForecast>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getSalesForecast>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getSalesForecast>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetSalesForecastQueryResult = NonNullable<Awaited<ReturnType<typeof getSalesForecast>>>;
export type GetSalesForecastQueryError = ErrorType<unknown>;
/**
 * @summary Get AI-generated 30-day sales forecast with narrative
 */
export declare function useGetSalesForecast<TData = Awaited<ReturnType<typeof getSalesForecast>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getSalesForecast>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getGetHealthScoreUrl: () => string;
/**
 * @summary Get AI-generated business health score with breakdown
 */
export declare const getHealthScore: (options?: RequestInit) => Promise<HealthScore>;
export declare const getGetHealthScoreQueryKey: () => readonly ["/api/insights/health-score"];
export declare const getGetHealthScoreQueryOptions: <TData = Awaited<ReturnType<typeof getHealthScore>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getHealthScore>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getHealthScore>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetHealthScoreQueryResult = NonNullable<Awaited<ReturnType<typeof getHealthScore>>>;
export type GetHealthScoreQueryError = ErrorType<unknown>;
/**
 * @summary Get AI-generated business health score with breakdown
 */
export declare function useGetHealthScore<TData = Awaited<ReturnType<typeof getHealthScore>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getHealthScore>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getExplainComplianceTermUrl: () => string;
/**
 * @summary Get an AI explanation of a compliance/GST term
 */
export declare const explainComplianceTerm: (explainTermInput: ExplainTermInput, options?: RequestInit) => Promise<ExplainTermResult>;
export declare const getExplainComplianceTermMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof explainComplianceTerm>>, TError, {
        data: BodyType<ExplainTermInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof explainComplianceTerm>>, TError, {
    data: BodyType<ExplainTermInput>;
}, TContext>;
export type ExplainComplianceTermMutationResult = NonNullable<Awaited<ReturnType<typeof explainComplianceTerm>>>;
export type ExplainComplianceTermMutationBody = BodyType<ExplainTermInput>;
export type ExplainComplianceTermMutationError = ErrorType<unknown>;
/**
* @summary Get an AI explanation of a compliance/GST term
*/
export declare const useExplainComplianceTerm: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof explainComplianceTerm>>, TError, {
        data: BodyType<ExplainTermInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof explainComplianceTerm>>, TError, {
    data: BodyType<ExplainTermInput>;
}, TContext>;
export declare const getExplainSchemeMatchUrl: (schemeId: number) => string;
/**
 * @summary Get an AI explanation of why a scheme matches (or doesn't) the business
 */
export declare const explainSchemeMatch: (schemeId: number, options?: RequestInit) => Promise<ExplainTermResult>;
export declare const getExplainSchemeMatchQueryKey: (schemeId: number) => readonly [`/api/insights/scheme-match-explain/${number}`];
export declare const getExplainSchemeMatchQueryOptions: <TData = Awaited<ReturnType<typeof explainSchemeMatch>>, TError = ErrorType<unknown>>(schemeId: number, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof explainSchemeMatch>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof explainSchemeMatch>>, TError, TData> & {
    queryKey: QueryKey;
};
export type ExplainSchemeMatchQueryResult = NonNullable<Awaited<ReturnType<typeof explainSchemeMatch>>>;
export type ExplainSchemeMatchQueryError = ErrorType<unknown>;
/**
 * @summary Get an AI explanation of why a scheme matches (or doesn't) the business
 */
export declare function useExplainSchemeMatch<TData = Awaited<ReturnType<typeof explainSchemeMatch>>, TError = ErrorType<unknown>>(schemeId: number, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof explainSchemeMatch>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export {};
//# sourceMappingURL=api.d.ts.map