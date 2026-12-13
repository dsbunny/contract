// vim: tabstop=8 softtabstop=0 noexpandtab shiftwidth=8 nosmarttab
import { oc } from '@orpc/contract';
import * as z from 'zod';
import { ErrorResponseSchema } from '@dsbunny/error-schema';
import { AppIdParamsSchema, ConsumeLicenseBodySchema, ConsumeLicenseResponseSchema, CreateCmsLeaseBodySchema, CreateCmsLeaseResponseSchema, GetAppManifestQuerySchema, GetAppManifestResponseSchema, GetAppResponseSchema, GetAppSuggestionsQuerySchema, GetAppSuggestionsResponseSchema, GetTransferResponseSchema, InstallBodySchema, InstallResponseSchema, FinalizeUploadBodySchema, FinalizeUploadResponseSchema, MultipartCallbackQuerySchema, MultipartCreateInputSchema, MultipartPartInputSchema, MultipartCompleteInputSchema, MultipartCallbacksResponseSchema, MultipartPartResponseSchema, MultipartCompleteResponseSchema, MultipartAbortResponseSchema, ListAppsQuerySchema, ListAppsResponseSchema, TransferIdParamsSchema, StoreDownloadAuditBodySchema, StoreDownloadAuditResponseSchema, } from '@dsbunny/app-store-proxy-schema';
import { definePingContract } from './ping.js';
function defineAppStoreProxyContract(options) {
    const errorMap = {
        BAD_REQUEST: { code: 'E2201', status: 400, message: 'Invalid request', data: ErrorResponseSchema },
        FORBIDDEN: { code: 'E2202', status: 403, message: 'Forbidden', data: ErrorResponseSchema },
        NOT_FOUND: { code: 'E2203', status: 404, message: 'Resource not found', data: ErrorResponseSchema },
        CONFLICT: { code: 'E2204', status: 409, message: 'Resource conflict', data: ErrorResponseSchema },
        BAD_GATEWAY: { code: 'E2205', status: 502, message: 'Bad gateway', data: ErrorResponseSchema },
        INTERNAL: { code: 'E2206', status: 500, message: 'Internal server error', data: ErrorResponseSchema },
        NOT_IMPLEMENTED: { code: 'E2207', status: 501, message: 'Not implemented', data: ErrorResponseSchema },
        PAYLOAD_TOO_LARGE: { code: 'E2208', status: 413, message: 'Archive too large', data: ErrorResponseSchema },
        RANGE_NOT_SATISFIABLE: { code: 'E2209', status: 416, message: 'Range not satisfiable', data: ErrorResponseSchema },
        PRECONDITION_FAILED: { code: 'E2210', status: 412, message: 'Precondition failed', data: ErrorResponseSchema },
    };
    const routeErrors = {
        default: 'INTERNAL',
        byName: {
            AppStoreProxyBadRequestError: 'BAD_REQUEST',
            AppStoreProxyForbiddenError: 'FORBIDDEN',
            AppStoreProxyNotFoundError: 'NOT_FOUND',
            AppStoreProxyConflictError: 'CONFLICT',
            AppStoreProxyBadGatewayError: 'BAD_GATEWAY',
            AppStoreProxyNotImplementedError: 'NOT_IMPLEMENTED',
            AppStoreProxyPayloadTooLargeError: 'PAYLOAD_TOO_LARGE',
            AppStoreProxyRangeNotSatisfiableError: 'RANGE_NOT_SATISFIABLE',
            AppStoreProxyPreconditionFailedError: 'PRECONDITION_FAILED',
        },
        request: { default: 'BAD_REQUEST', byName: { AppStoreProxyBadRequestError: 'BAD_REQUEST' } },
        response: { default: 'INTERNAL', byName: {} },
    };
    return oc.$meta({ routeErrors }).route({
        method: options.method, path: options.path, operationId: options.operationId,
        summary: options.summary, successStatus: options.status,
        inputStructure: 'detailed', outputStructure: 'detailed',
        spec: current => ({
            ...current,
            security: options.callback ? [] : options.worker ? [{ TaskApiKey: [] }]
                : [{ OAuth2ClientCredentials: [options.method === 'GET' ? 'api:read' : 'api:write'] }],
            description: options.callback ? 'Requires a signed, unexpired upload callback token.'
                : options.worker ? 'Requires the task API key and the active worker identity.'
                    : `Requires a tenant:<tenant-id> scope.${options.implemented ? '' : ' This endpoint is not implemented yet.'}`,
            responses: { ...current.responses, '401': { description: 'Unauthorized' } },
        }),
    }).input(options.input).output(z.object({
        status: z.literal(options.status).meta({ description: options.status === 202 ? 'Accepted' : 'OK' }),
        body: options.body,
    })).errors(errorMap);
}
export const appStoreProxyContracts = {
    ping: definePingContract(z.object({ ping: z.literal('pong'), timestamp: z.iso.datetime() }), 'E2094'),
    install: defineAppStoreProxyContract({
        method: 'POST', path: '/api/v1/apps', operationId: 'installApp', summary: 'Queue an app archive for validation and installation.',
        status: 202, input: z.object({ body: InstallBodySchema }), body: InstallResponseSchema, implemented: true,
    }),
    finalizeUpload: defineAppStoreProxyContract({
        method: 'POST', path: '/api/v1/transfers/{transfer_id}/finalize-upload', operationId: 'finalizeAppUpload',
        summary: 'Finalize a direct S3 PUT and queue validation.', status: 200,
        input: z.object({ params: TransferIdParamsSchema, body: FinalizeUploadBodySchema }), body: FinalizeUploadResponseSchema, implemented: true,
    }),
    multipartCreate: defineAppStoreProxyContract({
        method: 'POST', path: '/api/v1/uploads/multipart/create', operationId: 'createAppMultipartUpload',
        summary: 'Create a multipart upload.', status: 200, input: z.object({ query: MultipartCallbackQuerySchema, body: MultipartCreateInputSchema }),
        body: MultipartCallbacksResponseSchema, callback: true, implemented: true,
    }),
    multipartPart: defineAppStoreProxyContract({
        method: 'POST', path: '/api/v1/uploads/multipart/part', operationId: 'signAppUploadPart',
        summary: 'Sign an upload part.', status: 200, input: z.object({ query: MultipartCallbackQuerySchema, body: MultipartPartInputSchema }),
        body: MultipartPartResponseSchema, callback: true, implemented: true,
    }),
    multipartComplete: defineAppStoreProxyContract({
        method: 'POST', path: '/api/v1/uploads/multipart/complete', operationId: 'completeAppMultipartUpload',
        summary: 'Complete an upload and queue validation.', status: 200,
        input: z.object({ query: MultipartCallbackQuerySchema, body: MultipartCompleteInputSchema }),
        body: MultipartCompleteResponseSchema, callback: true, implemented: true,
    }),
    multipartAbort: defineAppStoreProxyContract({
        method: 'POST', path: '/api/v1/uploads/multipart/abort', operationId: 'abortAppMultipartUpload',
        summary: 'Cancel a multipart upload.', status: 200, input: z.object({ query: MultipartCallbackQuerySchema, body: MultipartCreateInputSchema }),
        body: MultipartAbortResponseSchema, callback: true, implemented: true,
    }),
    list: defineAppStoreProxyContract({
        method: 'GET', path: '/api/v1/apps', operationId: 'listApps', summary: 'List installed apps.',
        status: 200, input: z.object({ query: ListAppsQuerySchema }), body: ListAppsResponseSchema, implemented: true,
    }),
    get: defineAppStoreProxyContract({
        method: 'GET', path: '/api/v1/apps/{app_id}', operationId: 'getApp', summary: 'Get an app and its licenses.',
        status: 200, input: z.object({ params: AppIdParamsSchema }), body: GetAppResponseSchema, implemented: true,
    }),
    files: defineAppStoreProxyContract({
        method: 'GET', path: '/api/v1/apps/{app_id}/files', operationId: 'getAppFiles', summary: 'Get an app version manifest.',
        status: 200, input: z.object({ params: AppIdParamsSchema, query: GetAppManifestQuerySchema }), body: GetAppManifestResponseSchema, implemented: true,
    }),
    transfer: defineAppStoreProxyContract({
        method: 'GET', path: '/api/v1/transfers/{transfer_id}', operationId: 'getAppTransfer', summary: 'Get installation transfer status.',
        status: 200, input: z.object({ params: TransferIdParamsSchema }), body: GetTransferResponseSchema, implemented: true,
    }),
    consume: defineAppStoreProxyContract({
        method: 'POST', path: '/api/v1/licenses/consume', operationId: 'consumeAppLicense', summary: 'Consume a license seat and request file access.',
        status: 200, input: z.object({ body: ConsumeLicenseBodySchema }), body: ConsumeLicenseResponseSchema, implemented: true,
    }),
    createCmsLease: defineAppStoreProxyContract({
        method: 'POST', path: '/api/v1/licenses/cms-lease', operationId: 'createCmsLease', summary: 'Create a temporary tenant CMS lease.',
        status: 200, input: z.object({ body: CreateCmsLeaseBodySchema }), body: CreateCmsLeaseResponseSchema, implemented: true,
    }),
    storeDownloadAudit: defineAppStoreProxyContract({
        method: 'POST', path: '/api/v1/tasks/{transfer_id}/download-audit', operationId: 'auditStoreDownload',
        summary: 'Record a worker store-download attempt.',
        status: 200, input: z.object({ params: TransferIdParamsSchema, body: StoreDownloadAuditBodySchema }),
        body: StoreDownloadAuditResponseSchema, worker: true, implemented: true,
    }),
    suggest: defineAppStoreProxyContract({
        method: 'GET', path: '/api/v3/apps/suggest', operationId: 'suggestApps', summary: 'Get app name suggestions.',
        status: 200, input: z.object({ query: GetAppSuggestionsQuerySchema }), body: GetAppSuggestionsResponseSchema, implemented: true,
    }),
};
//# sourceMappingURL=app-store-proxy.js.map