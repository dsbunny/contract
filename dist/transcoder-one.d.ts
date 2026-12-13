import * as z from 'zod';
export declare const transcoderOneContracts: {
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
    getJobs: import("@orpc/contract").ContractProcedureBuilderWithInputOutput<z.ZodObject<{
        query: z.ZodObject<{
            job_id: z.ZodOptional<z.ZodArray<z.ZodString>>;
        }, z.core.$strip>;
    }, z.core.$strip>, z.ZodObject<{
        status: z.ZodLiteral<200 | 202>;
        body: z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
            '@type': z.ZodLiteral<"GetJobStatusErrorResponse">;
            job_id: z.ZodUUID;
            status: z.ZodLiteral<"error">;
            error: z.ZodString;
        }, z.core.$strip>, z.ZodObject<{
            '@type': z.ZodLiteral<"GetJobStatusFailedResponse">;
            job_id: z.ZodUUID;
            status: z.ZodLiteral<"failed">;
            error_code: z.ZodString;
            error_message: z.ZodString;
        }, z.core.$strip>, z.ZodObject<{
            '@type': z.ZodLiteral<"GetJobStatusSucceededResponse">;
            job_id: z.ZodUUID;
            status: z.ZodLiteral<"succeeded">;
            progress: z.ZodLiteral<100>;
            metadata: z.ZodUnion<readonly [z.ZodObject<{
                file: z.ZodObject<{
                    "@type": z.ZodLiteral<"FileStatAndChecksums">;
                    s3_filename: z.ZodString;
                    content_type: z.ZodString;
                    size: z.ZodNumber;
                    mtime: z.ZodString;
                    md5: z.ZodString;
                    sha256: z.ZodString;
                    s3_uri: z.ZodString;
                    s3_version_id: z.ZodString;
                    s3_etag: z.ZodString;
                    s3_parts: z.ZodArray<z.ZodObject<{
                        "@type": z.ZodLiteral<"S3Part">;
                        part_number: z.ZodNumber;
                        etag: z.ZodString;
                        size: z.ZodNumber;
                    }, z.core.$strip>>;
                }, z.core.$strip>;
                tags: z.ZodOptional<z.ZodArray<z.ZodString>>;
                "@type": z.ZodLiteral<"MetadataMetadata">;
                timings: z.ZodObject<{
                    "@type": z.ZodLiteral<"MetadataTimings">;
                    metadata_http_duration: z.ZodNumber;
                }, z.core.$strip>;
            }, z.core.$strip>, z.ZodDiscriminatedUnion<[z.ZodObject<{
                "@type": z.ZodLiteral<"PosterMetadata">;
                poster: z.ZodArray<z.ZodObject<{
                    file: z.ZodObject<{
                        "@type": z.ZodLiteral<"FileStatAndChecksums">;
                        s3_filename: z.ZodString;
                        content_type: z.ZodString;
                        size: z.ZodNumber;
                        mtime: z.ZodString;
                        md5: z.ZodString;
                        sha256: z.ZodString;
                        s3_uri: z.ZodString;
                        s3_version_id: z.ZodString;
                        s3_etag: z.ZodString;
                        s3_parts: z.ZodArray<z.ZodObject<{
                            "@type": z.ZodLiteral<"S3Part">;
                            part_number: z.ZodNumber;
                            etag: z.ZodString;
                            size: z.ZodNumber;
                        }, z.core.$strip>>;
                    }, z.core.$strip>;
                    tags: z.ZodOptional<z.ZodArray<z.ZodString>>;
                    "@type": z.ZodLiteral<"PosterMetadataEntry">;
                    quality: z.ZodEnum<{
                        medium: "medium";
                        high: "high";
                        sample: "sample";
                    }>;
                    width: z.ZodNumber;
                    height: z.ZodNumber;
                    blurhash: z.ZodOptional<z.ZodString>;
                    timings: z.ZodObject<{
                        "@type": z.ZodLiteral<"PosterTimings">;
                        poster_canvas_duration: z.ZodOptional<z.ZodNumber>;
                        poster_ffmpeg_duration: z.ZodOptional<z.ZodNumber>;
                        poster_avifenc_duration: z.ZodOptional<z.ZodNumber>;
                        poster_sharp_duration: z.ZodOptional<z.ZodNumber>;
                        poster_ck_duration: z.ZodNumber;
                        poster_http_duration: z.ZodNumber;
                    }, z.core.$strip>;
                }, z.core.$strip>>;
            }, z.core.$strip>, z.ZodObject<{
                "@type": z.ZodLiteral<"AnimatedPosterMetadata">;
                poster: z.ZodObject<{
                    file: z.ZodObject<{
                        "@type": z.ZodLiteral<"FileStatAndChecksums">;
                        s3_filename: z.ZodString;
                        content_type: z.ZodString;
                        size: z.ZodNumber;
                        mtime: z.ZodString;
                        md5: z.ZodString;
                        sha256: z.ZodString;
                        s3_uri: z.ZodString;
                        s3_version_id: z.ZodString;
                        s3_etag: z.ZodString;
                        s3_parts: z.ZodArray<z.ZodObject<{
                            "@type": z.ZodLiteral<"S3Part">;
                            part_number: z.ZodNumber;
                            etag: z.ZodString;
                            size: z.ZodNumber;
                        }, z.core.$strip>>;
                    }, z.core.$strip>;
                    tags: z.ZodOptional<z.ZodArray<z.ZodString>>;
                    "@type": z.ZodLiteral<"AnimatedPosterMetadataEntry">;
                    width: z.ZodNumber;
                    height: z.ZodNumber;
                    timings: z.ZodObject<{
                        "@type": z.ZodLiteral<"AnimatedPosterTimings">;
                        animated_poster_ffmpeg_duration: z.ZodNumber;
                        animated_poster_ck_duration: z.ZodNumber;
                        animated_poster_http_duration: z.ZodNumber;
                    }, z.core.$strip>;
                }, z.core.$strip>;
            }, z.core.$strip>, z.ZodObject<{
                "@type": z.ZodLiteral<"PosterSeriesMetadata">;
                series: z.ZodArray<z.ZodObject<{
                    file: z.ZodObject<{
                        "@type": z.ZodLiteral<"FileStatAndChecksums">;
                        s3_filename: z.ZodString;
                        content_type: z.ZodString;
                        size: z.ZodNumber;
                        mtime: z.ZodString;
                        md5: z.ZodString;
                        sha256: z.ZodString;
                        s3_uri: z.ZodString;
                        s3_version_id: z.ZodString;
                        s3_etag: z.ZodString;
                        s3_parts: z.ZodArray<z.ZodObject<{
                            "@type": z.ZodLiteral<"S3Part">;
                            part_number: z.ZodNumber;
                            etag: z.ZodString;
                            size: z.ZodNumber;
                        }, z.core.$strip>>;
                    }, z.core.$strip>;
                    tags: z.ZodOptional<z.ZodArray<z.ZodString>>;
                    "@type": z.ZodLiteral<"PosterSeriesMetadataEntry">;
                    index: z.ZodNumber;
                    quality: z.ZodEnum<{
                        medium: "medium";
                        high: "high";
                        sample: "sample";
                    }>;
                    width: z.ZodNumber;
                    height: z.ZodNumber;
                    blurhash: z.ZodOptional<z.ZodString>;
                    timings: z.ZodObject<{
                        "@type": z.ZodLiteral<"PosterSeriesTimings">;
                        poster_series_ffmpeg_duration: z.ZodNumber;
                        poster_series_avifenc_duration: z.ZodOptional<z.ZodNumber>;
                        poster_series_sharp_duration: z.ZodOptional<z.ZodNumber>;
                        poster_series_ck_duration: z.ZodNumber;
                        poster_series_http_duration: z.ZodNumber;
                    }, z.core.$strip>;
                }, z.core.$strip>>;
            }, z.core.$strip>, z.ZodObject<{
                file: z.ZodObject<{
                    "@type": z.ZodLiteral<"FileStatAndChecksums">;
                    s3_filename: z.ZodString;
                    content_type: z.ZodString;
                    size: z.ZodNumber;
                    mtime: z.ZodString;
                    md5: z.ZodString;
                    sha256: z.ZodString;
                    s3_uri: z.ZodString;
                    s3_version_id: z.ZodString;
                    s3_etag: z.ZodString;
                    s3_parts: z.ZodArray<z.ZodObject<{
                        "@type": z.ZodLiteral<"S3Part">;
                        part_number: z.ZodNumber;
                        etag: z.ZodString;
                        size: z.ZodNumber;
                    }, z.core.$strip>>;
                }, z.core.$strip>;
                tags: z.ZodOptional<z.ZodArray<z.ZodString>>;
                "@type": z.ZodLiteral<"TileSeriesMetadataMetadata">;
                timings: z.ZodObject<{
                    "@type": z.ZodLiteral<"MetadataTimings">;
                    metadata_http_duration: z.ZodNumber;
                }, z.core.$strip>;
            }, z.core.$strip>, z.ZodObject<{
                "@type": z.ZodLiteral<"PrevueMetadata">;
                prevue: z.ZodObject<{
                    file: z.ZodObject<{
                        "@type": z.ZodLiteral<"FileStatAndChecksums">;
                        s3_filename: z.ZodString;
                        content_type: z.ZodString;
                        size: z.ZodNumber;
                        mtime: z.ZodString;
                        md5: z.ZodString;
                        sha256: z.ZodString;
                        s3_uri: z.ZodString;
                        s3_version_id: z.ZodString;
                        s3_etag: z.ZodString;
                        s3_parts: z.ZodArray<z.ZodObject<{
                            "@type": z.ZodLiteral<"S3Part">;
                            part_number: z.ZodNumber;
                            etag: z.ZodString;
                            size: z.ZodNumber;
                        }, z.core.$strip>>;
                    }, z.core.$strip>;
                    tags: z.ZodOptional<z.ZodArray<z.ZodString>>;
                    "@type": z.ZodLiteral<"PrevueMetadataEntry">;
                    width: z.ZodNumber;
                    height: z.ZodNumber;
                    timings: z.ZodObject<{
                        "@type": z.ZodLiteral<"PrevueTimings">;
                        prevue_ffmpeg_duration: z.ZodNumber;
                        prevue_ck_duration: z.ZodNumber;
                        prevue_http_duration: z.ZodNumber;
                    }, z.core.$strip>;
                }, z.core.$strip>;
            }, z.core.$strip>], "@type">]>;
        }, z.core.$strip>, z.ZodObject<{
            '@type': z.ZodLiteral<"GetJobStatusRejectedResponse">;
            job_id: z.ZodUUID;
            status: z.ZodLiteral<"rejected">;
            reason: z.ZodString;
            issues: z.ZodOptional<z.ZodArray<z.ZodAny>>;
            metadata: z.ZodOptional<z.ZodObject<{
                file: z.ZodObject<{
                    "@type": z.ZodLiteral<"FileStatAndChecksums">;
                    s3_filename: z.ZodString;
                    content_type: z.ZodString;
                    size: z.ZodNumber;
                    mtime: z.ZodString;
                    md5: z.ZodString;
                    sha256: z.ZodString;
                    s3_uri: z.ZodString;
                    s3_version_id: z.ZodString;
                    s3_etag: z.ZodString;
                    s3_parts: z.ZodArray<z.ZodObject<{
                        "@type": z.ZodLiteral<"S3Part">;
                        part_number: z.ZodNumber;
                        etag: z.ZodString;
                        size: z.ZodNumber;
                    }, z.core.$strip>>;
                }, z.core.$strip>;
                timings: z.ZodObject<{
                    "@type": z.ZodLiteral<"FileTimings">;
                    file_http_duration: z.ZodNumber;
                    file_ck_duration: z.ZodNumber;
                }, z.core.$strip>;
                tags: z.ZodOptional<z.ZodArray<z.ZodString>>;
                "@type": z.ZodLiteral<"RejectedMetadata">;
                error_text: z.ZodString;
            }, z.core.$strip>>;
        }, z.core.$strip>, z.ZodObject<{
            '@type': z.ZodLiteral<"GetJobStatusCreatedResponse">;
            job_id: z.ZodUUID;
            status: z.ZodLiteral<"created">;
            progress: z.ZodOptional<z.ZodObject<{
                "@type": z.ZodLiteral<"TranscodeProgress">;
                length_computable: z.ZodBoolean;
                loaded: z.ZodNumber;
                total: z.ZodNullable<z.ZodNumber>;
            }, z.core.$strip>>;
        }, z.core.$strip>]>>;
    }, z.core.$strip>, import("@orpc/contract").MergedErrorMap<Record<never, never>, {
        [k: string]: {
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
                [k: string]: string;
            };
            response: {
                default: string;
                byName: {
                    [x: string]: string;
                };
            };
        };
    } & Record<never, never>>;
    createFile: import("@orpc/contract").ContractProcedureBuilderWithInputOutput<z.ZodObject<{
        body: z.ZodObject<{
            '@type': z.ZodLiteral<"CreateTranscodeFileRequest">;
            file_request: z.ZodDiscriminatedUnion<[z.ZodObject<{
                reference_id: z.ZodString;
                input: z.ZodObject<{
                    "@type": z.ZodLiteral<"TranscoderOneInput">;
                    url: z.ZodURL;
                    expires: z.ZodISODateTime;
                    s3_uri: z.ZodString;
                    s3_etag: z.ZodString;
                    s3_parts: z.ZodArray<z.ZodObject<{
                        "@type": z.ZodLiteral<"S3Part">;
                        part_number: z.ZodNumber;
                        etag: z.ZodString;
                        size: z.ZodNumber;
                    }, z.core.$strip>>;
                    s3_filename: z.ZodString;
                    content_type: z.ZodString;
                    content_length: z.ZodNumber;
                }, z.core.$strip>;
                client_request_token: z.ZodOptional<z.ZodString>;
                "@type": z.ZodLiteral<"TranscodeMetadataRequest">;
                output: z.ZodObject<{
                    "@type": z.ZodLiteral<"TranscoderOneMetadataOutput">;
                    metadata: z.ZodObject<{
                        "@type": z.ZodLiteral<"S3Target">;
                        content_type: z.ZodString;
                        s3_uri: z.ZodString;
                        s3_filename: z.ZodString;
                        head_object_url: z.ZodURL;
                        put_object_url: z.ZodURL;
                        create_multipart_upload_url: z.ZodOptional<z.ZodURL>;
                    }, z.core.$strip>;
                }, z.core.$strip>;
            }, z.core.$strip>, z.ZodObject<{
                reference_id: z.ZodString;
                input: z.ZodObject<{
                    "@type": z.ZodLiteral<"TranscoderOneInput">;
                    url: z.ZodURL;
                    expires: z.ZodISODateTime;
                    s3_uri: z.ZodString;
                    s3_etag: z.ZodString;
                    s3_parts: z.ZodArray<z.ZodObject<{
                        "@type": z.ZodLiteral<"S3Part">;
                        part_number: z.ZodNumber;
                        etag: z.ZodString;
                        size: z.ZodNumber;
                    }, z.core.$strip>>;
                    s3_filename: z.ZodString;
                    content_type: z.ZodString;
                    content_length: z.ZodNumber;
                }, z.core.$strip>;
                client_request_token: z.ZodOptional<z.ZodString>;
                "@type": z.ZodLiteral<"TranscodePosterRequest">;
                output: z.ZodObject<{
                    "@type": z.ZodLiteral<"TranscoderOnePosterOutput">;
                    poster: z.ZodArray<z.ZodObject<{
                        "@type": z.ZodLiteral<"OnePosterOutput">;
                        quality: z.ZodEnum<{
                            medium: "medium";
                            high: "high";
                            sample: "sample";
                        }>;
                        poster: z.ZodObject<{
                            "@type": z.ZodLiteral<"S3Target">;
                            content_type: z.ZodString;
                            s3_uri: z.ZodString;
                            s3_filename: z.ZodString;
                            head_object_url: z.ZodURL;
                            put_object_url: z.ZodURL;
                            create_multipart_upload_url: z.ZodOptional<z.ZodURL>;
                        }, z.core.$strip>;
                    }, z.core.$strip>>;
                }, z.core.$strip>;
            }, z.core.$strip>], "@type">;
        }, z.core.$strip>;
    }, z.core.$strip>, z.ZodObject<{
        status: z.ZodLiteral<200 | 202>;
        body: z.ZodObject<{
            job_id: z.ZodUUID;
            reference_id: z.ZodString;
            timestamp: z.ZodISODateTime;
            '@type': z.ZodLiteral<"CreateTranscodeResponse">;
        }, z.core.$strip>;
    }, z.core.$strip>, import("@orpc/contract").MergedErrorMap<Record<never, never>, {
        [k: string]: {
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
                [k: string]: string;
            };
            response: {
                default: string;
                byName: {
                    [x: string]: string;
                };
            };
        };
    } & Record<never, never>>;
    createImage: import("@orpc/contract").ContractProcedureBuilderWithInputOutput<z.ZodObject<{
        body: z.ZodObject<{
            '@type': z.ZodLiteral<"CreateTranscodeImageRequest">;
            image_request: z.ZodDiscriminatedUnion<[z.ZodObject<{
                reference_id: z.ZodString;
                input: z.ZodObject<{
                    "@type": z.ZodLiteral<"TranscoderOneInput">;
                    url: z.ZodURL;
                    expires: z.ZodISODateTime;
                    s3_uri: z.ZodString;
                    s3_etag: z.ZodString;
                    s3_parts: z.ZodArray<z.ZodObject<{
                        "@type": z.ZodLiteral<"S3Part">;
                        part_number: z.ZodNumber;
                        etag: z.ZodString;
                        size: z.ZodNumber;
                    }, z.core.$strip>>;
                    s3_filename: z.ZodString;
                    content_type: z.ZodString;
                    content_length: z.ZodNumber;
                }, z.core.$strip>;
                client_request_token: z.ZodOptional<z.ZodString>;
                "@type": z.ZodLiteral<"TranscodeMetadataRequest">;
                output: z.ZodObject<{
                    "@type": z.ZodLiteral<"TranscoderOneMetadataOutput">;
                    metadata: z.ZodObject<{
                        "@type": z.ZodLiteral<"S3Target">;
                        content_type: z.ZodString;
                        s3_uri: z.ZodString;
                        s3_filename: z.ZodString;
                        head_object_url: z.ZodURL;
                        put_object_url: z.ZodURL;
                        create_multipart_upload_url: z.ZodOptional<z.ZodURL>;
                    }, z.core.$strip>;
                }, z.core.$strip>;
            }, z.core.$strip>, z.ZodObject<{
                reference_id: z.ZodString;
                input: z.ZodObject<{
                    "@type": z.ZodLiteral<"TranscoderOneInput">;
                    url: z.ZodURL;
                    expires: z.ZodISODateTime;
                    s3_uri: z.ZodString;
                    s3_etag: z.ZodString;
                    s3_parts: z.ZodArray<z.ZodObject<{
                        "@type": z.ZodLiteral<"S3Part">;
                        part_number: z.ZodNumber;
                        etag: z.ZodString;
                        size: z.ZodNumber;
                    }, z.core.$strip>>;
                    s3_filename: z.ZodString;
                    content_type: z.ZodString;
                    content_length: z.ZodNumber;
                }, z.core.$strip>;
                client_request_token: z.ZodOptional<z.ZodString>;
                "@type": z.ZodLiteral<"TranscodePosterRequest">;
                output: z.ZodObject<{
                    "@type": z.ZodLiteral<"TranscoderOnePosterOutput">;
                    poster: z.ZodArray<z.ZodObject<{
                        "@type": z.ZodLiteral<"OnePosterOutput">;
                        quality: z.ZodEnum<{
                            medium: "medium";
                            high: "high";
                            sample: "sample";
                        }>;
                        poster: z.ZodObject<{
                            "@type": z.ZodLiteral<"S3Target">;
                            content_type: z.ZodString;
                            s3_uri: z.ZodString;
                            s3_filename: z.ZodString;
                            head_object_url: z.ZodURL;
                            put_object_url: z.ZodURL;
                            create_multipart_upload_url: z.ZodOptional<z.ZodURL>;
                        }, z.core.$strip>;
                    }, z.core.$strip>>;
                }, z.core.$strip>;
            }, z.core.$strip>], "@type">;
        }, z.core.$strip>;
    }, z.core.$strip>, z.ZodObject<{
        status: z.ZodLiteral<200 | 202>;
        body: z.ZodObject<{
            job_id: z.ZodUUID;
            reference_id: z.ZodString;
            timestamp: z.ZodISODateTime;
            '@type': z.ZodLiteral<"CreateTranscodeResponse">;
        }, z.core.$strip>;
    }, z.core.$strip>, import("@orpc/contract").MergedErrorMap<Record<never, never>, {
        [k: string]: {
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
                [k: string]: string;
            };
            response: {
                default: string;
                byName: {
                    [x: string]: string;
                };
            };
        };
    } & Record<never, never>>;
    createTexture: import("@orpc/contract").ContractProcedureBuilderWithInputOutput<z.ZodObject<{
        body: z.ZodObject<{
            '@type': z.ZodLiteral<"CreateTranscodeTextureRequest">;
            texture_request: z.ZodDiscriminatedUnion<[z.ZodObject<{
                reference_id: z.ZodString;
                input: z.ZodObject<{
                    "@type": z.ZodLiteral<"TranscoderOneInput">;
                    url: z.ZodURL;
                    expires: z.ZodISODateTime;
                    s3_uri: z.ZodString;
                    s3_etag: z.ZodString;
                    s3_parts: z.ZodArray<z.ZodObject<{
                        "@type": z.ZodLiteral<"S3Part">;
                        part_number: z.ZodNumber;
                        etag: z.ZodString;
                        size: z.ZodNumber;
                    }, z.core.$strip>>;
                    s3_filename: z.ZodString;
                    content_type: z.ZodString;
                    content_length: z.ZodNumber;
                }, z.core.$strip>;
                client_request_token: z.ZodOptional<z.ZodString>;
                "@type": z.ZodLiteral<"TranscodeMetadataRequest">;
                output: z.ZodObject<{
                    "@type": z.ZodLiteral<"TranscoderOneMetadataOutput">;
                    metadata: z.ZodObject<{
                        "@type": z.ZodLiteral<"S3Target">;
                        content_type: z.ZodString;
                        s3_uri: z.ZodString;
                        s3_filename: z.ZodString;
                        head_object_url: z.ZodURL;
                        put_object_url: z.ZodURL;
                        create_multipart_upload_url: z.ZodOptional<z.ZodURL>;
                    }, z.core.$strip>;
                }, z.core.$strip>;
            }, z.core.$strip>, z.ZodObject<{
                reference_id: z.ZodString;
                input: z.ZodObject<{
                    "@type": z.ZodLiteral<"TranscoderOneInput">;
                    url: z.ZodURL;
                    expires: z.ZodISODateTime;
                    s3_uri: z.ZodString;
                    s3_etag: z.ZodString;
                    s3_parts: z.ZodArray<z.ZodObject<{
                        "@type": z.ZodLiteral<"S3Part">;
                        part_number: z.ZodNumber;
                        etag: z.ZodString;
                        size: z.ZodNumber;
                    }, z.core.$strip>>;
                    s3_filename: z.ZodString;
                    content_type: z.ZodString;
                    content_length: z.ZodNumber;
                }, z.core.$strip>;
                client_request_token: z.ZodOptional<z.ZodString>;
                "@type": z.ZodLiteral<"TranscodePosterRequest">;
                output: z.ZodObject<{
                    "@type": z.ZodLiteral<"TranscoderOnePosterOutput">;
                    poster: z.ZodArray<z.ZodObject<{
                        "@type": z.ZodLiteral<"OnePosterOutput">;
                        quality: z.ZodEnum<{
                            medium: "medium";
                            high: "high";
                            sample: "sample";
                        }>;
                        poster: z.ZodObject<{
                            "@type": z.ZodLiteral<"S3Target">;
                            content_type: z.ZodString;
                            s3_uri: z.ZodString;
                            s3_filename: z.ZodString;
                            head_object_url: z.ZodURL;
                            put_object_url: z.ZodURL;
                            create_multipart_upload_url: z.ZodOptional<z.ZodURL>;
                        }, z.core.$strip>;
                    }, z.core.$strip>>;
                }, z.core.$strip>;
            }, z.core.$strip>], "@type">;
        }, z.core.$strip>;
    }, z.core.$strip>, z.ZodObject<{
        status: z.ZodLiteral<200 | 202>;
        body: z.ZodObject<{
            job_id: z.ZodUUID;
            reference_id: z.ZodString;
            timestamp: z.ZodISODateTime;
            '@type': z.ZodLiteral<"CreateTranscodeResponse">;
        }, z.core.$strip>;
    }, z.core.$strip>, import("@orpc/contract").MergedErrorMap<Record<never, never>, {
        [k: string]: {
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
                [k: string]: string;
            };
            response: {
                default: string;
                byName: {
                    [x: string]: string;
                };
            };
        };
    } & Record<never, never>>;
    createVideo: import("@orpc/contract").ContractProcedureBuilderWithInputOutput<z.ZodObject<{
        body: z.ZodObject<{
            '@type': z.ZodLiteral<"CreateTranscodeVideoRequest">;
            video_request: z.ZodDiscriminatedUnion<[z.ZodObject<{
                reference_id: z.ZodString;
                input: z.ZodObject<{
                    "@type": z.ZodLiteral<"TranscoderOneInput">;
                    url: z.ZodURL;
                    expires: z.ZodISODateTime;
                    s3_uri: z.ZodString;
                    s3_etag: z.ZodString;
                    s3_parts: z.ZodArray<z.ZodObject<{
                        "@type": z.ZodLiteral<"S3Part">;
                        part_number: z.ZodNumber;
                        etag: z.ZodString;
                        size: z.ZodNumber;
                    }, z.core.$strip>>;
                    s3_filename: z.ZodString;
                    content_type: z.ZodString;
                    content_length: z.ZodNumber;
                }, z.core.$strip>;
                client_request_token: z.ZodOptional<z.ZodString>;
                "@type": z.ZodLiteral<"TranscodeMetadataRequest">;
                output: z.ZodObject<{
                    "@type": z.ZodLiteral<"TranscoderOneMetadataOutput">;
                    metadata: z.ZodObject<{
                        "@type": z.ZodLiteral<"S3Target">;
                        content_type: z.ZodString;
                        s3_uri: z.ZodString;
                        s3_filename: z.ZodString;
                        head_object_url: z.ZodURL;
                        put_object_url: z.ZodURL;
                        create_multipart_upload_url: z.ZodOptional<z.ZodURL>;
                    }, z.core.$strip>;
                }, z.core.$strip>;
            }, z.core.$strip>, z.ZodObject<{
                reference_id: z.ZodString;
                input: z.ZodObject<{
                    "@type": z.ZodLiteral<"TranscoderOneInput">;
                    url: z.ZodURL;
                    expires: z.ZodISODateTime;
                    s3_uri: z.ZodString;
                    s3_etag: z.ZodString;
                    s3_parts: z.ZodArray<z.ZodObject<{
                        "@type": z.ZodLiteral<"S3Part">;
                        part_number: z.ZodNumber;
                        etag: z.ZodString;
                        size: z.ZodNumber;
                    }, z.core.$strip>>;
                    s3_filename: z.ZodString;
                    content_type: z.ZodString;
                    content_length: z.ZodNumber;
                }, z.core.$strip>;
                client_request_token: z.ZodOptional<z.ZodString>;
                "@type": z.ZodLiteral<"TranscodePosterRequest">;
                output: z.ZodObject<{
                    "@type": z.ZodLiteral<"TranscoderOnePosterOutput">;
                    poster: z.ZodArray<z.ZodObject<{
                        "@type": z.ZodLiteral<"OnePosterOutput">;
                        quality: z.ZodEnum<{
                            medium: "medium";
                            high: "high";
                            sample: "sample";
                        }>;
                        poster: z.ZodObject<{
                            "@type": z.ZodLiteral<"S3Target">;
                            content_type: z.ZodString;
                            s3_uri: z.ZodString;
                            s3_filename: z.ZodString;
                            head_object_url: z.ZodURL;
                            put_object_url: z.ZodURL;
                            create_multipart_upload_url: z.ZodOptional<z.ZodURL>;
                        }, z.core.$strip>;
                    }, z.core.$strip>>;
                }, z.core.$strip>;
            }, z.core.$strip>, z.ZodObject<{
                reference_id: z.ZodString;
                input: z.ZodObject<{
                    "@type": z.ZodLiteral<"TranscoderOneInput">;
                    url: z.ZodURL;
                    expires: z.ZodISODateTime;
                    s3_uri: z.ZodString;
                    s3_etag: z.ZodString;
                    s3_parts: z.ZodArray<z.ZodObject<{
                        "@type": z.ZodLiteral<"S3Part">;
                        part_number: z.ZodNumber;
                        etag: z.ZodString;
                        size: z.ZodNumber;
                    }, z.core.$strip>>;
                    s3_filename: z.ZodString;
                    content_type: z.ZodString;
                    content_length: z.ZodNumber;
                }, z.core.$strip>;
                client_request_token: z.ZodOptional<z.ZodString>;
                "@type": z.ZodLiteral<"TranscodeAnimatedPosterRequest">;
                output: z.ZodObject<{
                    "@type": z.ZodLiteral<"TranscoderOneAnimatedPosterOutput">;
                    animated_poster: z.ZodObject<{
                        "@type": z.ZodLiteral<"S3Target">;
                        content_type: z.ZodString;
                        s3_uri: z.ZodString;
                        s3_filename: z.ZodString;
                        head_object_url: z.ZodURL;
                        put_object_url: z.ZodURL;
                        create_multipart_upload_url: z.ZodOptional<z.ZodURL>;
                    }, z.core.$strip>;
                }, z.core.$strip>;
            }, z.core.$strip>, z.ZodObject<{
                reference_id: z.ZodString;
                input: z.ZodObject<{
                    "@type": z.ZodLiteral<"TranscoderOneInput">;
                    url: z.ZodURL;
                    expires: z.ZodISODateTime;
                    s3_uri: z.ZodString;
                    s3_etag: z.ZodString;
                    s3_parts: z.ZodArray<z.ZodObject<{
                        "@type": z.ZodLiteral<"S3Part">;
                        part_number: z.ZodNumber;
                        etag: z.ZodString;
                        size: z.ZodNumber;
                    }, z.core.$strip>>;
                    s3_filename: z.ZodString;
                    content_type: z.ZodString;
                    content_length: z.ZodNumber;
                }, z.core.$strip>;
                client_request_token: z.ZodOptional<z.ZodString>;
                "@type": z.ZodLiteral<"TranscodePosterSeriesRequest">;
                output: z.ZodObject<{
                    "@type": z.ZodLiteral<"TranscoderOnePosterSeriesOutput">;
                    poster_series: z.ZodArray<z.ZodObject<{
                        quality: z.ZodEnum<{
                            medium: "medium";
                            high: "high";
                            sample: "sample";
                        }>;
                        poster: z.ZodObject<{
                            "@type": z.ZodLiteral<"S3Target">;
                            content_type: z.ZodString;
                            s3_uri: z.ZodString;
                            s3_filename: z.ZodString;
                            head_object_url: z.ZodURL;
                            put_object_url: z.ZodURL;
                            create_multipart_upload_url: z.ZodOptional<z.ZodURL>;
                        }, z.core.$strip>;
                        "@type": z.ZodLiteral<"OnePosterOutputWithIndex">;
                        index: z.ZodNumber;
                    }, z.core.$strip>>;
                }, z.core.$strip>;
            }, z.core.$strip>, z.ZodObject<{
                reference_id: z.ZodString;
                input: z.ZodObject<{
                    "@type": z.ZodLiteral<"TranscoderOneInput">;
                    url: z.ZodURL;
                    expires: z.ZodISODateTime;
                    s3_uri: z.ZodString;
                    s3_etag: z.ZodString;
                    s3_parts: z.ZodArray<z.ZodObject<{
                        "@type": z.ZodLiteral<"S3Part">;
                        part_number: z.ZodNumber;
                        etag: z.ZodString;
                        size: z.ZodNumber;
                    }, z.core.$strip>>;
                    s3_filename: z.ZodString;
                    content_type: z.ZodString;
                    content_length: z.ZodNumber;
                }, z.core.$strip>;
                client_request_token: z.ZodOptional<z.ZodString>;
                "@type": z.ZodLiteral<"TranscodeTileSeriesRequest">;
                output: z.ZodObject<{
                    "@type": z.ZodLiteral<"TranscoderOneTileSeriesOutput">;
                    tile_series: z.ZodObject<{
                        fields: z.ZodRecord<z.ZodString, z.ZodString>;
                        quality: z.ZodEnum<{
                            low: "low";
                        }>;
                        content_type: z.ZodString;
                        s3_base_uri: z.ZodString;
                        s3_bucket_url: z.ZodURL;
                        s3_filename_format: z.ZodString;
                        metadata: z.ZodObject<{
                            "@type": z.ZodLiteral<"S3Target">;
                            content_type: z.ZodString;
                            s3_uri: z.ZodString;
                            s3_filename: z.ZodString;
                            head_object_url: z.ZodURL;
                            put_object_url: z.ZodURL;
                            create_multipart_upload_url: z.ZodOptional<z.ZodURL>;
                        }, z.core.$strip>;
                    }, z.core.$strip>;
                }, z.core.$strip>;
            }, z.core.$strip>, z.ZodObject<{
                reference_id: z.ZodString;
                input: z.ZodObject<{
                    "@type": z.ZodLiteral<"TranscoderOneInput">;
                    url: z.ZodURL;
                    expires: z.ZodISODateTime;
                    s3_uri: z.ZodString;
                    s3_etag: z.ZodString;
                    s3_parts: z.ZodArray<z.ZodObject<{
                        "@type": z.ZodLiteral<"S3Part">;
                        part_number: z.ZodNumber;
                        etag: z.ZodString;
                        size: z.ZodNumber;
                    }, z.core.$strip>>;
                    s3_filename: z.ZodString;
                    content_type: z.ZodString;
                    content_length: z.ZodNumber;
                }, z.core.$strip>;
                client_request_token: z.ZodOptional<z.ZodString>;
                "@type": z.ZodLiteral<"TranscodePrevueRequest">;
                output: z.ZodObject<{
                    "@type": z.ZodLiteral<"TranscoderOnePrevueOutput">;
                    prevue: z.ZodObject<{
                        "@type": z.ZodLiteral<"S3Target">;
                        content_type: z.ZodString;
                        s3_uri: z.ZodString;
                        s3_filename: z.ZodString;
                        head_object_url: z.ZodURL;
                        put_object_url: z.ZodURL;
                        create_multipart_upload_url: z.ZodOptional<z.ZodURL>;
                    }, z.core.$strip>;
                }, z.core.$strip>;
            }, z.core.$strip>], "@type">;
        }, z.core.$strip>;
    }, z.core.$strip>, z.ZodObject<{
        status: z.ZodLiteral<200 | 202>;
        body: z.ZodObject<{
            job_id: z.ZodUUID;
            reference_id: z.ZodString;
            timestamp: z.ZodISODateTime;
            '@type': z.ZodLiteral<"CreateTranscodeResponse">;
        }, z.core.$strip>;
    }, z.core.$strip>, import("@orpc/contract").MergedErrorMap<Record<never, never>, {
        [k: string]: {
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
                [k: string]: string;
            };
            response: {
                default: string;
                byName: {
                    [x: string]: string;
                };
            };
        };
    } & Record<never, never>>;
};
//# sourceMappingURL=transcoder-one.d.ts.map