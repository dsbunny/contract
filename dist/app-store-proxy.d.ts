import * as z from 'zod';
export declare const appStoreProxyContracts: {
    ping: import("@orpc/contract").ContractProcedureBuilderWithInputOutput<z.ZodObject<{}, z.core.$strip>, z.ZodObject<{
        status: z.ZodLiteral<200>;
        body: z.ZodObject<{
            ping: z.ZodLiteral<"pong">;
            timestamp: z.ZodISODateTime;
        }, z.core.$strip>;
    }, z.core.$strip>, import("@orpc/contract").MergedErrorMap<Record<never, never>, {
        [x: string]: {
            status: number;
            message: string;
            data: z.ZodObject<{
                '@type': z.ZodLiteral<"ErrorResponse">;
                code: z.ZodString;
                message: z.ZodString;
                detail: z.ZodString;
                timestamp: z.ZodISODateTime;
            }, z.core.$strip>;
        };
    }>, {
        routeErrors: {
            default: string;
            byName: {};
            response: {
                default: string;
                byName: {};
            };
        };
    } & Record<never, never>> & {
        '~orpc': {
            inputSchema: z.ZodType;
            outputSchema: z.ZodType;
            errorMap: {
                [x: string]: {
                    status: number;
                    message: string;
                    data: z.ZodObject<{
                        '@type': z.ZodLiteral<"ErrorResponse">;
                        code: z.ZodString;
                        message: z.ZodString;
                        detail: z.ZodString;
                        timestamp: z.ZodISODateTime;
                    }, z.core.$strip>;
                };
            };
            meta: {
                routeErrors: {
                    default: string;
                    byName: {};
                    response: {
                        default: string;
                        byName: {};
                    };
                };
            };
        };
    };
    install: import("@orpc/contract").ContractProcedureBuilderWithInputOutput<z.ZodObject<{
        body: z.ZodObject<{
            "@type": z.ZodLiteral<"InstallTicketBody">;
            ticket: z.ZodUnion<readonly [z.ZodString, z.ZodObject<{
                "@type": z.ZodLiteral<"Jwt">;
                jwt: z.ZodString;
            }, z.core.$strip>, z.ZodObject<{
                app_id: z.ZodUUID;
                version: z.ZodString;
                expires_at: z.ZodISODateTime;
                max_concurrent: z.ZodNumber;
                issued_at: z.ZodISODateTime;
                issuer: z.ZodEnum<{
                    store: "store";
                    proxy: "proxy";
                }>;
                "@type": z.ZodLiteral<"SignedLicense">;
                signature: z.ZodString;
            }, z.core.$strip>]>;
            should_download_from_store: z.ZodBoolean;
        }, z.core.$strip>;
    }, z.core.$strip>, z.ZodObject<{
        status: z.ZodLiteral<202>;
        body: z.ZodObject<{
            "@type": z.ZodLiteral<"InstallResponse">;
            transfer_id: z.ZodUUID;
            put_object_url: z.ZodOptional<z.ZodURL>;
            create_multipart_upload_url: z.ZodOptional<z.ZodURL>;
            finalize_upload_url: z.ZodOptional<z.ZodURL>;
            upload_expires_at: z.ZodOptional<z.ZodISODateTime>;
        }, z.core.$strip>;
    }, z.core.$strip>, import("@orpc/contract").MergedErrorMap<Record<never, never>, {
        BAD_REQUEST: {
            code: string;
            status: number;
            message: string;
            data: z.ZodObject<{
                '@type': z.ZodLiteral<"ErrorResponse">;
                code: z.ZodString;
                message: z.ZodString;
                detail: z.ZodString;
                timestamp: z.ZodISODateTime;
            }, z.core.$strip>;
        };
        FORBIDDEN: {
            code: string;
            status: number;
            message: string;
            data: z.ZodObject<{
                '@type': z.ZodLiteral<"ErrorResponse">;
                code: z.ZodString;
                message: z.ZodString;
                detail: z.ZodString;
                timestamp: z.ZodISODateTime;
            }, z.core.$strip>;
        };
        NOT_FOUND: {
            code: string;
            status: number;
            message: string;
            data: z.ZodObject<{
                '@type': z.ZodLiteral<"ErrorResponse">;
                code: z.ZodString;
                message: z.ZodString;
                detail: z.ZodString;
                timestamp: z.ZodISODateTime;
            }, z.core.$strip>;
        };
        CONFLICT: {
            code: string;
            status: number;
            message: string;
            data: z.ZodObject<{
                '@type': z.ZodLiteral<"ErrorResponse">;
                code: z.ZodString;
                message: z.ZodString;
                detail: z.ZodString;
                timestamp: z.ZodISODateTime;
            }, z.core.$strip>;
        };
        BAD_GATEWAY: {
            code: string;
            status: number;
            message: string;
            data: z.ZodObject<{
                '@type': z.ZodLiteral<"ErrorResponse">;
                code: z.ZodString;
                message: z.ZodString;
                detail: z.ZodString;
                timestamp: z.ZodISODateTime;
            }, z.core.$strip>;
        };
        INTERNAL: {
            code: string;
            status: number;
            message: string;
            data: z.ZodObject<{
                '@type': z.ZodLiteral<"ErrorResponse">;
                code: z.ZodString;
                message: z.ZodString;
                detail: z.ZodString;
                timestamp: z.ZodISODateTime;
            }, z.core.$strip>;
        };
        NOT_IMPLEMENTED: {
            code: string;
            status: number;
            message: string;
            data: z.ZodObject<{
                '@type': z.ZodLiteral<"ErrorResponse">;
                code: z.ZodString;
                message: z.ZodString;
                detail: z.ZodString;
                timestamp: z.ZodISODateTime;
            }, z.core.$strip>;
        };
        PAYLOAD_TOO_LARGE: {
            code: string;
            status: number;
            message: string;
            data: z.ZodObject<{
                '@type': z.ZodLiteral<"ErrorResponse">;
                code: z.ZodString;
                message: z.ZodString;
                detail: z.ZodString;
                timestamp: z.ZodISODateTime;
            }, z.core.$strip>;
        };
        RANGE_NOT_SATISFIABLE: {
            code: string;
            status: number;
            message: string;
            data: z.ZodObject<{
                '@type': z.ZodLiteral<"ErrorResponse">;
                code: z.ZodString;
                message: z.ZodString;
                detail: z.ZodString;
                timestamp: z.ZodISODateTime;
            }, z.core.$strip>;
        };
        PRECONDITION_FAILED: {
            code: string;
            status: number;
            message: string;
            data: z.ZodObject<{
                '@type': z.ZodLiteral<"ErrorResponse">;
                code: z.ZodString;
                message: z.ZodString;
                detail: z.ZodString;
                timestamp: z.ZodISODateTime;
            }, z.core.$strip>;
        };
    }>, {
        routeErrors: {
            default: string;
            byName: {
                AppStoreProxyBadRequestError: string;
                AppStoreProxyForbiddenError: string;
                AppStoreProxyNotFoundError: string;
                AppStoreProxyConflictError: string;
                AppStoreProxyBadGatewayError: string;
                AppStoreProxyNotImplementedError: string;
                AppStoreProxyPayloadTooLargeError: string;
                AppStoreProxyRangeNotSatisfiableError: string;
                AppStoreProxyPreconditionFailedError: string;
            };
            request: {
                default: string;
                byName: {
                    AppStoreProxyBadRequestError: string;
                };
            };
            response: {
                default: string;
                byName: {};
            };
        };
    } & Record<never, never>>;
    finalizeUpload: import("@orpc/contract").ContractProcedureBuilderWithInputOutput<z.ZodObject<{
        params: z.ZodObject<{
            transfer_id: z.ZodUUID;
        }, z.core.$strip>;
        body: z.ZodObject<{
            '@type': z.ZodLiteral<"FinalizeUploadBody">;
        }, z.core.$strip>;
    }, z.core.$strip>, z.ZodObject<{
        status: z.ZodLiteral<200>;
        body: z.ZodObject<{
            '@type': z.ZodLiteral<"FinalizeUploadResponse">;
            transfer_id: z.ZodUUID;
        }, z.core.$strip>;
    }, z.core.$strip>, import("@orpc/contract").MergedErrorMap<Record<never, never>, {
        BAD_REQUEST: {
            code: string;
            status: number;
            message: string;
            data: z.ZodObject<{
                '@type': z.ZodLiteral<"ErrorResponse">;
                code: z.ZodString;
                message: z.ZodString;
                detail: z.ZodString;
                timestamp: z.ZodISODateTime;
            }, z.core.$strip>;
        };
        FORBIDDEN: {
            code: string;
            status: number;
            message: string;
            data: z.ZodObject<{
                '@type': z.ZodLiteral<"ErrorResponse">;
                code: z.ZodString;
                message: z.ZodString;
                detail: z.ZodString;
                timestamp: z.ZodISODateTime;
            }, z.core.$strip>;
        };
        NOT_FOUND: {
            code: string;
            status: number;
            message: string;
            data: z.ZodObject<{
                '@type': z.ZodLiteral<"ErrorResponse">;
                code: z.ZodString;
                message: z.ZodString;
                detail: z.ZodString;
                timestamp: z.ZodISODateTime;
            }, z.core.$strip>;
        };
        CONFLICT: {
            code: string;
            status: number;
            message: string;
            data: z.ZodObject<{
                '@type': z.ZodLiteral<"ErrorResponse">;
                code: z.ZodString;
                message: z.ZodString;
                detail: z.ZodString;
                timestamp: z.ZodISODateTime;
            }, z.core.$strip>;
        };
        BAD_GATEWAY: {
            code: string;
            status: number;
            message: string;
            data: z.ZodObject<{
                '@type': z.ZodLiteral<"ErrorResponse">;
                code: z.ZodString;
                message: z.ZodString;
                detail: z.ZodString;
                timestamp: z.ZodISODateTime;
            }, z.core.$strip>;
        };
        INTERNAL: {
            code: string;
            status: number;
            message: string;
            data: z.ZodObject<{
                '@type': z.ZodLiteral<"ErrorResponse">;
                code: z.ZodString;
                message: z.ZodString;
                detail: z.ZodString;
                timestamp: z.ZodISODateTime;
            }, z.core.$strip>;
        };
        NOT_IMPLEMENTED: {
            code: string;
            status: number;
            message: string;
            data: z.ZodObject<{
                '@type': z.ZodLiteral<"ErrorResponse">;
                code: z.ZodString;
                message: z.ZodString;
                detail: z.ZodString;
                timestamp: z.ZodISODateTime;
            }, z.core.$strip>;
        };
        PAYLOAD_TOO_LARGE: {
            code: string;
            status: number;
            message: string;
            data: z.ZodObject<{
                '@type': z.ZodLiteral<"ErrorResponse">;
                code: z.ZodString;
                message: z.ZodString;
                detail: z.ZodString;
                timestamp: z.ZodISODateTime;
            }, z.core.$strip>;
        };
        RANGE_NOT_SATISFIABLE: {
            code: string;
            status: number;
            message: string;
            data: z.ZodObject<{
                '@type': z.ZodLiteral<"ErrorResponse">;
                code: z.ZodString;
                message: z.ZodString;
                detail: z.ZodString;
                timestamp: z.ZodISODateTime;
            }, z.core.$strip>;
        };
        PRECONDITION_FAILED: {
            code: string;
            status: number;
            message: string;
            data: z.ZodObject<{
                '@type': z.ZodLiteral<"ErrorResponse">;
                code: z.ZodString;
                message: z.ZodString;
                detail: z.ZodString;
                timestamp: z.ZodISODateTime;
            }, z.core.$strip>;
        };
    }>, {
        routeErrors: {
            default: string;
            byName: {
                AppStoreProxyBadRequestError: string;
                AppStoreProxyForbiddenError: string;
                AppStoreProxyNotFoundError: string;
                AppStoreProxyConflictError: string;
                AppStoreProxyBadGatewayError: string;
                AppStoreProxyNotImplementedError: string;
                AppStoreProxyPayloadTooLargeError: string;
                AppStoreProxyRangeNotSatisfiableError: string;
                AppStoreProxyPreconditionFailedError: string;
            };
            request: {
                default: string;
                byName: {
                    AppStoreProxyBadRequestError: string;
                };
            };
            response: {
                default: string;
                byName: {};
            };
        };
    } & Record<never, never>>;
    multipartCreate: import("@orpc/contract").ContractProcedureBuilderWithInputOutput<z.ZodObject<{
        query: z.ZodObject<{
            token: z.ZodString;
        }, z.core.$strip>;
        body: z.ZodObject<{}, z.core.$strict>;
    }, z.core.$strip>, z.ZodObject<{
        status: z.ZodLiteral<200>;
        body: z.ZodObject<{
            '@type': z.ZodLiteral<"MultipartCallbacksResponse">;
            upload_part_url: z.ZodURL;
            complete_multipart_upload_url: z.ZodURL;
            abort_multipart_upload_url: z.ZodURL;
        }, z.core.$strip>;
    }, z.core.$strip>, import("@orpc/contract").MergedErrorMap<Record<never, never>, {
        BAD_REQUEST: {
            code: string;
            status: number;
            message: string;
            data: z.ZodObject<{
                '@type': z.ZodLiteral<"ErrorResponse">;
                code: z.ZodString;
                message: z.ZodString;
                detail: z.ZodString;
                timestamp: z.ZodISODateTime;
            }, z.core.$strip>;
        };
        FORBIDDEN: {
            code: string;
            status: number;
            message: string;
            data: z.ZodObject<{
                '@type': z.ZodLiteral<"ErrorResponse">;
                code: z.ZodString;
                message: z.ZodString;
                detail: z.ZodString;
                timestamp: z.ZodISODateTime;
            }, z.core.$strip>;
        };
        NOT_FOUND: {
            code: string;
            status: number;
            message: string;
            data: z.ZodObject<{
                '@type': z.ZodLiteral<"ErrorResponse">;
                code: z.ZodString;
                message: z.ZodString;
                detail: z.ZodString;
                timestamp: z.ZodISODateTime;
            }, z.core.$strip>;
        };
        CONFLICT: {
            code: string;
            status: number;
            message: string;
            data: z.ZodObject<{
                '@type': z.ZodLiteral<"ErrorResponse">;
                code: z.ZodString;
                message: z.ZodString;
                detail: z.ZodString;
                timestamp: z.ZodISODateTime;
            }, z.core.$strip>;
        };
        BAD_GATEWAY: {
            code: string;
            status: number;
            message: string;
            data: z.ZodObject<{
                '@type': z.ZodLiteral<"ErrorResponse">;
                code: z.ZodString;
                message: z.ZodString;
                detail: z.ZodString;
                timestamp: z.ZodISODateTime;
            }, z.core.$strip>;
        };
        INTERNAL: {
            code: string;
            status: number;
            message: string;
            data: z.ZodObject<{
                '@type': z.ZodLiteral<"ErrorResponse">;
                code: z.ZodString;
                message: z.ZodString;
                detail: z.ZodString;
                timestamp: z.ZodISODateTime;
            }, z.core.$strip>;
        };
        NOT_IMPLEMENTED: {
            code: string;
            status: number;
            message: string;
            data: z.ZodObject<{
                '@type': z.ZodLiteral<"ErrorResponse">;
                code: z.ZodString;
                message: z.ZodString;
                detail: z.ZodString;
                timestamp: z.ZodISODateTime;
            }, z.core.$strip>;
        };
        PAYLOAD_TOO_LARGE: {
            code: string;
            status: number;
            message: string;
            data: z.ZodObject<{
                '@type': z.ZodLiteral<"ErrorResponse">;
                code: z.ZodString;
                message: z.ZodString;
                detail: z.ZodString;
                timestamp: z.ZodISODateTime;
            }, z.core.$strip>;
        };
        RANGE_NOT_SATISFIABLE: {
            code: string;
            status: number;
            message: string;
            data: z.ZodObject<{
                '@type': z.ZodLiteral<"ErrorResponse">;
                code: z.ZodString;
                message: z.ZodString;
                detail: z.ZodString;
                timestamp: z.ZodISODateTime;
            }, z.core.$strip>;
        };
        PRECONDITION_FAILED: {
            code: string;
            status: number;
            message: string;
            data: z.ZodObject<{
                '@type': z.ZodLiteral<"ErrorResponse">;
                code: z.ZodString;
                message: z.ZodString;
                detail: z.ZodString;
                timestamp: z.ZodISODateTime;
            }, z.core.$strip>;
        };
    }>, {
        routeErrors: {
            default: string;
            byName: {
                AppStoreProxyBadRequestError: string;
                AppStoreProxyForbiddenError: string;
                AppStoreProxyNotFoundError: string;
                AppStoreProxyConflictError: string;
                AppStoreProxyBadGatewayError: string;
                AppStoreProxyNotImplementedError: string;
                AppStoreProxyPayloadTooLargeError: string;
                AppStoreProxyRangeNotSatisfiableError: string;
                AppStoreProxyPreconditionFailedError: string;
            };
            request: {
                default: string;
                byName: {
                    AppStoreProxyBadRequestError: string;
                };
            };
            response: {
                default: string;
                byName: {};
            };
        };
    } & Record<never, never>>;
    multipartPart: import("@orpc/contract").ContractProcedureBuilderWithInputOutput<z.ZodObject<{
        query: z.ZodObject<{
            token: z.ZodString;
        }, z.core.$strip>;
        body: z.ZodObject<{
            part_number: z.ZodNumber;
        }, z.core.$strict>;
    }, z.core.$strip>, z.ZodObject<{
        status: z.ZodLiteral<200>;
        body: z.ZodObject<{
            '@type': z.ZodLiteral<"MultipartPartResponse">;
            url: z.ZodURL;
        }, z.core.$strip>;
    }, z.core.$strip>, import("@orpc/contract").MergedErrorMap<Record<never, never>, {
        BAD_REQUEST: {
            code: string;
            status: number;
            message: string;
            data: z.ZodObject<{
                '@type': z.ZodLiteral<"ErrorResponse">;
                code: z.ZodString;
                message: z.ZodString;
                detail: z.ZodString;
                timestamp: z.ZodISODateTime;
            }, z.core.$strip>;
        };
        FORBIDDEN: {
            code: string;
            status: number;
            message: string;
            data: z.ZodObject<{
                '@type': z.ZodLiteral<"ErrorResponse">;
                code: z.ZodString;
                message: z.ZodString;
                detail: z.ZodString;
                timestamp: z.ZodISODateTime;
            }, z.core.$strip>;
        };
        NOT_FOUND: {
            code: string;
            status: number;
            message: string;
            data: z.ZodObject<{
                '@type': z.ZodLiteral<"ErrorResponse">;
                code: z.ZodString;
                message: z.ZodString;
                detail: z.ZodString;
                timestamp: z.ZodISODateTime;
            }, z.core.$strip>;
        };
        CONFLICT: {
            code: string;
            status: number;
            message: string;
            data: z.ZodObject<{
                '@type': z.ZodLiteral<"ErrorResponse">;
                code: z.ZodString;
                message: z.ZodString;
                detail: z.ZodString;
                timestamp: z.ZodISODateTime;
            }, z.core.$strip>;
        };
        BAD_GATEWAY: {
            code: string;
            status: number;
            message: string;
            data: z.ZodObject<{
                '@type': z.ZodLiteral<"ErrorResponse">;
                code: z.ZodString;
                message: z.ZodString;
                detail: z.ZodString;
                timestamp: z.ZodISODateTime;
            }, z.core.$strip>;
        };
        INTERNAL: {
            code: string;
            status: number;
            message: string;
            data: z.ZodObject<{
                '@type': z.ZodLiteral<"ErrorResponse">;
                code: z.ZodString;
                message: z.ZodString;
                detail: z.ZodString;
                timestamp: z.ZodISODateTime;
            }, z.core.$strip>;
        };
        NOT_IMPLEMENTED: {
            code: string;
            status: number;
            message: string;
            data: z.ZodObject<{
                '@type': z.ZodLiteral<"ErrorResponse">;
                code: z.ZodString;
                message: z.ZodString;
                detail: z.ZodString;
                timestamp: z.ZodISODateTime;
            }, z.core.$strip>;
        };
        PAYLOAD_TOO_LARGE: {
            code: string;
            status: number;
            message: string;
            data: z.ZodObject<{
                '@type': z.ZodLiteral<"ErrorResponse">;
                code: z.ZodString;
                message: z.ZodString;
                detail: z.ZodString;
                timestamp: z.ZodISODateTime;
            }, z.core.$strip>;
        };
        RANGE_NOT_SATISFIABLE: {
            code: string;
            status: number;
            message: string;
            data: z.ZodObject<{
                '@type': z.ZodLiteral<"ErrorResponse">;
                code: z.ZodString;
                message: z.ZodString;
                detail: z.ZodString;
                timestamp: z.ZodISODateTime;
            }, z.core.$strip>;
        };
        PRECONDITION_FAILED: {
            code: string;
            status: number;
            message: string;
            data: z.ZodObject<{
                '@type': z.ZodLiteral<"ErrorResponse">;
                code: z.ZodString;
                message: z.ZodString;
                detail: z.ZodString;
                timestamp: z.ZodISODateTime;
            }, z.core.$strip>;
        };
    }>, {
        routeErrors: {
            default: string;
            byName: {
                AppStoreProxyBadRequestError: string;
                AppStoreProxyForbiddenError: string;
                AppStoreProxyNotFoundError: string;
                AppStoreProxyConflictError: string;
                AppStoreProxyBadGatewayError: string;
                AppStoreProxyNotImplementedError: string;
                AppStoreProxyPayloadTooLargeError: string;
                AppStoreProxyRangeNotSatisfiableError: string;
                AppStoreProxyPreconditionFailedError: string;
            };
            request: {
                default: string;
                byName: {
                    AppStoreProxyBadRequestError: string;
                };
            };
            response: {
                default: string;
                byName: {};
            };
        };
    } & Record<never, never>>;
    multipartComplete: import("@orpc/contract").ContractProcedureBuilderWithInputOutput<z.ZodObject<{
        query: z.ZodObject<{
            token: z.ZodString;
        }, z.core.$strip>;
        body: z.ZodObject<{
            parts: z.ZodArray<z.ZodObject<{
                part_number: z.ZodNumber;
                etag: z.ZodString;
            }, z.core.$strict>>;
        }, z.core.$strict>;
    }, z.core.$strip>, z.ZodObject<{
        status: z.ZodLiteral<200>;
        body: z.ZodObject<{
            '@type': z.ZodLiteral<"MultipartCompleteResponse">;
            etag: z.ZodString;
            version_id: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>;
    }, z.core.$strip>, import("@orpc/contract").MergedErrorMap<Record<never, never>, {
        BAD_REQUEST: {
            code: string;
            status: number;
            message: string;
            data: z.ZodObject<{
                '@type': z.ZodLiteral<"ErrorResponse">;
                code: z.ZodString;
                message: z.ZodString;
                detail: z.ZodString;
                timestamp: z.ZodISODateTime;
            }, z.core.$strip>;
        };
        FORBIDDEN: {
            code: string;
            status: number;
            message: string;
            data: z.ZodObject<{
                '@type': z.ZodLiteral<"ErrorResponse">;
                code: z.ZodString;
                message: z.ZodString;
                detail: z.ZodString;
                timestamp: z.ZodISODateTime;
            }, z.core.$strip>;
        };
        NOT_FOUND: {
            code: string;
            status: number;
            message: string;
            data: z.ZodObject<{
                '@type': z.ZodLiteral<"ErrorResponse">;
                code: z.ZodString;
                message: z.ZodString;
                detail: z.ZodString;
                timestamp: z.ZodISODateTime;
            }, z.core.$strip>;
        };
        CONFLICT: {
            code: string;
            status: number;
            message: string;
            data: z.ZodObject<{
                '@type': z.ZodLiteral<"ErrorResponse">;
                code: z.ZodString;
                message: z.ZodString;
                detail: z.ZodString;
                timestamp: z.ZodISODateTime;
            }, z.core.$strip>;
        };
        BAD_GATEWAY: {
            code: string;
            status: number;
            message: string;
            data: z.ZodObject<{
                '@type': z.ZodLiteral<"ErrorResponse">;
                code: z.ZodString;
                message: z.ZodString;
                detail: z.ZodString;
                timestamp: z.ZodISODateTime;
            }, z.core.$strip>;
        };
        INTERNAL: {
            code: string;
            status: number;
            message: string;
            data: z.ZodObject<{
                '@type': z.ZodLiteral<"ErrorResponse">;
                code: z.ZodString;
                message: z.ZodString;
                detail: z.ZodString;
                timestamp: z.ZodISODateTime;
            }, z.core.$strip>;
        };
        NOT_IMPLEMENTED: {
            code: string;
            status: number;
            message: string;
            data: z.ZodObject<{
                '@type': z.ZodLiteral<"ErrorResponse">;
                code: z.ZodString;
                message: z.ZodString;
                detail: z.ZodString;
                timestamp: z.ZodISODateTime;
            }, z.core.$strip>;
        };
        PAYLOAD_TOO_LARGE: {
            code: string;
            status: number;
            message: string;
            data: z.ZodObject<{
                '@type': z.ZodLiteral<"ErrorResponse">;
                code: z.ZodString;
                message: z.ZodString;
                detail: z.ZodString;
                timestamp: z.ZodISODateTime;
            }, z.core.$strip>;
        };
        RANGE_NOT_SATISFIABLE: {
            code: string;
            status: number;
            message: string;
            data: z.ZodObject<{
                '@type': z.ZodLiteral<"ErrorResponse">;
                code: z.ZodString;
                message: z.ZodString;
                detail: z.ZodString;
                timestamp: z.ZodISODateTime;
            }, z.core.$strip>;
        };
        PRECONDITION_FAILED: {
            code: string;
            status: number;
            message: string;
            data: z.ZodObject<{
                '@type': z.ZodLiteral<"ErrorResponse">;
                code: z.ZodString;
                message: z.ZodString;
                detail: z.ZodString;
                timestamp: z.ZodISODateTime;
            }, z.core.$strip>;
        };
    }>, {
        routeErrors: {
            default: string;
            byName: {
                AppStoreProxyBadRequestError: string;
                AppStoreProxyForbiddenError: string;
                AppStoreProxyNotFoundError: string;
                AppStoreProxyConflictError: string;
                AppStoreProxyBadGatewayError: string;
                AppStoreProxyNotImplementedError: string;
                AppStoreProxyPayloadTooLargeError: string;
                AppStoreProxyRangeNotSatisfiableError: string;
                AppStoreProxyPreconditionFailedError: string;
            };
            request: {
                default: string;
                byName: {
                    AppStoreProxyBadRequestError: string;
                };
            };
            response: {
                default: string;
                byName: {};
            };
        };
    } & Record<never, never>>;
    multipartAbort: import("@orpc/contract").ContractProcedureBuilderWithInputOutput<z.ZodObject<{
        query: z.ZodObject<{
            token: z.ZodString;
        }, z.core.$strip>;
        body: z.ZodObject<{}, z.core.$strict>;
    }, z.core.$strip>, z.ZodObject<{
        status: z.ZodLiteral<200>;
        body: z.ZodObject<{
            '@type': z.ZodLiteral<"MultipartAbortResponse">;
        }, z.core.$strip>;
    }, z.core.$strip>, import("@orpc/contract").MergedErrorMap<Record<never, never>, {
        BAD_REQUEST: {
            code: string;
            status: number;
            message: string;
            data: z.ZodObject<{
                '@type': z.ZodLiteral<"ErrorResponse">;
                code: z.ZodString;
                message: z.ZodString;
                detail: z.ZodString;
                timestamp: z.ZodISODateTime;
            }, z.core.$strip>;
        };
        FORBIDDEN: {
            code: string;
            status: number;
            message: string;
            data: z.ZodObject<{
                '@type': z.ZodLiteral<"ErrorResponse">;
                code: z.ZodString;
                message: z.ZodString;
                detail: z.ZodString;
                timestamp: z.ZodISODateTime;
            }, z.core.$strip>;
        };
        NOT_FOUND: {
            code: string;
            status: number;
            message: string;
            data: z.ZodObject<{
                '@type': z.ZodLiteral<"ErrorResponse">;
                code: z.ZodString;
                message: z.ZodString;
                detail: z.ZodString;
                timestamp: z.ZodISODateTime;
            }, z.core.$strip>;
        };
        CONFLICT: {
            code: string;
            status: number;
            message: string;
            data: z.ZodObject<{
                '@type': z.ZodLiteral<"ErrorResponse">;
                code: z.ZodString;
                message: z.ZodString;
                detail: z.ZodString;
                timestamp: z.ZodISODateTime;
            }, z.core.$strip>;
        };
        BAD_GATEWAY: {
            code: string;
            status: number;
            message: string;
            data: z.ZodObject<{
                '@type': z.ZodLiteral<"ErrorResponse">;
                code: z.ZodString;
                message: z.ZodString;
                detail: z.ZodString;
                timestamp: z.ZodISODateTime;
            }, z.core.$strip>;
        };
        INTERNAL: {
            code: string;
            status: number;
            message: string;
            data: z.ZodObject<{
                '@type': z.ZodLiteral<"ErrorResponse">;
                code: z.ZodString;
                message: z.ZodString;
                detail: z.ZodString;
                timestamp: z.ZodISODateTime;
            }, z.core.$strip>;
        };
        NOT_IMPLEMENTED: {
            code: string;
            status: number;
            message: string;
            data: z.ZodObject<{
                '@type': z.ZodLiteral<"ErrorResponse">;
                code: z.ZodString;
                message: z.ZodString;
                detail: z.ZodString;
                timestamp: z.ZodISODateTime;
            }, z.core.$strip>;
        };
        PAYLOAD_TOO_LARGE: {
            code: string;
            status: number;
            message: string;
            data: z.ZodObject<{
                '@type': z.ZodLiteral<"ErrorResponse">;
                code: z.ZodString;
                message: z.ZodString;
                detail: z.ZodString;
                timestamp: z.ZodISODateTime;
            }, z.core.$strip>;
        };
        RANGE_NOT_SATISFIABLE: {
            code: string;
            status: number;
            message: string;
            data: z.ZodObject<{
                '@type': z.ZodLiteral<"ErrorResponse">;
                code: z.ZodString;
                message: z.ZodString;
                detail: z.ZodString;
                timestamp: z.ZodISODateTime;
            }, z.core.$strip>;
        };
        PRECONDITION_FAILED: {
            code: string;
            status: number;
            message: string;
            data: z.ZodObject<{
                '@type': z.ZodLiteral<"ErrorResponse">;
                code: z.ZodString;
                message: z.ZodString;
                detail: z.ZodString;
                timestamp: z.ZodISODateTime;
            }, z.core.$strip>;
        };
    }>, {
        routeErrors: {
            default: string;
            byName: {
                AppStoreProxyBadRequestError: string;
                AppStoreProxyForbiddenError: string;
                AppStoreProxyNotFoundError: string;
                AppStoreProxyConflictError: string;
                AppStoreProxyBadGatewayError: string;
                AppStoreProxyNotImplementedError: string;
                AppStoreProxyPayloadTooLargeError: string;
                AppStoreProxyRangeNotSatisfiableError: string;
                AppStoreProxyPreconditionFailedError: string;
            };
            request: {
                default: string;
                byName: {
                    AppStoreProxyBadRequestError: string;
                };
            };
            response: {
                default: string;
                byName: {};
            };
        };
    } & Record<never, never>>;
    list: import("@orpc/contract").ContractProcedureBuilderWithInputOutput<z.ZodObject<{
        query: z.ZodObject<{
            sort_by: z.ZodOptional<z.ZodString>;
            sort_dir: z.ZodOptional<z.ZodString>;
            max_results: z.ZodOptional<z.ZodString>;
            next_token: z.ZodOptional<z.ZodString>;
            q: z.ZodOptional<z.ZodString>;
            app_id: z.ZodOptional<z.ZodCodec<z.ZodUnion<readonly [z.ZodString, z.ZodArray<z.ZodString>]>, z.ZodArray<z.ZodString>>>;
            tags: z.ZodOptional<z.ZodCodec<z.ZodUnion<readonly [z.ZodString, z.ZodArray<z.ZodString>]>, z.ZodArray<z.ZodString>>>;
        }, z.core.$strip>;
    }, z.core.$strip>, z.ZodObject<{
        status: z.ZodLiteral<200>;
        body: z.ZodObject<{
            "@type": z.ZodLiteral<"ListAppsResponse">;
            apps: z.ZodArray<z.ZodObject<{
                "@type": z.ZodLiteral<"InstalledApp">;
                app_id: z.ZodUUID;
                name: z.ZodString;
                versions: z.ZodArray<z.ZodString>;
            }, z.core.$strip>>;
            next_token: z.ZodNullable<z.ZodString>;
        }, z.core.$strip>;
    }, z.core.$strip>, import("@orpc/contract").MergedErrorMap<Record<never, never>, {
        BAD_REQUEST: {
            code: string;
            status: number;
            message: string;
            data: z.ZodObject<{
                '@type': z.ZodLiteral<"ErrorResponse">;
                code: z.ZodString;
                message: z.ZodString;
                detail: z.ZodString;
                timestamp: z.ZodISODateTime;
            }, z.core.$strip>;
        };
        FORBIDDEN: {
            code: string;
            status: number;
            message: string;
            data: z.ZodObject<{
                '@type': z.ZodLiteral<"ErrorResponse">;
                code: z.ZodString;
                message: z.ZodString;
                detail: z.ZodString;
                timestamp: z.ZodISODateTime;
            }, z.core.$strip>;
        };
        NOT_FOUND: {
            code: string;
            status: number;
            message: string;
            data: z.ZodObject<{
                '@type': z.ZodLiteral<"ErrorResponse">;
                code: z.ZodString;
                message: z.ZodString;
                detail: z.ZodString;
                timestamp: z.ZodISODateTime;
            }, z.core.$strip>;
        };
        CONFLICT: {
            code: string;
            status: number;
            message: string;
            data: z.ZodObject<{
                '@type': z.ZodLiteral<"ErrorResponse">;
                code: z.ZodString;
                message: z.ZodString;
                detail: z.ZodString;
                timestamp: z.ZodISODateTime;
            }, z.core.$strip>;
        };
        BAD_GATEWAY: {
            code: string;
            status: number;
            message: string;
            data: z.ZodObject<{
                '@type': z.ZodLiteral<"ErrorResponse">;
                code: z.ZodString;
                message: z.ZodString;
                detail: z.ZodString;
                timestamp: z.ZodISODateTime;
            }, z.core.$strip>;
        };
        INTERNAL: {
            code: string;
            status: number;
            message: string;
            data: z.ZodObject<{
                '@type': z.ZodLiteral<"ErrorResponse">;
                code: z.ZodString;
                message: z.ZodString;
                detail: z.ZodString;
                timestamp: z.ZodISODateTime;
            }, z.core.$strip>;
        };
        NOT_IMPLEMENTED: {
            code: string;
            status: number;
            message: string;
            data: z.ZodObject<{
                '@type': z.ZodLiteral<"ErrorResponse">;
                code: z.ZodString;
                message: z.ZodString;
                detail: z.ZodString;
                timestamp: z.ZodISODateTime;
            }, z.core.$strip>;
        };
        PAYLOAD_TOO_LARGE: {
            code: string;
            status: number;
            message: string;
            data: z.ZodObject<{
                '@type': z.ZodLiteral<"ErrorResponse">;
                code: z.ZodString;
                message: z.ZodString;
                detail: z.ZodString;
                timestamp: z.ZodISODateTime;
            }, z.core.$strip>;
        };
        RANGE_NOT_SATISFIABLE: {
            code: string;
            status: number;
            message: string;
            data: z.ZodObject<{
                '@type': z.ZodLiteral<"ErrorResponse">;
                code: z.ZodString;
                message: z.ZodString;
                detail: z.ZodString;
                timestamp: z.ZodISODateTime;
            }, z.core.$strip>;
        };
        PRECONDITION_FAILED: {
            code: string;
            status: number;
            message: string;
            data: z.ZodObject<{
                '@type': z.ZodLiteral<"ErrorResponse">;
                code: z.ZodString;
                message: z.ZodString;
                detail: z.ZodString;
                timestamp: z.ZodISODateTime;
            }, z.core.$strip>;
        };
    }>, {
        routeErrors: {
            default: string;
            byName: {
                AppStoreProxyBadRequestError: string;
                AppStoreProxyForbiddenError: string;
                AppStoreProxyNotFoundError: string;
                AppStoreProxyConflictError: string;
                AppStoreProxyBadGatewayError: string;
                AppStoreProxyNotImplementedError: string;
                AppStoreProxyPayloadTooLargeError: string;
                AppStoreProxyRangeNotSatisfiableError: string;
                AppStoreProxyPreconditionFailedError: string;
            };
            request: {
                default: string;
                byName: {
                    AppStoreProxyBadRequestError: string;
                };
            };
            response: {
                default: string;
                byName: {};
            };
        };
    } & Record<never, never>>;
    get: import("@orpc/contract").ContractProcedureBuilderWithInputOutput<z.ZodObject<{
        params: z.ZodObject<{
            app_id: z.ZodUUID;
        }, z.core.$strip>;
    }, z.core.$strip>, z.ZodObject<{
        status: z.ZodLiteral<200>;
        body: z.ZodObject<{
            "@type": z.ZodLiteral<"GetAppResponse">;
            app: z.ZodObject<{
                "@type": z.ZodLiteral<"InstalledApp">;
                app_id: z.ZodUUID;
                name: z.ZodString;
                versions: z.ZodArray<z.ZodString>;
            }, z.core.$strip>;
            versions: z.ZodArray<z.ZodObject<{
                version: z.ZodString;
                status: z.ZodEnum<{
                    pending: "pending";
                    installing: "installing";
                    installed: "installed";
                    failed: "failed";
                }>;
                licenses: z.ZodArray<z.ZodObject<{
                    "@type": z.ZodLiteral<"LicenseClaims">;
                    app_id: z.ZodUUID;
                    version: z.ZodString;
                    expires_at: z.ZodISODateTime;
                    max_concurrent: z.ZodNumber;
                    issued_at: z.ZodISODateTime;
                    issuer: z.ZodEnum<{
                        store: "store";
                        proxy: "proxy";
                    }>;
                }, z.core.$strip>>;
            }, z.core.$strip>>;
        }, z.core.$strip>;
    }, z.core.$strip>, import("@orpc/contract").MergedErrorMap<Record<never, never>, {
        BAD_REQUEST: {
            code: string;
            status: number;
            message: string;
            data: z.ZodObject<{
                '@type': z.ZodLiteral<"ErrorResponse">;
                code: z.ZodString;
                message: z.ZodString;
                detail: z.ZodString;
                timestamp: z.ZodISODateTime;
            }, z.core.$strip>;
        };
        FORBIDDEN: {
            code: string;
            status: number;
            message: string;
            data: z.ZodObject<{
                '@type': z.ZodLiteral<"ErrorResponse">;
                code: z.ZodString;
                message: z.ZodString;
                detail: z.ZodString;
                timestamp: z.ZodISODateTime;
            }, z.core.$strip>;
        };
        NOT_FOUND: {
            code: string;
            status: number;
            message: string;
            data: z.ZodObject<{
                '@type': z.ZodLiteral<"ErrorResponse">;
                code: z.ZodString;
                message: z.ZodString;
                detail: z.ZodString;
                timestamp: z.ZodISODateTime;
            }, z.core.$strip>;
        };
        CONFLICT: {
            code: string;
            status: number;
            message: string;
            data: z.ZodObject<{
                '@type': z.ZodLiteral<"ErrorResponse">;
                code: z.ZodString;
                message: z.ZodString;
                detail: z.ZodString;
                timestamp: z.ZodISODateTime;
            }, z.core.$strip>;
        };
        BAD_GATEWAY: {
            code: string;
            status: number;
            message: string;
            data: z.ZodObject<{
                '@type': z.ZodLiteral<"ErrorResponse">;
                code: z.ZodString;
                message: z.ZodString;
                detail: z.ZodString;
                timestamp: z.ZodISODateTime;
            }, z.core.$strip>;
        };
        INTERNAL: {
            code: string;
            status: number;
            message: string;
            data: z.ZodObject<{
                '@type': z.ZodLiteral<"ErrorResponse">;
                code: z.ZodString;
                message: z.ZodString;
                detail: z.ZodString;
                timestamp: z.ZodISODateTime;
            }, z.core.$strip>;
        };
        NOT_IMPLEMENTED: {
            code: string;
            status: number;
            message: string;
            data: z.ZodObject<{
                '@type': z.ZodLiteral<"ErrorResponse">;
                code: z.ZodString;
                message: z.ZodString;
                detail: z.ZodString;
                timestamp: z.ZodISODateTime;
            }, z.core.$strip>;
        };
        PAYLOAD_TOO_LARGE: {
            code: string;
            status: number;
            message: string;
            data: z.ZodObject<{
                '@type': z.ZodLiteral<"ErrorResponse">;
                code: z.ZodString;
                message: z.ZodString;
                detail: z.ZodString;
                timestamp: z.ZodISODateTime;
            }, z.core.$strip>;
        };
        RANGE_NOT_SATISFIABLE: {
            code: string;
            status: number;
            message: string;
            data: z.ZodObject<{
                '@type': z.ZodLiteral<"ErrorResponse">;
                code: z.ZodString;
                message: z.ZodString;
                detail: z.ZodString;
                timestamp: z.ZodISODateTime;
            }, z.core.$strip>;
        };
        PRECONDITION_FAILED: {
            code: string;
            status: number;
            message: string;
            data: z.ZodObject<{
                '@type': z.ZodLiteral<"ErrorResponse">;
                code: z.ZodString;
                message: z.ZodString;
                detail: z.ZodString;
                timestamp: z.ZodISODateTime;
            }, z.core.$strip>;
        };
    }>, {
        routeErrors: {
            default: string;
            byName: {
                AppStoreProxyBadRequestError: string;
                AppStoreProxyForbiddenError: string;
                AppStoreProxyNotFoundError: string;
                AppStoreProxyConflictError: string;
                AppStoreProxyBadGatewayError: string;
                AppStoreProxyNotImplementedError: string;
                AppStoreProxyPayloadTooLargeError: string;
                AppStoreProxyRangeNotSatisfiableError: string;
                AppStoreProxyPreconditionFailedError: string;
            };
            request: {
                default: string;
                byName: {
                    AppStoreProxyBadRequestError: string;
                };
            };
            response: {
                default: string;
                byName: {};
            };
        };
    } & Record<never, never>>;
    files: import("@orpc/contract").ContractProcedureBuilderWithInputOutput<z.ZodObject<{
        params: z.ZodObject<{
            app_id: z.ZodUUID;
        }, z.core.$strip>;
        query: z.ZodObject<{
            version: z.ZodString;
        }, z.core.$strip>;
    }, z.core.$strip>, z.ZodObject<{
        status: z.ZodLiteral<200>;
        body: z.ZodObject<{
            "@type": z.ZodLiteral<"GetAppManifestResponse">;
            manifest: z.ZodObject<{
                "@type": z.ZodOptional<z.ZodLiteral<"AppManifest">>;
                name: z.ZodString;
                description: z.ZodString;
                version: z.ZodString;
                author: z.ZodString;
                license: z.ZodString;
                files: z.ZodRecord<z.ZodString, z.ZodObject<{
                    "@type": z.ZodOptional<z.ZodLiteral<"AppFile">>;
                    path: z.ZodString;
                    sha256: z.ZodString;
                    size: z.ZodNumber;
                    mime: z.ZodOptional<z.ZodString>;
                }, z.core.$loose>>;
                resolutions: z.ZodOptional<z.ZodArray<z.ZodObject<{
                    "@type": z.ZodOptional<z.ZodLiteral<"AppResolution">>;
                    width: z.ZodNumber;
                    height: z.ZodNumber;
                }, z.core.$loose>>>;
                entry: z.ZodOptional<z.ZodObject<{
                    web: z.ZodOptional<z.ZodString>;
                    webgl: z.ZodOptional<z.ZodString>;
                    luna: z.ZodOptional<z.ZodString>;
                }, z.core.$loose>>;
                config: z.ZodOptional<z.ZodObject<{
                    schema: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
                    ui: z.ZodOptional<z.ZodString>;
                    metadata: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
                }, z.core.$loose>>;
                preview: z.ZodOptional<z.ZodObject<{
                    configPreview: z.ZodOptional<z.ZodString>;
                    contentPreview: z.ZodOptional<z.ZodString>;
                    posterHints: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
                }, z.core.$loose>>;
                showModal: z.ZodOptional<z.ZodString>;
                LunaApp: z.ZodOptional<z.ZodString>;
                WebApp: z.ZodOptional<z.ZodString>;
                WebGLApp: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>;
        }, z.core.$strip>;
    }, z.core.$strip>, import("@orpc/contract").MergedErrorMap<Record<never, never>, {
        BAD_REQUEST: {
            code: string;
            status: number;
            message: string;
            data: z.ZodObject<{
                '@type': z.ZodLiteral<"ErrorResponse">;
                code: z.ZodString;
                message: z.ZodString;
                detail: z.ZodString;
                timestamp: z.ZodISODateTime;
            }, z.core.$strip>;
        };
        FORBIDDEN: {
            code: string;
            status: number;
            message: string;
            data: z.ZodObject<{
                '@type': z.ZodLiteral<"ErrorResponse">;
                code: z.ZodString;
                message: z.ZodString;
                detail: z.ZodString;
                timestamp: z.ZodISODateTime;
            }, z.core.$strip>;
        };
        NOT_FOUND: {
            code: string;
            status: number;
            message: string;
            data: z.ZodObject<{
                '@type': z.ZodLiteral<"ErrorResponse">;
                code: z.ZodString;
                message: z.ZodString;
                detail: z.ZodString;
                timestamp: z.ZodISODateTime;
            }, z.core.$strip>;
        };
        CONFLICT: {
            code: string;
            status: number;
            message: string;
            data: z.ZodObject<{
                '@type': z.ZodLiteral<"ErrorResponse">;
                code: z.ZodString;
                message: z.ZodString;
                detail: z.ZodString;
                timestamp: z.ZodISODateTime;
            }, z.core.$strip>;
        };
        BAD_GATEWAY: {
            code: string;
            status: number;
            message: string;
            data: z.ZodObject<{
                '@type': z.ZodLiteral<"ErrorResponse">;
                code: z.ZodString;
                message: z.ZodString;
                detail: z.ZodString;
                timestamp: z.ZodISODateTime;
            }, z.core.$strip>;
        };
        INTERNAL: {
            code: string;
            status: number;
            message: string;
            data: z.ZodObject<{
                '@type': z.ZodLiteral<"ErrorResponse">;
                code: z.ZodString;
                message: z.ZodString;
                detail: z.ZodString;
                timestamp: z.ZodISODateTime;
            }, z.core.$strip>;
        };
        NOT_IMPLEMENTED: {
            code: string;
            status: number;
            message: string;
            data: z.ZodObject<{
                '@type': z.ZodLiteral<"ErrorResponse">;
                code: z.ZodString;
                message: z.ZodString;
                detail: z.ZodString;
                timestamp: z.ZodISODateTime;
            }, z.core.$strip>;
        };
        PAYLOAD_TOO_LARGE: {
            code: string;
            status: number;
            message: string;
            data: z.ZodObject<{
                '@type': z.ZodLiteral<"ErrorResponse">;
                code: z.ZodString;
                message: z.ZodString;
                detail: z.ZodString;
                timestamp: z.ZodISODateTime;
            }, z.core.$strip>;
        };
        RANGE_NOT_SATISFIABLE: {
            code: string;
            status: number;
            message: string;
            data: z.ZodObject<{
                '@type': z.ZodLiteral<"ErrorResponse">;
                code: z.ZodString;
                message: z.ZodString;
                detail: z.ZodString;
                timestamp: z.ZodISODateTime;
            }, z.core.$strip>;
        };
        PRECONDITION_FAILED: {
            code: string;
            status: number;
            message: string;
            data: z.ZodObject<{
                '@type': z.ZodLiteral<"ErrorResponse">;
                code: z.ZodString;
                message: z.ZodString;
                detail: z.ZodString;
                timestamp: z.ZodISODateTime;
            }, z.core.$strip>;
        };
    }>, {
        routeErrors: {
            default: string;
            byName: {
                AppStoreProxyBadRequestError: string;
                AppStoreProxyForbiddenError: string;
                AppStoreProxyNotFoundError: string;
                AppStoreProxyConflictError: string;
                AppStoreProxyBadGatewayError: string;
                AppStoreProxyNotImplementedError: string;
                AppStoreProxyPayloadTooLargeError: string;
                AppStoreProxyRangeNotSatisfiableError: string;
                AppStoreProxyPreconditionFailedError: string;
            };
            request: {
                default: string;
                byName: {
                    AppStoreProxyBadRequestError: string;
                };
            };
            response: {
                default: string;
                byName: {};
            };
        };
    } & Record<never, never>>;
    transfer: import("@orpc/contract").ContractProcedureBuilderWithInputOutput<z.ZodObject<{
        params: z.ZodObject<{
            transfer_id: z.ZodUUID;
        }, z.core.$strip>;
    }, z.core.$strip>, z.ZodObject<{
        status: z.ZodLiteral<200>;
        body: z.ZodObject<{
            "@type": z.ZodLiteral<"GetTransferResponse">;
            transfer_id: z.ZodUUID;
            status: z.ZodEnum<{
                pending: "pending";
                failed: "failed";
                in_progress: "in_progress";
                complete: "complete";
            }>;
            app_id: z.ZodNullable<z.ZodUUID>;
            version: z.ZodNullable<z.ZodString>;
        }, z.core.$strip>;
    }, z.core.$strip>, import("@orpc/contract").MergedErrorMap<Record<never, never>, {
        BAD_REQUEST: {
            code: string;
            status: number;
            message: string;
            data: z.ZodObject<{
                '@type': z.ZodLiteral<"ErrorResponse">;
                code: z.ZodString;
                message: z.ZodString;
                detail: z.ZodString;
                timestamp: z.ZodISODateTime;
            }, z.core.$strip>;
        };
        FORBIDDEN: {
            code: string;
            status: number;
            message: string;
            data: z.ZodObject<{
                '@type': z.ZodLiteral<"ErrorResponse">;
                code: z.ZodString;
                message: z.ZodString;
                detail: z.ZodString;
                timestamp: z.ZodISODateTime;
            }, z.core.$strip>;
        };
        NOT_FOUND: {
            code: string;
            status: number;
            message: string;
            data: z.ZodObject<{
                '@type': z.ZodLiteral<"ErrorResponse">;
                code: z.ZodString;
                message: z.ZodString;
                detail: z.ZodString;
                timestamp: z.ZodISODateTime;
            }, z.core.$strip>;
        };
        CONFLICT: {
            code: string;
            status: number;
            message: string;
            data: z.ZodObject<{
                '@type': z.ZodLiteral<"ErrorResponse">;
                code: z.ZodString;
                message: z.ZodString;
                detail: z.ZodString;
                timestamp: z.ZodISODateTime;
            }, z.core.$strip>;
        };
        BAD_GATEWAY: {
            code: string;
            status: number;
            message: string;
            data: z.ZodObject<{
                '@type': z.ZodLiteral<"ErrorResponse">;
                code: z.ZodString;
                message: z.ZodString;
                detail: z.ZodString;
                timestamp: z.ZodISODateTime;
            }, z.core.$strip>;
        };
        INTERNAL: {
            code: string;
            status: number;
            message: string;
            data: z.ZodObject<{
                '@type': z.ZodLiteral<"ErrorResponse">;
                code: z.ZodString;
                message: z.ZodString;
                detail: z.ZodString;
                timestamp: z.ZodISODateTime;
            }, z.core.$strip>;
        };
        NOT_IMPLEMENTED: {
            code: string;
            status: number;
            message: string;
            data: z.ZodObject<{
                '@type': z.ZodLiteral<"ErrorResponse">;
                code: z.ZodString;
                message: z.ZodString;
                detail: z.ZodString;
                timestamp: z.ZodISODateTime;
            }, z.core.$strip>;
        };
        PAYLOAD_TOO_LARGE: {
            code: string;
            status: number;
            message: string;
            data: z.ZodObject<{
                '@type': z.ZodLiteral<"ErrorResponse">;
                code: z.ZodString;
                message: z.ZodString;
                detail: z.ZodString;
                timestamp: z.ZodISODateTime;
            }, z.core.$strip>;
        };
        RANGE_NOT_SATISFIABLE: {
            code: string;
            status: number;
            message: string;
            data: z.ZodObject<{
                '@type': z.ZodLiteral<"ErrorResponse">;
                code: z.ZodString;
                message: z.ZodString;
                detail: z.ZodString;
                timestamp: z.ZodISODateTime;
            }, z.core.$strip>;
        };
        PRECONDITION_FAILED: {
            code: string;
            status: number;
            message: string;
            data: z.ZodObject<{
                '@type': z.ZodLiteral<"ErrorResponse">;
                code: z.ZodString;
                message: z.ZodString;
                detail: z.ZodString;
                timestamp: z.ZodISODateTime;
            }, z.core.$strip>;
        };
    }>, {
        routeErrors: {
            default: string;
            byName: {
                AppStoreProxyBadRequestError: string;
                AppStoreProxyForbiddenError: string;
                AppStoreProxyNotFoundError: string;
                AppStoreProxyConflictError: string;
                AppStoreProxyBadGatewayError: string;
                AppStoreProxyNotImplementedError: string;
                AppStoreProxyPayloadTooLargeError: string;
                AppStoreProxyRangeNotSatisfiableError: string;
                AppStoreProxyPreconditionFailedError: string;
            };
            request: {
                default: string;
                byName: {
                    AppStoreProxyBadRequestError: string;
                };
            };
            response: {
                default: string;
                byName: {};
            };
        };
    } & Record<never, never>>;
    consume: import("@orpc/contract").ContractProcedureBuilderWithInputOutput<z.ZodObject<{
        body: z.ZodObject<{
            "@type": z.ZodLiteral<"ConsumeLicenseBody">;
            app_id: z.ZodUUID;
            version: z.ZodString;
            files: z.ZodArray<z.ZodString>;
            canvas_id: z.ZodOptional<z.ZodString>;
            cms_lease_id: z.ZodOptional<z.ZodUUID>;
            duration_seconds: z.ZodOptional<z.ZodInt>;
        }, z.core.$strip>;
    }, z.core.$strip>, z.ZodObject<{
        status: z.ZodLiteral<200>;
        body: z.ZodObject<{
            "@type": z.ZodLiteral<"ConsumeLicenseResponse">;
            lease_id: z.ZodNullable<z.ZodUUID>;
            files: z.ZodArray<z.ZodObject<{
                "@type": z.ZodLiteral<"LicensedFileUrl">;
                path: z.ZodString;
                url: z.ZodURL;
                expires_at: z.ZodISODateTime;
            }, z.core.$strip>>;
        }, z.core.$strip>;
    }, z.core.$strip>, import("@orpc/contract").MergedErrorMap<Record<never, never>, {
        BAD_REQUEST: {
            code: string;
            status: number;
            message: string;
            data: z.ZodObject<{
                '@type': z.ZodLiteral<"ErrorResponse">;
                code: z.ZodString;
                message: z.ZodString;
                detail: z.ZodString;
                timestamp: z.ZodISODateTime;
            }, z.core.$strip>;
        };
        FORBIDDEN: {
            code: string;
            status: number;
            message: string;
            data: z.ZodObject<{
                '@type': z.ZodLiteral<"ErrorResponse">;
                code: z.ZodString;
                message: z.ZodString;
                detail: z.ZodString;
                timestamp: z.ZodISODateTime;
            }, z.core.$strip>;
        };
        NOT_FOUND: {
            code: string;
            status: number;
            message: string;
            data: z.ZodObject<{
                '@type': z.ZodLiteral<"ErrorResponse">;
                code: z.ZodString;
                message: z.ZodString;
                detail: z.ZodString;
                timestamp: z.ZodISODateTime;
            }, z.core.$strip>;
        };
        CONFLICT: {
            code: string;
            status: number;
            message: string;
            data: z.ZodObject<{
                '@type': z.ZodLiteral<"ErrorResponse">;
                code: z.ZodString;
                message: z.ZodString;
                detail: z.ZodString;
                timestamp: z.ZodISODateTime;
            }, z.core.$strip>;
        };
        BAD_GATEWAY: {
            code: string;
            status: number;
            message: string;
            data: z.ZodObject<{
                '@type': z.ZodLiteral<"ErrorResponse">;
                code: z.ZodString;
                message: z.ZodString;
                detail: z.ZodString;
                timestamp: z.ZodISODateTime;
            }, z.core.$strip>;
        };
        INTERNAL: {
            code: string;
            status: number;
            message: string;
            data: z.ZodObject<{
                '@type': z.ZodLiteral<"ErrorResponse">;
                code: z.ZodString;
                message: z.ZodString;
                detail: z.ZodString;
                timestamp: z.ZodISODateTime;
            }, z.core.$strip>;
        };
        NOT_IMPLEMENTED: {
            code: string;
            status: number;
            message: string;
            data: z.ZodObject<{
                '@type': z.ZodLiteral<"ErrorResponse">;
                code: z.ZodString;
                message: z.ZodString;
                detail: z.ZodString;
                timestamp: z.ZodISODateTime;
            }, z.core.$strip>;
        };
        PAYLOAD_TOO_LARGE: {
            code: string;
            status: number;
            message: string;
            data: z.ZodObject<{
                '@type': z.ZodLiteral<"ErrorResponse">;
                code: z.ZodString;
                message: z.ZodString;
                detail: z.ZodString;
                timestamp: z.ZodISODateTime;
            }, z.core.$strip>;
        };
        RANGE_NOT_SATISFIABLE: {
            code: string;
            status: number;
            message: string;
            data: z.ZodObject<{
                '@type': z.ZodLiteral<"ErrorResponse">;
                code: z.ZodString;
                message: z.ZodString;
                detail: z.ZodString;
                timestamp: z.ZodISODateTime;
            }, z.core.$strip>;
        };
        PRECONDITION_FAILED: {
            code: string;
            status: number;
            message: string;
            data: z.ZodObject<{
                '@type': z.ZodLiteral<"ErrorResponse">;
                code: z.ZodString;
                message: z.ZodString;
                detail: z.ZodString;
                timestamp: z.ZodISODateTime;
            }, z.core.$strip>;
        };
    }>, {
        routeErrors: {
            default: string;
            byName: {
                AppStoreProxyBadRequestError: string;
                AppStoreProxyForbiddenError: string;
                AppStoreProxyNotFoundError: string;
                AppStoreProxyConflictError: string;
                AppStoreProxyBadGatewayError: string;
                AppStoreProxyNotImplementedError: string;
                AppStoreProxyPayloadTooLargeError: string;
                AppStoreProxyRangeNotSatisfiableError: string;
                AppStoreProxyPreconditionFailedError: string;
            };
            request: {
                default: string;
                byName: {
                    AppStoreProxyBadRequestError: string;
                };
            };
            response: {
                default: string;
                byName: {};
            };
        };
    } & Record<never, never>>;
    createCmsLease: import("@orpc/contract").ContractProcedureBuilderWithInputOutput<z.ZodObject<{
        body: z.ZodObject<{
            "@type": z.ZodLiteral<"CreateCmsLeaseBody">;
        }, z.core.$strip>;
    }, z.core.$strip>, z.ZodObject<{
        status: z.ZodLiteral<200>;
        body: z.ZodObject<{
            "@type": z.ZodLiteral<"CreateCmsLeaseResponse">;
            lease_id: z.ZodUUID;
            expires_at: z.ZodISODateTime;
        }, z.core.$strip>;
    }, z.core.$strip>, import("@orpc/contract").MergedErrorMap<Record<never, never>, {
        BAD_REQUEST: {
            code: string;
            status: number;
            message: string;
            data: z.ZodObject<{
                '@type': z.ZodLiteral<"ErrorResponse">;
                code: z.ZodString;
                message: z.ZodString;
                detail: z.ZodString;
                timestamp: z.ZodISODateTime;
            }, z.core.$strip>;
        };
        FORBIDDEN: {
            code: string;
            status: number;
            message: string;
            data: z.ZodObject<{
                '@type': z.ZodLiteral<"ErrorResponse">;
                code: z.ZodString;
                message: z.ZodString;
                detail: z.ZodString;
                timestamp: z.ZodISODateTime;
            }, z.core.$strip>;
        };
        NOT_FOUND: {
            code: string;
            status: number;
            message: string;
            data: z.ZodObject<{
                '@type': z.ZodLiteral<"ErrorResponse">;
                code: z.ZodString;
                message: z.ZodString;
                detail: z.ZodString;
                timestamp: z.ZodISODateTime;
            }, z.core.$strip>;
        };
        CONFLICT: {
            code: string;
            status: number;
            message: string;
            data: z.ZodObject<{
                '@type': z.ZodLiteral<"ErrorResponse">;
                code: z.ZodString;
                message: z.ZodString;
                detail: z.ZodString;
                timestamp: z.ZodISODateTime;
            }, z.core.$strip>;
        };
        BAD_GATEWAY: {
            code: string;
            status: number;
            message: string;
            data: z.ZodObject<{
                '@type': z.ZodLiteral<"ErrorResponse">;
                code: z.ZodString;
                message: z.ZodString;
                detail: z.ZodString;
                timestamp: z.ZodISODateTime;
            }, z.core.$strip>;
        };
        INTERNAL: {
            code: string;
            status: number;
            message: string;
            data: z.ZodObject<{
                '@type': z.ZodLiteral<"ErrorResponse">;
                code: z.ZodString;
                message: z.ZodString;
                detail: z.ZodString;
                timestamp: z.ZodISODateTime;
            }, z.core.$strip>;
        };
        NOT_IMPLEMENTED: {
            code: string;
            status: number;
            message: string;
            data: z.ZodObject<{
                '@type': z.ZodLiteral<"ErrorResponse">;
                code: z.ZodString;
                message: z.ZodString;
                detail: z.ZodString;
                timestamp: z.ZodISODateTime;
            }, z.core.$strip>;
        };
        PAYLOAD_TOO_LARGE: {
            code: string;
            status: number;
            message: string;
            data: z.ZodObject<{
                '@type': z.ZodLiteral<"ErrorResponse">;
                code: z.ZodString;
                message: z.ZodString;
                detail: z.ZodString;
                timestamp: z.ZodISODateTime;
            }, z.core.$strip>;
        };
        RANGE_NOT_SATISFIABLE: {
            code: string;
            status: number;
            message: string;
            data: z.ZodObject<{
                '@type': z.ZodLiteral<"ErrorResponse">;
                code: z.ZodString;
                message: z.ZodString;
                detail: z.ZodString;
                timestamp: z.ZodISODateTime;
            }, z.core.$strip>;
        };
        PRECONDITION_FAILED: {
            code: string;
            status: number;
            message: string;
            data: z.ZodObject<{
                '@type': z.ZodLiteral<"ErrorResponse">;
                code: z.ZodString;
                message: z.ZodString;
                detail: z.ZodString;
                timestamp: z.ZodISODateTime;
            }, z.core.$strip>;
        };
    }>, {
        routeErrors: {
            default: string;
            byName: {
                AppStoreProxyBadRequestError: string;
                AppStoreProxyForbiddenError: string;
                AppStoreProxyNotFoundError: string;
                AppStoreProxyConflictError: string;
                AppStoreProxyBadGatewayError: string;
                AppStoreProxyNotImplementedError: string;
                AppStoreProxyPayloadTooLargeError: string;
                AppStoreProxyRangeNotSatisfiableError: string;
                AppStoreProxyPreconditionFailedError: string;
            };
            request: {
                default: string;
                byName: {
                    AppStoreProxyBadRequestError: string;
                };
            };
            response: {
                default: string;
                byName: {};
            };
        };
    } & Record<never, never>>;
    storeDownloadAudit: import("@orpc/contract").ContractProcedureBuilderWithInputOutput<z.ZodObject<{
        params: z.ZodObject<{
            transfer_id: z.ZodUUID;
        }, z.core.$strip>;
        body: z.ZodObject<{
            "@type": z.ZodLiteral<"StoreDownloadAuditBody">;
            attempt_id: z.ZodUUID;
            worker_id: z.ZodString;
            event: z.ZodEnum<{
                success: "success";
                started: "started";
                failure: "failure";
            }>;
            app_id: z.ZodUUID;
            version: z.ZodString;
        }, z.core.$strip>;
    }, z.core.$strip>, z.ZodObject<{
        status: z.ZodLiteral<200>;
        body: z.ZodObject<{
            "@type": z.ZodLiteral<"StoreDownloadAuditResponse">;
        }, z.core.$strip>;
    }, z.core.$strip>, import("@orpc/contract").MergedErrorMap<Record<never, never>, {
        BAD_REQUEST: {
            code: string;
            status: number;
            message: string;
            data: z.ZodObject<{
                '@type': z.ZodLiteral<"ErrorResponse">;
                code: z.ZodString;
                message: z.ZodString;
                detail: z.ZodString;
                timestamp: z.ZodISODateTime;
            }, z.core.$strip>;
        };
        FORBIDDEN: {
            code: string;
            status: number;
            message: string;
            data: z.ZodObject<{
                '@type': z.ZodLiteral<"ErrorResponse">;
                code: z.ZodString;
                message: z.ZodString;
                detail: z.ZodString;
                timestamp: z.ZodISODateTime;
            }, z.core.$strip>;
        };
        NOT_FOUND: {
            code: string;
            status: number;
            message: string;
            data: z.ZodObject<{
                '@type': z.ZodLiteral<"ErrorResponse">;
                code: z.ZodString;
                message: z.ZodString;
                detail: z.ZodString;
                timestamp: z.ZodISODateTime;
            }, z.core.$strip>;
        };
        CONFLICT: {
            code: string;
            status: number;
            message: string;
            data: z.ZodObject<{
                '@type': z.ZodLiteral<"ErrorResponse">;
                code: z.ZodString;
                message: z.ZodString;
                detail: z.ZodString;
                timestamp: z.ZodISODateTime;
            }, z.core.$strip>;
        };
        BAD_GATEWAY: {
            code: string;
            status: number;
            message: string;
            data: z.ZodObject<{
                '@type': z.ZodLiteral<"ErrorResponse">;
                code: z.ZodString;
                message: z.ZodString;
                detail: z.ZodString;
                timestamp: z.ZodISODateTime;
            }, z.core.$strip>;
        };
        INTERNAL: {
            code: string;
            status: number;
            message: string;
            data: z.ZodObject<{
                '@type': z.ZodLiteral<"ErrorResponse">;
                code: z.ZodString;
                message: z.ZodString;
                detail: z.ZodString;
                timestamp: z.ZodISODateTime;
            }, z.core.$strip>;
        };
        NOT_IMPLEMENTED: {
            code: string;
            status: number;
            message: string;
            data: z.ZodObject<{
                '@type': z.ZodLiteral<"ErrorResponse">;
                code: z.ZodString;
                message: z.ZodString;
                detail: z.ZodString;
                timestamp: z.ZodISODateTime;
            }, z.core.$strip>;
        };
        PAYLOAD_TOO_LARGE: {
            code: string;
            status: number;
            message: string;
            data: z.ZodObject<{
                '@type': z.ZodLiteral<"ErrorResponse">;
                code: z.ZodString;
                message: z.ZodString;
                detail: z.ZodString;
                timestamp: z.ZodISODateTime;
            }, z.core.$strip>;
        };
        RANGE_NOT_SATISFIABLE: {
            code: string;
            status: number;
            message: string;
            data: z.ZodObject<{
                '@type': z.ZodLiteral<"ErrorResponse">;
                code: z.ZodString;
                message: z.ZodString;
                detail: z.ZodString;
                timestamp: z.ZodISODateTime;
            }, z.core.$strip>;
        };
        PRECONDITION_FAILED: {
            code: string;
            status: number;
            message: string;
            data: z.ZodObject<{
                '@type': z.ZodLiteral<"ErrorResponse">;
                code: z.ZodString;
                message: z.ZodString;
                detail: z.ZodString;
                timestamp: z.ZodISODateTime;
            }, z.core.$strip>;
        };
    }>, {
        routeErrors: {
            default: string;
            byName: {
                AppStoreProxyBadRequestError: string;
                AppStoreProxyForbiddenError: string;
                AppStoreProxyNotFoundError: string;
                AppStoreProxyConflictError: string;
                AppStoreProxyBadGatewayError: string;
                AppStoreProxyNotImplementedError: string;
                AppStoreProxyPayloadTooLargeError: string;
                AppStoreProxyRangeNotSatisfiableError: string;
                AppStoreProxyPreconditionFailedError: string;
            };
            request: {
                default: string;
                byName: {
                    AppStoreProxyBadRequestError: string;
                };
            };
            response: {
                default: string;
                byName: {};
            };
        };
    } & Record<never, never>>;
    suggest: import("@orpc/contract").ContractProcedureBuilderWithInputOutput<z.ZodObject<{
        query: z.ZodObject<{
            q: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>;
    }, z.core.$strip>, z.ZodObject<{
        status: z.ZodLiteral<200>;
        body: z.ZodObject<{
            "@type": z.ZodLiteral<"GetAppSuggestionsResponse">;
            c: z.ZodString;
            s: z.ZodArray<z.ZodString>;
        }, z.core.$strip>;
    }, z.core.$strip>, import("@orpc/contract").MergedErrorMap<Record<never, never>, {
        BAD_REQUEST: {
            code: string;
            status: number;
            message: string;
            data: z.ZodObject<{
                '@type': z.ZodLiteral<"ErrorResponse">;
                code: z.ZodString;
                message: z.ZodString;
                detail: z.ZodString;
                timestamp: z.ZodISODateTime;
            }, z.core.$strip>;
        };
        FORBIDDEN: {
            code: string;
            status: number;
            message: string;
            data: z.ZodObject<{
                '@type': z.ZodLiteral<"ErrorResponse">;
                code: z.ZodString;
                message: z.ZodString;
                detail: z.ZodString;
                timestamp: z.ZodISODateTime;
            }, z.core.$strip>;
        };
        NOT_FOUND: {
            code: string;
            status: number;
            message: string;
            data: z.ZodObject<{
                '@type': z.ZodLiteral<"ErrorResponse">;
                code: z.ZodString;
                message: z.ZodString;
                detail: z.ZodString;
                timestamp: z.ZodISODateTime;
            }, z.core.$strip>;
        };
        CONFLICT: {
            code: string;
            status: number;
            message: string;
            data: z.ZodObject<{
                '@type': z.ZodLiteral<"ErrorResponse">;
                code: z.ZodString;
                message: z.ZodString;
                detail: z.ZodString;
                timestamp: z.ZodISODateTime;
            }, z.core.$strip>;
        };
        BAD_GATEWAY: {
            code: string;
            status: number;
            message: string;
            data: z.ZodObject<{
                '@type': z.ZodLiteral<"ErrorResponse">;
                code: z.ZodString;
                message: z.ZodString;
                detail: z.ZodString;
                timestamp: z.ZodISODateTime;
            }, z.core.$strip>;
        };
        INTERNAL: {
            code: string;
            status: number;
            message: string;
            data: z.ZodObject<{
                '@type': z.ZodLiteral<"ErrorResponse">;
                code: z.ZodString;
                message: z.ZodString;
                detail: z.ZodString;
                timestamp: z.ZodISODateTime;
            }, z.core.$strip>;
        };
        NOT_IMPLEMENTED: {
            code: string;
            status: number;
            message: string;
            data: z.ZodObject<{
                '@type': z.ZodLiteral<"ErrorResponse">;
                code: z.ZodString;
                message: z.ZodString;
                detail: z.ZodString;
                timestamp: z.ZodISODateTime;
            }, z.core.$strip>;
        };
        PAYLOAD_TOO_LARGE: {
            code: string;
            status: number;
            message: string;
            data: z.ZodObject<{
                '@type': z.ZodLiteral<"ErrorResponse">;
                code: z.ZodString;
                message: z.ZodString;
                detail: z.ZodString;
                timestamp: z.ZodISODateTime;
            }, z.core.$strip>;
        };
        RANGE_NOT_SATISFIABLE: {
            code: string;
            status: number;
            message: string;
            data: z.ZodObject<{
                '@type': z.ZodLiteral<"ErrorResponse">;
                code: z.ZodString;
                message: z.ZodString;
                detail: z.ZodString;
                timestamp: z.ZodISODateTime;
            }, z.core.$strip>;
        };
        PRECONDITION_FAILED: {
            code: string;
            status: number;
            message: string;
            data: z.ZodObject<{
                '@type': z.ZodLiteral<"ErrorResponse">;
                code: z.ZodString;
                message: z.ZodString;
                detail: z.ZodString;
                timestamp: z.ZodISODateTime;
            }, z.core.$strip>;
        };
    }>, {
        routeErrors: {
            default: string;
            byName: {
                AppStoreProxyBadRequestError: string;
                AppStoreProxyForbiddenError: string;
                AppStoreProxyNotFoundError: string;
                AppStoreProxyConflictError: string;
                AppStoreProxyBadGatewayError: string;
                AppStoreProxyNotImplementedError: string;
                AppStoreProxyPayloadTooLargeError: string;
                AppStoreProxyRangeNotSatisfiableError: string;
                AppStoreProxyPreconditionFailedError: string;
            };
            request: {
                default: string;
                byName: {
                    AppStoreProxyBadRequestError: string;
                };
            };
            response: {
                default: string;
                byName: {};
            };
        };
    } & Record<never, never>>;
};
//# sourceMappingURL=app-store-proxy.d.ts.map