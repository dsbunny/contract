import * as z from 'zod';
export declare const publisherContracts: {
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
    publish: import("@orpc/contract").ContractProcedureBuilderWithInputOutput<z.ZodObject<{
        body: z.ZodObject<{
            '@type': z.ZodLiteral<"CreatePublishBody">;
            publish_request: z.ZodObject<{
                "@type": z.ZodLiteral<"PublishRequest">;
                tenant_id: z.ZodUUID;
                reference_id: z.ZodString;
                recipe_template: z.ZodObject<{
                    "@type": z.ZodLiteral<"RecipeTemplate">;
                    scheduled_playlists: z.ZodArray<z.ZodObject<{
                        "@type": z.ZodLiteral<"ScheduledPlaylistTemplate">;
                        priority: z.ZodNumber;
                        start: z.ZodISODateTime;
                        time_zone: z.ZodString;
                        duration: z.ZodString;
                        playlist: z.ZodObject<{
                            "@type": z.ZodLiteral<"PlaylistTemplate">;
                            name: z.ZodString;
                            tags: z.ZodArray<z.ZodString>;
                            media_templates: z.ZodArray<z.ZodObject<{
                                "@type": z.ZodLiteral<"MediaTemplate">;
                                asset_id: z.ZodUUID;
                                version: z.ZodNumber;
                                params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                                duration_seconds: z.ZodNumber;
                                canvas_filters: z.ZodOptional<z.ZodArray<z.ZodObject<{
                                    "@type": z.ZodLiteral<"MediaCanvasFilter">;
                                    canvas_ids: z.ZodArray<z.ZodUUID>;
                                    filters: z.ZodArray<z.ZodObject<{
                                        "@type": z.ZodLiteral<"TranscoderThreeFilter">;
                                        sx: z.ZodOptional<z.ZodNumber>;
                                        sy: z.ZodOptional<z.ZodNumber>;
                                        sWidth: z.ZodNumber;
                                        sHeight: z.ZodNumber;
                                        dx: z.ZodOptional<z.ZodNumber>;
                                        dy: z.ZodOptional<z.ZodNumber>;
                                        dWidth: z.ZodNumber;
                                        dHeight: z.ZodNumber;
                                    }, z.core.$strip>>;
                                }, z.core.$strip>>>;
                                canvas_transcode_hints: z.ZodOptional<z.ZodArray<z.ZodObject<{
                                    "@type": z.ZodLiteral<"MediaCanvasTranscodeHint">;
                                    canvas_ids: z.ZodArray<z.ZodUUID>;
                                    mime_type: z.ZodString;
                                    codecs: z.ZodArray<z.ZodString>;
                                }, z.core.$strip>>>;
                            }, z.core.$strip>>;
                        }, z.core.$strip>;
                        recurrence_rules: z.ZodOptional<z.ZodArray<z.ZodObject<{
                            "@type": z.ZodLiteral<"RecurrenceRuleTemplate">;
                            frequency: z.ZodEnum<{
                                secondly: "secondly";
                                minutely: "minutely";
                                hourly: "hourly";
                                daily: "daily";
                                weekly: "weekly";
                                monthly: "monthly";
                                yearly: "yearly";
                            }>;
                            interval: z.ZodOptional<z.ZodNumber>;
                            by_day: z.ZodOptional<z.ZodArray<z.ZodObject<{
                                "@type": z.ZodLiteral<"NDay">;
                                day: z.ZodEnum<{
                                    mo: "mo";
                                    tu: "tu";
                                    we: "we";
                                    th: "th";
                                    fr: "fr";
                                    sa: "sa";
                                    su: "su";
                                }>;
                                nth_of_period: z.ZodOptional<z.ZodNumber>;
                            }, z.core.$strip>>>;
                            by_month_day: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
                            by_month: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
                            by_set_position: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
                            times: z.ZodOptional<z.ZodNumber>;
                            until: z.ZodOptional<z.ZodISODateTime>;
                        }, z.core.$strip>>>;
                    }, z.core.$strip>>;
                }, z.core.$strip>;
                canvas_ids: z.ZodArray<z.ZodUUID>;
                identity: z.ZodString;
                client_request_token: z.ZodOptional<z.ZodString>;
            }, z.core.$strip>;
        }, z.core.$strip>;
    }, z.core.$strip>, z.ZodObject<{
        status: z.ZodLiteral<200 | 202>;
        body: z.ZodObject<{
            publish_id: z.ZodUUID;
            reference_id: z.ZodString;
            timestamp: z.ZodISODateTime;
            '@type': z.ZodLiteral<"CreatePublishResponse">;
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
                    PublisherBadGatewayError: string;
                };
            };
        };
    } & Record<never, never>>;
    uuids: import("@orpc/contract").ContractProcedureBuilderWithInputOutput<z.ZodObject<{
        query: z.ZodObject<{
            count: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>;
    }, z.core.$strip>, z.ZodObject<{
        status: z.ZodLiteral<200 | 202>;
        body: z.ZodObject<{
            '@type': z.ZodLiteral<"CreateUUIDsResponse">;
            uuids: z.ZodArray<z.ZodString>;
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
                    PublisherBadGatewayError: string;
                };
            };
        };
    } & Record<never, never>>;
    job: import("@orpc/contract").ContractProcedureBuilderWithInputOutput<z.ZodObject<{
        query: z.ZodObject<{
            publish_id: z.ZodOptional<z.ZodArray<z.ZodString>>;
        }, z.core.$strip>;
    }, z.core.$strip>, z.ZodObject<{
        status: z.ZodLiteral<200 | 202>;
        body: z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
            '@type': z.ZodLiteral<"GetPublishStatusErrorResponse">;
            publish_id: z.ZodString;
            error: z.ZodString;
        }, z.core.$strip>, z.ZodObject<{
            '@type': z.ZodLiteral<"GetPublishStatusFailedResponse">;
            publish_id: z.ZodString;
            status: z.ZodLiteral<"failed">;
            error_code: z.ZodString;
            error_message: z.ZodString;
        }, z.core.$strip>, z.ZodObject<{
            '@type': z.ZodLiteral<"GetPublishStatusSucceededResponse">;
            publish_id: z.ZodString;
            status: z.ZodLiteral<"succeeded">;
            progress: z.ZodLiteral<100>;
        }, z.core.$strip>, z.ZodObject<{
            '@type': z.ZodLiteral<"GetPublishStatusRejectedResponse">;
            publish_id: z.ZodString;
            status: z.ZodLiteral<"rejected">;
            reason: z.ZodString;
        }, z.core.$strip>, z.ZodObject<{
            '@type': z.ZodLiteral<"GetPublishStatusCreatedResponse">;
            publish_id: z.ZodString;
            status: z.ZodLiteral<"created">;
            progress: z.ZodNumber;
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
                    PublisherBadGatewayError: string;
                };
            };
        };
    } & Record<never, never>>;
    recipe: import("@orpc/contract").ContractProcedureBuilderWithInputOutput<z.ZodObject<{
        params: z.ZodObject<{
            recipe_id: z.ZodString;
        }, z.core.$strip>;
    }, z.core.$strip>, z.ZodObject<{
        status: z.ZodLiteral<200 | 202>;
        body: z.ZodObject<{
            '@type': z.ZodLiteral<"GetRecipeResponse">;
            recipe: z.ZodObject<{
                "@type": z.ZodLiteral<"RecipeTemplate">;
                scheduled_playlists: z.ZodArray<z.ZodObject<{
                    "@type": z.ZodLiteral<"ScheduledPlaylistTemplate">;
                    priority: z.ZodNumber;
                    start: z.ZodISODateTime;
                    time_zone: z.ZodString;
                    duration: z.ZodString;
                    playlist: z.ZodObject<{
                        "@type": z.ZodLiteral<"PlaylistTemplate">;
                        name: z.ZodString;
                        tags: z.ZodArray<z.ZodString>;
                        media_templates: z.ZodArray<z.ZodObject<{
                            "@type": z.ZodLiteral<"MediaTemplate">;
                            asset_id: z.ZodUUID;
                            version: z.ZodNumber;
                            params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                            duration_seconds: z.ZodNumber;
                            canvas_filters: z.ZodOptional<z.ZodArray<z.ZodObject<{
                                "@type": z.ZodLiteral<"MediaCanvasFilter">;
                                canvas_ids: z.ZodArray<z.ZodUUID>;
                                filters: z.ZodArray<z.ZodObject<{
                                    "@type": z.ZodLiteral<"TranscoderThreeFilter">;
                                    sx: z.ZodOptional<z.ZodNumber>;
                                    sy: z.ZodOptional<z.ZodNumber>;
                                    sWidth: z.ZodNumber;
                                    sHeight: z.ZodNumber;
                                    dx: z.ZodOptional<z.ZodNumber>;
                                    dy: z.ZodOptional<z.ZodNumber>;
                                    dWidth: z.ZodNumber;
                                    dHeight: z.ZodNumber;
                                }, z.core.$strip>>;
                            }, z.core.$strip>>>;
                            canvas_transcode_hints: z.ZodOptional<z.ZodArray<z.ZodObject<{
                                "@type": z.ZodLiteral<"MediaCanvasTranscodeHint">;
                                canvas_ids: z.ZodArray<z.ZodUUID>;
                                mime_type: z.ZodString;
                                codecs: z.ZodArray<z.ZodString>;
                            }, z.core.$strip>>>;
                        }, z.core.$strip>>;
                    }, z.core.$strip>;
                    recurrence_rules: z.ZodOptional<z.ZodArray<z.ZodObject<{
                        "@type": z.ZodLiteral<"RecurrenceRuleTemplate">;
                        frequency: z.ZodEnum<{
                            secondly: "secondly";
                            minutely: "minutely";
                            hourly: "hourly";
                            daily: "daily";
                            weekly: "weekly";
                            monthly: "monthly";
                            yearly: "yearly";
                        }>;
                        interval: z.ZodOptional<z.ZodNumber>;
                        by_day: z.ZodOptional<z.ZodArray<z.ZodObject<{
                            "@type": z.ZodLiteral<"NDay">;
                            day: z.ZodEnum<{
                                mo: "mo";
                                tu: "tu";
                                we: "we";
                                th: "th";
                                fr: "fr";
                                sa: "sa";
                                su: "su";
                            }>;
                            nth_of_period: z.ZodOptional<z.ZodNumber>;
                        }, z.core.$strip>>>;
                        by_month_day: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
                        by_month: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
                        by_set_position: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
                        times: z.ZodOptional<z.ZodNumber>;
                        until: z.ZodOptional<z.ZodISODateTime>;
                    }, z.core.$strip>>>;
                }, z.core.$strip>>;
            }, z.core.$strip>;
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
                    PublisherBadGatewayError: string;
                };
            };
        };
    } & Record<never, never>>;
};
//# sourceMappingURL=publisher.d.ts.map