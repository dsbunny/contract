// vim: tabstop=8 softtabstop=0 noexpandtab shiftwidth=8 nosmarttab
import { oc } from '@orpc/contract';
import * as z from 'zod';
import { AppStoreCheckoutBodySchema, AppStoreCheckoutResponseSchema, AppStorePriceBodySchema, AppStoreProductIdParamsSchema, AppStoreProductSchema, AppStoreProductsResponseSchema, AppStoreTicketRedemptionBodySchema, AppStoreDownloadSchema, AppStoreUserSchema, } from '@dsbunny/app-store-schema';
function defineAppStoreContract(options) {
    const route = oc.route({
        method: options.method,
        path: options.path,
        operationId: options.operationId,
        summary: options.summary,
        successStatus: options.status,
        inputStructure: 'detailed',
        outputStructure: 'detailed',
        spec: current => ({ ...current, security: [] }),
    }).input(options.input);
    if (options.status === 204) {
        return route.output(z.object({
            status: z.literal(204).meta({ description: 'No content' }),
        }));
    }
    if (!options.response)
        throw new Error(`Missing response schema for ${options.operationId}`);
    return route.output(z.object({
        status: z.literal(options.status),
        body: options.response,
    }));
}
export const appStoreContracts = {
    startGoogleLogin: defineAppStoreContract({
        method: 'GET',
        path: '/api/v1/auth/google',
        operationId: 'startGoogleLogin',
        summary: 'Start Google sign-in.',
        status: 302,
        input: z.object({}),
        response: z.string(),
    }),
    logout: defineAppStoreContract({
        method: 'POST',
        path: '/api/v1/auth/logout',
        operationId: 'logout',
        summary: 'End the current session.',
        status: 204,
        input: z.object({}),
    }),
    me: defineAppStoreContract({
        method: 'GET',
        path: '/api/v1/auth/me',
        operationId: 'getCurrentUser',
        summary: 'Get the current user.',
        status: 200,
        input: z.object({}),
        response: AppStoreUserSchema,
    }),
    listProducts: defineAppStoreContract({
        method: 'GET',
        path: '/api/v1/products',
        operationId: 'listProducts',
        summary: 'List enabled apps.',
        status: 200,
        input: z.object({}),
        response: AppStoreProductsResponseSchema,
    }),
    listAdminProducts: defineAppStoreContract({
        method: 'GET',
        path: '/api/v1/admin/products',
        operationId: 'listAdminProducts',
        summary: 'List all apps for an administrator.',
        status: 200,
        input: z.object({}),
        response: AppStoreProductsResponseSchema,
    }),
    createProduct: defineAppStoreContract({
        method: 'POST',
        path: '/api/v1/admin/products',
        operationId: 'createProduct',
        summary: 'Upload an app archive.',
        status: 201,
        input: z.object({ body: AppStorePriceBodySchema }),
        response: AppStoreProductSchema,
    }),
    updateProduct: defineAppStoreContract({
        method: 'PATCH',
        path: '/api/v1/admin/products/{product_id}',
        operationId: 'updateProduct',
        summary: 'Update an app price.',
        status: 200,
        input: z.object({ params: AppStoreProductIdParamsSchema, body: AppStorePriceBodySchema }),
        response: AppStoreProductSchema,
    }),
    disableProduct: defineAppStoreContract({
        method: 'POST',
        path: '/api/v1/admin/products/{product_id}/disable',
        operationId: 'disableProduct',
        summary: 'Disable an app listing.',
        status: 204,
        input: z.object({ params: AppStoreProductIdParamsSchema }),
    }),
    deleteProduct: defineAppStoreContract({
        method: 'DELETE',
        path: '/api/v1/admin/products/{product_id}',
        operationId: 'deleteProduct',
        summary: 'Delete an app listing.',
        status: 204,
        input: z.object({ params: AppStoreProductIdParamsSchema }),
    }),
    checkout: defineAppStoreContract({
        method: 'POST',
        path: '/api/v1/checkout',
        operationId: 'checkout',
        summary: 'Purchase an app.',
        status: 201,
        input: z.object({ body: AppStoreCheckoutBodySchema }),
        response: AppStoreCheckoutResponseSchema,
    }),
    redeemTicket: defineAppStoreContract({
        method: 'POST',
        path: '/api/v1/tickets/redeem',
        operationId: 'redeemAppStoreTicket',
        summary: 'Redeem a valid app store license ticket for a download.',
        status: 200,
        input: z.object({ body: AppStoreTicketRedemptionBodySchema }),
        response: AppStoreDownloadSchema,
    }),
};
//# sourceMappingURL=app-store.js.map