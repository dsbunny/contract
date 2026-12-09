import * as z from 'zod';
import { ErrorResponseSchema } from '@dsbunny/error-schema';
type ErrorDefinition = {
    code: string;
    status: number;
    message: string;
};
export declare const recipeDbContracts: {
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
    getRecipe: import("@orpc/contract").ContractProcedureBuilderWithInputOutput<z.ZodObject<{
        headers: z.ZodOptional<z.ZodObject<{
            'if-match': z.ZodOptional<z.ZodString>;
            'if-none-match': z.ZodOptional<z.ZodString>;
            'if-modified-since': z.ZodOptional<z.ZodString>;
            'if-unmodified-since': z.ZodOptional<z.ZodString>;
        }, z.core.$strip>>;
        params: z.ZodObject<{
            recipe_id: z.ZodString;
        }, z.core.$strip>;
    }, z.core.$strip>, z.ZodObject<{
        status: z.ZodLiteral<204>;
    }, z.core.$strip> | z.ZodObject<{
        status: z.ZodLiteral<200 | 201>;
        body: z.ZodObject<{
            '@type': z.ZodLiteral<"GetRecipeResponse">;
            recipe_output: z.ZodObject<{
                "@type": z.ZodLiteral<"RecipeOutputRecord">;
                tenant_id: z.ZodUUID;
                recipe_id: z.ZodUUID;
                publish_id: z.ZodUUID;
                recipe_data: z.ZodObject<{
                    transition: z.ZodObject<{
                        "@type": z.ZodLiteral<"Transition">;
                        asset_id: z.ZodUUID;
                        version: z.ZodNumber;
                        name: z.ZodString;
                        href: z.ZodURL;
                        expires: z.ZodOptional<z.ZodISODateTime>;
                        size: z.ZodNumber;
                        hash: z.ZodObject<{
                            "@type": z.ZodLiteral<"HashValue">;
                            method: z.ZodLiteral<"SHA256">;
                            hex: z.ZodString;
                        }, z.core.$strip>;
                        md5: z.ZodString;
                        integrity: z.ZodString;
                        duration: z.ZodNumber;
                        params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                        sources: z.ZodOptional<z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
                            "@type": z.ZodLiteral<"HTMLImageElement">;
                            hash: z.ZodObject<{
                                "@type": z.ZodLiteral<"HashValue">;
                                method: z.ZodLiteral<"SHA256">;
                                hex: z.ZodString;
                            }, z.core.$strip>;
                            asset_id: z.ZodUUID;
                            derived_asset_id: z.ZodOptional<z.ZodUUID>;
                            version: z.ZodNumber;
                            name: z.ZodString;
                            href: z.ZodURL;
                            expires: z.ZodOptional<z.ZodISODateTime>;
                            size: z.ZodNumber;
                            md5: z.ZodString;
                            integrity: z.ZodString;
                            params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                        }, z.core.$strip>, z.ZodObject<{
                            "@type": z.ZodLiteral<"HTMLVideoElement">;
                            hash: z.ZodObject<{
                                "@type": z.ZodLiteral<"HashValue">;
                                method: z.ZodLiteral<"SHA256">;
                                hex: z.ZodString;
                            }, z.core.$strip>;
                            asset_id: z.ZodUUID;
                            derived_asset_id: z.ZodOptional<z.ZodUUID>;
                            version: z.ZodNumber;
                            name: z.ZodString;
                            href: z.ZodURL;
                            expires: z.ZodOptional<z.ZodISODateTime>;
                            size: z.ZodNumber;
                            md5: z.ZodString;
                            integrity: z.ZodString;
                            params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                        }, z.core.$strip>, z.ZodObject<{
                            "@type": z.ZodLiteral<"HTMLScriptElement">;
                            asset_id: z.ZodUUID;
                            version: z.ZodNumber;
                            name: z.ZodString;
                            href: z.ZodURL;
                            expires: z.ZodOptional<z.ZodISODateTime>;
                            size: z.ZodNumber;
                            hash: z.ZodObject<{
                                "@type": z.ZodLiteral<"HashValue">;
                                method: z.ZodLiteral<"SHA256">;
                                hex: z.ZodString;
                            }, z.core.$strip>;
                            md5: z.ZodString;
                            integrity: z.ZodString;
                        }, z.core.$strip>]>>>;
                    }, z.core.$strip>;
                    scheduled_playlists: z.ZodArray<z.ZodObject<{
                        "@type": z.ZodLiteral<"ScheduledPlaylist">;
                        scheduled_playlist_id: z.ZodUUID;
                        priority: z.ZodNumber;
                        start: z.ZodISODateTime;
                        time_zone: z.ZodString;
                        duration: z.ZodString;
                        playlist: z.ZodObject<{
                            "@type": z.ZodLiteral<"Playlist">;
                            playlist_id: z.ZodUUID;
                            name: z.ZodString;
                            tags: z.ZodArray<z.ZodString>;
                            is_derived: z.ZodDefault<z.ZodBoolean>;
                            entries: z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
                                "@type": z.ZodLiteral<"HTMLImageElement">;
                                asset_id: z.ZodUUID;
                                derived_asset_id: z.ZodOptional<z.ZodUUID>;
                                version: z.ZodNumber;
                                name: z.ZodString;
                                href: z.ZodURL;
                                expires: z.ZodOptional<z.ZodISODateTime>;
                                size: z.ZodNumber;
                                hash: z.ZodObject<{
                                    "@type": z.ZodLiteral<"HashValue">;
                                    method: z.ZodLiteral<"SHA256">;
                                    hex: z.ZodString;
                                }, z.core.$strip>;
                                md5: z.ZodString;
                                integrity: z.ZodString;
                                duration: z.ZodNumber;
                                params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                            }, z.core.$strip>, z.ZodObject<{
                                "@type": z.ZodLiteral<"HTMLVideoElement">;
                                asset_id: z.ZodUUID;
                                derived_asset_id: z.ZodOptional<z.ZodUUID>;
                                version: z.ZodNumber;
                                name: z.ZodString;
                                href: z.ZodURL;
                                expires: z.ZodOptional<z.ZodISODateTime>;
                                size: z.ZodNumber;
                                hash: z.ZodObject<{
                                    "@type": z.ZodLiteral<"HashValue">;
                                    method: z.ZodLiteral<"SHA256">;
                                    hex: z.ZodString;
                                }, z.core.$strip>;
                                md5: z.ZodString;
                                integrity: z.ZodString;
                                duration: z.ZodNumber;
                                params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                            }, z.core.$strip>, z.ZodObject<{
                                "@type": z.ZodLiteral<"CustomElement">;
                                asset_id: z.ZodUUID;
                                derived_asset_id: z.ZodOptional<z.ZodUUID>;
                                version: z.ZodNumber;
                                name: z.ZodString;
                                href: z.ZodURL;
                                expires: z.ZodOptional<z.ZodISODateTime>;
                                size: z.ZodNumber;
                                hash: z.ZodObject<{
                                    "@type": z.ZodLiteral<"HashValue">;
                                    method: z.ZodLiteral<"SHA256">;
                                    hex: z.ZodString;
                                }, z.core.$strip>;
                                md5: z.ZodString;
                                integrity: z.ZodString;
                                duration: z.ZodNumber;
                                params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                                sources: z.ZodOptional<z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
                                    "@type": z.ZodLiteral<"HTMLImageElement">;
                                    hash: z.ZodObject<{
                                        "@type": z.ZodLiteral<"HashValue">;
                                        method: z.ZodLiteral<"SHA256">;
                                        hex: z.ZodString;
                                    }, z.core.$strip>;
                                    asset_id: z.ZodUUID;
                                    derived_asset_id: z.ZodOptional<z.ZodUUID>;
                                    version: z.ZodNumber;
                                    name: z.ZodString;
                                    href: z.ZodURL;
                                    expires: z.ZodOptional<z.ZodISODateTime>;
                                    size: z.ZodNumber;
                                    md5: z.ZodString;
                                    integrity: z.ZodString;
                                    params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                                }, z.core.$strip>, z.ZodObject<{
                                    "@type": z.ZodLiteral<"HTMLVideoElement">;
                                    hash: z.ZodObject<{
                                        "@type": z.ZodLiteral<"HashValue">;
                                        method: z.ZodLiteral<"SHA256">;
                                        hex: z.ZodString;
                                    }, z.core.$strip>;
                                    asset_id: z.ZodUUID;
                                    derived_asset_id: z.ZodOptional<z.ZodUUID>;
                                    version: z.ZodNumber;
                                    name: z.ZodString;
                                    href: z.ZodURL;
                                    expires: z.ZodOptional<z.ZodISODateTime>;
                                    size: z.ZodNumber;
                                    md5: z.ZodString;
                                    integrity: z.ZodString;
                                    params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                                }, z.core.$strip>, z.ZodObject<{
                                    "@type": z.ZodLiteral<"HTMLScriptElement">;
                                    asset_id: z.ZodUUID;
                                    version: z.ZodNumber;
                                    name: z.ZodString;
                                    href: z.ZodURL;
                                    expires: z.ZodOptional<z.ZodISODateTime>;
                                    size: z.ZodNumber;
                                    hash: z.ZodObject<{
                                        "@type": z.ZodLiteral<"HashValue">;
                                        method: z.ZodLiteral<"SHA256">;
                                        hex: z.ZodString;
                                    }, z.core.$strip>;
                                    md5: z.ZodString;
                                    integrity: z.ZodString;
                                }, z.core.$strip>]>>>;
                            }, z.core.$strip>]>>;
                        }, z.core.$strip>;
                        recurrence_rules: z.ZodOptional<z.ZodArray<z.ZodObject<{
                            "@type": z.ZodLiteral<"RecurrenceRule">;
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
                            first_day_of_week: z.ZodOptional<z.ZodEnum<{
                                mo: "mo";
                                tu: "tu";
                                we: "we";
                                th: "th";
                                fr: "fr";
                                sa: "sa";
                                su: "su";
                            }>>;
                            by_day: z.ZodOptional<z.ZodArray<z.ZodObject<{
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
                            by_year_day: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
                            by_week_no: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
                            by_hour: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
                            by_minute: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
                            by_second: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
                            by_set_position: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
                            time_zone: z.ZodOptional<z.ZodString>;
                            times: z.ZodOptional<z.ZodNumber>;
                            until: z.ZodOptional<z.ZodISODateTime>;
                        }, z.core.$strip>>>;
                        recurrence_overrides: z.ZodOptional<z.ZodRecord<z.ZodISODateTime, z.ZodRecord<z.ZodString, z.ZodJSONSchema>>>;
                        once_on: z.ZodOptional<z.ZodObject<{
                            "@type": z.ZodLiteral<"DOMEvent">;
                            type: z.ZodString;
                            match: z.ZodObject<{
                                "@type": z.ZodLiteral<"MatchPattern">;
                                code: z.ZodString;
                            }, z.core.$strip>;
                        }, z.core.$strip>>;
                        enable_on: z.ZodOptional<z.ZodObject<{
                            "@type": z.ZodLiteral<"DOMEvent">;
                            type: z.ZodString;
                            match: z.ZodObject<{
                                "@type": z.ZodLiteral<"MatchPattern">;
                                code: z.ZodString;
                            }, z.core.$strip>;
                        }, z.core.$strip>>;
                        disable_on: z.ZodOptional<z.ZodObject<{
                            "@type": z.ZodLiteral<"DOMEvent">;
                            type: z.ZodString;
                            match: z.ZodObject<{
                                "@type": z.ZodLiteral<"MatchPattern">;
                                code: z.ZodString;
                            }, z.core.$strip>;
                        }, z.core.$strip>>;
                    }, z.core.$strip>>;
                    $defs: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodObject<{
                        "@type": z.ZodLiteral<"Playlist">;
                        playlist_id: z.ZodUUID;
                        name: z.ZodString;
                        tags: z.ZodArray<z.ZodString>;
                        is_derived: z.ZodDefault<z.ZodBoolean>;
                        entries: z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
                            "@type": z.ZodLiteral<"HTMLImageElement">;
                            asset_id: z.ZodUUID;
                            derived_asset_id: z.ZodOptional<z.ZodUUID>;
                            version: z.ZodNumber;
                            name: z.ZodString;
                            href: z.ZodURL;
                            expires: z.ZodOptional<z.ZodISODateTime>;
                            size: z.ZodNumber;
                            hash: z.ZodObject<{
                                "@type": z.ZodLiteral<"HashValue">;
                                method: z.ZodLiteral<"SHA256">;
                                hex: z.ZodString;
                            }, z.core.$strip>;
                            md5: z.ZodString;
                            integrity: z.ZodString;
                            duration: z.ZodNumber;
                            params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                        }, z.core.$strip>, z.ZodObject<{
                            "@type": z.ZodLiteral<"HTMLVideoElement">;
                            asset_id: z.ZodUUID;
                            derived_asset_id: z.ZodOptional<z.ZodUUID>;
                            version: z.ZodNumber;
                            name: z.ZodString;
                            href: z.ZodURL;
                            expires: z.ZodOptional<z.ZodISODateTime>;
                            size: z.ZodNumber;
                            hash: z.ZodObject<{
                                "@type": z.ZodLiteral<"HashValue">;
                                method: z.ZodLiteral<"SHA256">;
                                hex: z.ZodString;
                            }, z.core.$strip>;
                            md5: z.ZodString;
                            integrity: z.ZodString;
                            duration: z.ZodNumber;
                            params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                        }, z.core.$strip>, z.ZodObject<{
                            "@type": z.ZodLiteral<"CustomElement">;
                            asset_id: z.ZodUUID;
                            derived_asset_id: z.ZodOptional<z.ZodUUID>;
                            version: z.ZodNumber;
                            name: z.ZodString;
                            href: z.ZodURL;
                            expires: z.ZodOptional<z.ZodISODateTime>;
                            size: z.ZodNumber;
                            hash: z.ZodObject<{
                                "@type": z.ZodLiteral<"HashValue">;
                                method: z.ZodLiteral<"SHA256">;
                                hex: z.ZodString;
                            }, z.core.$strip>;
                            md5: z.ZodString;
                            integrity: z.ZodString;
                            duration: z.ZodNumber;
                            params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                            sources: z.ZodOptional<z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
                                "@type": z.ZodLiteral<"HTMLImageElement">;
                                hash: z.ZodObject<{
                                    "@type": z.ZodLiteral<"HashValue">;
                                    method: z.ZodLiteral<"SHA256">;
                                    hex: z.ZodString;
                                }, z.core.$strip>;
                                asset_id: z.ZodUUID;
                                derived_asset_id: z.ZodOptional<z.ZodUUID>;
                                version: z.ZodNumber;
                                name: z.ZodString;
                                href: z.ZodURL;
                                expires: z.ZodOptional<z.ZodISODateTime>;
                                size: z.ZodNumber;
                                md5: z.ZodString;
                                integrity: z.ZodString;
                                params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                            }, z.core.$strip>, z.ZodObject<{
                                "@type": z.ZodLiteral<"HTMLVideoElement">;
                                hash: z.ZodObject<{
                                    "@type": z.ZodLiteral<"HashValue">;
                                    method: z.ZodLiteral<"SHA256">;
                                    hex: z.ZodString;
                                }, z.core.$strip>;
                                asset_id: z.ZodUUID;
                                derived_asset_id: z.ZodOptional<z.ZodUUID>;
                                version: z.ZodNumber;
                                name: z.ZodString;
                                href: z.ZodURL;
                                expires: z.ZodOptional<z.ZodISODateTime>;
                                size: z.ZodNumber;
                                md5: z.ZodString;
                                integrity: z.ZodString;
                                params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                            }, z.core.$strip>, z.ZodObject<{
                                "@type": z.ZodLiteral<"HTMLScriptElement">;
                                asset_id: z.ZodUUID;
                                version: z.ZodNumber;
                                name: z.ZodString;
                                href: z.ZodURL;
                                expires: z.ZodOptional<z.ZodISODateTime>;
                                size: z.ZodNumber;
                                hash: z.ZodObject<{
                                    "@type": z.ZodLiteral<"HashValue">;
                                    method: z.ZodLiteral<"SHA256">;
                                    hex: z.ZodString;
                                }, z.core.$strip>;
                                md5: z.ZodString;
                                integrity: z.ZodString;
                            }, z.core.$strip>]>>>;
                        }, z.core.$strip>]>>;
                    }, z.core.$strip>>>;
                    cluster: z.ZodOptional<z.ZodObject<{
                        "@type": z.ZodLiteral<"Cluster">;
                        label: z.ZodString;
                        cluster_id: z.ZodUUID;
                        peers: z.ZodArray<z.ZodUUID>;
                        ice_servers: z.ZodArray<z.ZodObject<{
                            "@type": z.ZodLiteral<"IceServer">;
                            urls: z.ZodUnion<readonly [z.ZodString, z.ZodArray<z.ZodString>]>;
                            username: z.ZodOptional<z.ZodString>;
                            credential: z.ZodOptional<z.ZodString>;
                        }, z.core.$strip>>;
                        signaling_servers: z.ZodArray<z.ZodObject<{
                            "@type": z.ZodLiteral<"SignalingServer">;
                            url: z.ZodURL;
                        }, z.core.$strip>>;
                        enable_loopback: z.ZodOptional<z.ZodBoolean>;
                    }, z.core.$strip>>;
                    recipe_id: z.ZodUUID;
                    publish_id: z.ZodUUID;
                    publisher_identity: z.ZodString;
                    canvas_id: z.ZodUUID;
                    viewport_id: z.ZodString;
                    create_timestamp: z.ZodISODateTime;
                    modify_timestamp: z.ZodISODateTime;
                    expiry_timestamp: z.ZodOptional<z.ZodISODateTime>;
                    "@type": z.ZodLiteral<"Recipe">;
                }, z.core.$strip>;
                recipe_link: z.ZodObject<{
                    "@type": z.ZodLiteral<"RecipeLink">;
                    recipe_id: z.ZodUUID;
                    ref_id: z.ZodOptional<z.ZodString>;
                    href: z.ZodURL;
                    expires: z.ZodOptional<z.ZodISODateTime>;
                    size: z.ZodNumber;
                    hash: z.ZodObject<{
                        "@type": z.ZodLiteral<"HashValue">;
                        method: z.ZodLiteral<"SHA256">;
                        hex: z.ZodString;
                    }, z.core.$strip>;
                    md5: z.ZodString;
                    integrity: z.ZodString;
                }, z.core.$strip>;
                s3_metadata: z.ZodRecord<z.ZodString, z.ZodUnknown>;
                s3_uri: z.ZodString;
                create_timestamp: z.ZodISODateTime;
                modify_timestamp: z.ZodISODateTime;
                expiry_timestamp: z.ZodNullable<z.ZodISODateTime>;
                is_expired: z.ZodBoolean;
            }, z.core.$strip>;
        }, z.core.$strip>;
    }, z.core.$strip> | z.ZodUnion<readonly [z.ZodObject<{
        status: z.ZodLiteral<204>;
    }, z.core.$strip> | z.ZodObject<{
        status: z.ZodLiteral<200 | 201>;
        body: z.ZodObject<{
            '@type': z.ZodLiteral<"GetRecipeResponse">;
            recipe_output: z.ZodObject<{
                "@type": z.ZodLiteral<"RecipeOutputRecord">;
                tenant_id: z.ZodUUID;
                recipe_id: z.ZodUUID;
                publish_id: z.ZodUUID;
                recipe_data: z.ZodObject<{
                    transition: z.ZodObject<{
                        "@type": z.ZodLiteral<"Transition">;
                        asset_id: z.ZodUUID;
                        version: z.ZodNumber;
                        name: z.ZodString;
                        href: z.ZodURL;
                        expires: z.ZodOptional<z.ZodISODateTime>;
                        size: z.ZodNumber;
                        hash: z.ZodObject<{
                            "@type": z.ZodLiteral<"HashValue">;
                            method: z.ZodLiteral<"SHA256">;
                            hex: z.ZodString;
                        }, z.core.$strip>;
                        md5: z.ZodString;
                        integrity: z.ZodString;
                        duration: z.ZodNumber;
                        params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                        sources: z.ZodOptional<z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
                            "@type": z.ZodLiteral<"HTMLImageElement">;
                            hash: z.ZodObject<{
                                "@type": z.ZodLiteral<"HashValue">;
                                method: z.ZodLiteral<"SHA256">;
                                hex: z.ZodString;
                            }, z.core.$strip>;
                            asset_id: z.ZodUUID;
                            derived_asset_id: z.ZodOptional<z.ZodUUID>;
                            version: z.ZodNumber;
                            name: z.ZodString;
                            href: z.ZodURL;
                            expires: z.ZodOptional<z.ZodISODateTime>;
                            size: z.ZodNumber;
                            md5: z.ZodString;
                            integrity: z.ZodString;
                            params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                        }, z.core.$strip>, z.ZodObject<{
                            "@type": z.ZodLiteral<"HTMLVideoElement">;
                            hash: z.ZodObject<{
                                "@type": z.ZodLiteral<"HashValue">;
                                method: z.ZodLiteral<"SHA256">;
                                hex: z.ZodString;
                            }, z.core.$strip>;
                            asset_id: z.ZodUUID;
                            derived_asset_id: z.ZodOptional<z.ZodUUID>;
                            version: z.ZodNumber;
                            name: z.ZodString;
                            href: z.ZodURL;
                            expires: z.ZodOptional<z.ZodISODateTime>;
                            size: z.ZodNumber;
                            md5: z.ZodString;
                            integrity: z.ZodString;
                            params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                        }, z.core.$strip>, z.ZodObject<{
                            "@type": z.ZodLiteral<"HTMLScriptElement">;
                            asset_id: z.ZodUUID;
                            version: z.ZodNumber;
                            name: z.ZodString;
                            href: z.ZodURL;
                            expires: z.ZodOptional<z.ZodISODateTime>;
                            size: z.ZodNumber;
                            hash: z.ZodObject<{
                                "@type": z.ZodLiteral<"HashValue">;
                                method: z.ZodLiteral<"SHA256">;
                                hex: z.ZodString;
                            }, z.core.$strip>;
                            md5: z.ZodString;
                            integrity: z.ZodString;
                        }, z.core.$strip>]>>>;
                    }, z.core.$strip>;
                    scheduled_playlists: z.ZodArray<z.ZodObject<{
                        "@type": z.ZodLiteral<"ScheduledPlaylist">;
                        scheduled_playlist_id: z.ZodUUID;
                        priority: z.ZodNumber;
                        start: z.ZodISODateTime;
                        time_zone: z.ZodString;
                        duration: z.ZodString;
                        playlist: z.ZodObject<{
                            "@type": z.ZodLiteral<"Playlist">;
                            playlist_id: z.ZodUUID;
                            name: z.ZodString;
                            tags: z.ZodArray<z.ZodString>;
                            is_derived: z.ZodDefault<z.ZodBoolean>;
                            entries: z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
                                "@type": z.ZodLiteral<"HTMLImageElement">;
                                asset_id: z.ZodUUID;
                                derived_asset_id: z.ZodOptional<z.ZodUUID>;
                                version: z.ZodNumber;
                                name: z.ZodString;
                                href: z.ZodURL;
                                expires: z.ZodOptional<z.ZodISODateTime>;
                                size: z.ZodNumber;
                                hash: z.ZodObject<{
                                    "@type": z.ZodLiteral<"HashValue">;
                                    method: z.ZodLiteral<"SHA256">;
                                    hex: z.ZodString;
                                }, z.core.$strip>;
                                md5: z.ZodString;
                                integrity: z.ZodString;
                                duration: z.ZodNumber;
                                params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                            }, z.core.$strip>, z.ZodObject<{
                                "@type": z.ZodLiteral<"HTMLVideoElement">;
                                asset_id: z.ZodUUID;
                                derived_asset_id: z.ZodOptional<z.ZodUUID>;
                                version: z.ZodNumber;
                                name: z.ZodString;
                                href: z.ZodURL;
                                expires: z.ZodOptional<z.ZodISODateTime>;
                                size: z.ZodNumber;
                                hash: z.ZodObject<{
                                    "@type": z.ZodLiteral<"HashValue">;
                                    method: z.ZodLiteral<"SHA256">;
                                    hex: z.ZodString;
                                }, z.core.$strip>;
                                md5: z.ZodString;
                                integrity: z.ZodString;
                                duration: z.ZodNumber;
                                params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                            }, z.core.$strip>, z.ZodObject<{
                                "@type": z.ZodLiteral<"CustomElement">;
                                asset_id: z.ZodUUID;
                                derived_asset_id: z.ZodOptional<z.ZodUUID>;
                                version: z.ZodNumber;
                                name: z.ZodString;
                                href: z.ZodURL;
                                expires: z.ZodOptional<z.ZodISODateTime>;
                                size: z.ZodNumber;
                                hash: z.ZodObject<{
                                    "@type": z.ZodLiteral<"HashValue">;
                                    method: z.ZodLiteral<"SHA256">;
                                    hex: z.ZodString;
                                }, z.core.$strip>;
                                md5: z.ZodString;
                                integrity: z.ZodString;
                                duration: z.ZodNumber;
                                params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                                sources: z.ZodOptional<z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
                                    "@type": z.ZodLiteral<"HTMLImageElement">;
                                    hash: z.ZodObject<{
                                        "@type": z.ZodLiteral<"HashValue">;
                                        method: z.ZodLiteral<"SHA256">;
                                        hex: z.ZodString;
                                    }, z.core.$strip>;
                                    asset_id: z.ZodUUID;
                                    derived_asset_id: z.ZodOptional<z.ZodUUID>;
                                    version: z.ZodNumber;
                                    name: z.ZodString;
                                    href: z.ZodURL;
                                    expires: z.ZodOptional<z.ZodISODateTime>;
                                    size: z.ZodNumber;
                                    md5: z.ZodString;
                                    integrity: z.ZodString;
                                    params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                                }, z.core.$strip>, z.ZodObject<{
                                    "@type": z.ZodLiteral<"HTMLVideoElement">;
                                    hash: z.ZodObject<{
                                        "@type": z.ZodLiteral<"HashValue">;
                                        method: z.ZodLiteral<"SHA256">;
                                        hex: z.ZodString;
                                    }, z.core.$strip>;
                                    asset_id: z.ZodUUID;
                                    derived_asset_id: z.ZodOptional<z.ZodUUID>;
                                    version: z.ZodNumber;
                                    name: z.ZodString;
                                    href: z.ZodURL;
                                    expires: z.ZodOptional<z.ZodISODateTime>;
                                    size: z.ZodNumber;
                                    md5: z.ZodString;
                                    integrity: z.ZodString;
                                    params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                                }, z.core.$strip>, z.ZodObject<{
                                    "@type": z.ZodLiteral<"HTMLScriptElement">;
                                    asset_id: z.ZodUUID;
                                    version: z.ZodNumber;
                                    name: z.ZodString;
                                    href: z.ZodURL;
                                    expires: z.ZodOptional<z.ZodISODateTime>;
                                    size: z.ZodNumber;
                                    hash: z.ZodObject<{
                                        "@type": z.ZodLiteral<"HashValue">;
                                        method: z.ZodLiteral<"SHA256">;
                                        hex: z.ZodString;
                                    }, z.core.$strip>;
                                    md5: z.ZodString;
                                    integrity: z.ZodString;
                                }, z.core.$strip>]>>>;
                            }, z.core.$strip>]>>;
                        }, z.core.$strip>;
                        recurrence_rules: z.ZodOptional<z.ZodArray<z.ZodObject<{
                            "@type": z.ZodLiteral<"RecurrenceRule">;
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
                            first_day_of_week: z.ZodOptional<z.ZodEnum<{
                                mo: "mo";
                                tu: "tu";
                                we: "we";
                                th: "th";
                                fr: "fr";
                                sa: "sa";
                                su: "su";
                            }>>;
                            by_day: z.ZodOptional<z.ZodArray<z.ZodObject<{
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
                            by_year_day: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
                            by_week_no: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
                            by_hour: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
                            by_minute: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
                            by_second: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
                            by_set_position: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
                            time_zone: z.ZodOptional<z.ZodString>;
                            times: z.ZodOptional<z.ZodNumber>;
                            until: z.ZodOptional<z.ZodISODateTime>;
                        }, z.core.$strip>>>;
                        recurrence_overrides: z.ZodOptional<z.ZodRecord<z.ZodISODateTime, z.ZodRecord<z.ZodString, z.ZodJSONSchema>>>;
                        once_on: z.ZodOptional<z.ZodObject<{
                            "@type": z.ZodLiteral<"DOMEvent">;
                            type: z.ZodString;
                            match: z.ZodObject<{
                                "@type": z.ZodLiteral<"MatchPattern">;
                                code: z.ZodString;
                            }, z.core.$strip>;
                        }, z.core.$strip>>;
                        enable_on: z.ZodOptional<z.ZodObject<{
                            "@type": z.ZodLiteral<"DOMEvent">;
                            type: z.ZodString;
                            match: z.ZodObject<{
                                "@type": z.ZodLiteral<"MatchPattern">;
                                code: z.ZodString;
                            }, z.core.$strip>;
                        }, z.core.$strip>>;
                        disable_on: z.ZodOptional<z.ZodObject<{
                            "@type": z.ZodLiteral<"DOMEvent">;
                            type: z.ZodString;
                            match: z.ZodObject<{
                                "@type": z.ZodLiteral<"MatchPattern">;
                                code: z.ZodString;
                            }, z.core.$strip>;
                        }, z.core.$strip>>;
                    }, z.core.$strip>>;
                    $defs: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodObject<{
                        "@type": z.ZodLiteral<"Playlist">;
                        playlist_id: z.ZodUUID;
                        name: z.ZodString;
                        tags: z.ZodArray<z.ZodString>;
                        is_derived: z.ZodDefault<z.ZodBoolean>;
                        entries: z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
                            "@type": z.ZodLiteral<"HTMLImageElement">;
                            asset_id: z.ZodUUID;
                            derived_asset_id: z.ZodOptional<z.ZodUUID>;
                            version: z.ZodNumber;
                            name: z.ZodString;
                            href: z.ZodURL;
                            expires: z.ZodOptional<z.ZodISODateTime>;
                            size: z.ZodNumber;
                            hash: z.ZodObject<{
                                "@type": z.ZodLiteral<"HashValue">;
                                method: z.ZodLiteral<"SHA256">;
                                hex: z.ZodString;
                            }, z.core.$strip>;
                            md5: z.ZodString;
                            integrity: z.ZodString;
                            duration: z.ZodNumber;
                            params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                        }, z.core.$strip>, z.ZodObject<{
                            "@type": z.ZodLiteral<"HTMLVideoElement">;
                            asset_id: z.ZodUUID;
                            derived_asset_id: z.ZodOptional<z.ZodUUID>;
                            version: z.ZodNumber;
                            name: z.ZodString;
                            href: z.ZodURL;
                            expires: z.ZodOptional<z.ZodISODateTime>;
                            size: z.ZodNumber;
                            hash: z.ZodObject<{
                                "@type": z.ZodLiteral<"HashValue">;
                                method: z.ZodLiteral<"SHA256">;
                                hex: z.ZodString;
                            }, z.core.$strip>;
                            md5: z.ZodString;
                            integrity: z.ZodString;
                            duration: z.ZodNumber;
                            params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                        }, z.core.$strip>, z.ZodObject<{
                            "@type": z.ZodLiteral<"CustomElement">;
                            asset_id: z.ZodUUID;
                            derived_asset_id: z.ZodOptional<z.ZodUUID>;
                            version: z.ZodNumber;
                            name: z.ZodString;
                            href: z.ZodURL;
                            expires: z.ZodOptional<z.ZodISODateTime>;
                            size: z.ZodNumber;
                            hash: z.ZodObject<{
                                "@type": z.ZodLiteral<"HashValue">;
                                method: z.ZodLiteral<"SHA256">;
                                hex: z.ZodString;
                            }, z.core.$strip>;
                            md5: z.ZodString;
                            integrity: z.ZodString;
                            duration: z.ZodNumber;
                            params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                            sources: z.ZodOptional<z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
                                "@type": z.ZodLiteral<"HTMLImageElement">;
                                hash: z.ZodObject<{
                                    "@type": z.ZodLiteral<"HashValue">;
                                    method: z.ZodLiteral<"SHA256">;
                                    hex: z.ZodString;
                                }, z.core.$strip>;
                                asset_id: z.ZodUUID;
                                derived_asset_id: z.ZodOptional<z.ZodUUID>;
                                version: z.ZodNumber;
                                name: z.ZodString;
                                href: z.ZodURL;
                                expires: z.ZodOptional<z.ZodISODateTime>;
                                size: z.ZodNumber;
                                md5: z.ZodString;
                                integrity: z.ZodString;
                                params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                            }, z.core.$strip>, z.ZodObject<{
                                "@type": z.ZodLiteral<"HTMLVideoElement">;
                                hash: z.ZodObject<{
                                    "@type": z.ZodLiteral<"HashValue">;
                                    method: z.ZodLiteral<"SHA256">;
                                    hex: z.ZodString;
                                }, z.core.$strip>;
                                asset_id: z.ZodUUID;
                                derived_asset_id: z.ZodOptional<z.ZodUUID>;
                                version: z.ZodNumber;
                                name: z.ZodString;
                                href: z.ZodURL;
                                expires: z.ZodOptional<z.ZodISODateTime>;
                                size: z.ZodNumber;
                                md5: z.ZodString;
                                integrity: z.ZodString;
                                params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                            }, z.core.$strip>, z.ZodObject<{
                                "@type": z.ZodLiteral<"HTMLScriptElement">;
                                asset_id: z.ZodUUID;
                                version: z.ZodNumber;
                                name: z.ZodString;
                                href: z.ZodURL;
                                expires: z.ZodOptional<z.ZodISODateTime>;
                                size: z.ZodNumber;
                                hash: z.ZodObject<{
                                    "@type": z.ZodLiteral<"HashValue">;
                                    method: z.ZodLiteral<"SHA256">;
                                    hex: z.ZodString;
                                }, z.core.$strip>;
                                md5: z.ZodString;
                                integrity: z.ZodString;
                            }, z.core.$strip>]>>>;
                        }, z.core.$strip>]>>;
                    }, z.core.$strip>>>;
                    cluster: z.ZodOptional<z.ZodObject<{
                        "@type": z.ZodLiteral<"Cluster">;
                        label: z.ZodString;
                        cluster_id: z.ZodUUID;
                        peers: z.ZodArray<z.ZodUUID>;
                        ice_servers: z.ZodArray<z.ZodObject<{
                            "@type": z.ZodLiteral<"IceServer">;
                            urls: z.ZodUnion<readonly [z.ZodString, z.ZodArray<z.ZodString>]>;
                            username: z.ZodOptional<z.ZodString>;
                            credential: z.ZodOptional<z.ZodString>;
                        }, z.core.$strip>>;
                        signaling_servers: z.ZodArray<z.ZodObject<{
                            "@type": z.ZodLiteral<"SignalingServer">;
                            url: z.ZodURL;
                        }, z.core.$strip>>;
                        enable_loopback: z.ZodOptional<z.ZodBoolean>;
                    }, z.core.$strip>>;
                    recipe_id: z.ZodUUID;
                    publish_id: z.ZodUUID;
                    publisher_identity: z.ZodString;
                    canvas_id: z.ZodUUID;
                    viewport_id: z.ZodString;
                    create_timestamp: z.ZodISODateTime;
                    modify_timestamp: z.ZodISODateTime;
                    expiry_timestamp: z.ZodOptional<z.ZodISODateTime>;
                    "@type": z.ZodLiteral<"Recipe">;
                }, z.core.$strip>;
                recipe_link: z.ZodObject<{
                    "@type": z.ZodLiteral<"RecipeLink">;
                    recipe_id: z.ZodUUID;
                    ref_id: z.ZodOptional<z.ZodString>;
                    href: z.ZodURL;
                    expires: z.ZodOptional<z.ZodISODateTime>;
                    size: z.ZodNumber;
                    hash: z.ZodObject<{
                        "@type": z.ZodLiteral<"HashValue">;
                        method: z.ZodLiteral<"SHA256">;
                        hex: z.ZodString;
                    }, z.core.$strip>;
                    md5: z.ZodString;
                    integrity: z.ZodString;
                }, z.core.$strip>;
                s3_metadata: z.ZodRecord<z.ZodString, z.ZodUnknown>;
                s3_uri: z.ZodString;
                create_timestamp: z.ZodISODateTime;
                modify_timestamp: z.ZodISODateTime;
                expiry_timestamp: z.ZodNullable<z.ZodISODateTime>;
                is_expired: z.ZodBoolean;
            }, z.core.$strip>;
        }, z.core.$strip>;
    }, z.core.$strip>, z.ZodObject<{
        status: z.ZodLiteral<304>;
    }, z.core.$strip>]>, import("@orpc/contract").MergedErrorMap<Record<never, never>, Record<string, ErrorDefinition & {
        data: typeof ErrorResponseSchema;
    }>>, {
        routeErrors: {
            default: string;
            byName: Record<string, string>;
            request: {
                default: string;
                byName: {
                    RecipeDbBadRequestError: string;
                };
            };
            response: {
                default: string;
                byName: {
                    RecipeDbBadGatewayError: string;
                };
            };
        };
    } & Record<never, never>>;
    getRecipeLink: import("@orpc/contract").ContractProcedureBuilderWithInputOutput<z.ZodObject<{
        headers: z.ZodOptional<z.ZodObject<{
            'if-match': z.ZodOptional<z.ZodString>;
            'if-none-match': z.ZodOptional<z.ZodString>;
            'if-modified-since': z.ZodOptional<z.ZodString>;
            'if-unmodified-since': z.ZodOptional<z.ZodString>;
        }, z.core.$strip>>;
        params: z.ZodObject<{
            recipe_id: z.ZodString;
        }, z.core.$strip>;
    }, z.core.$strip>, z.ZodObject<{
        status: z.ZodLiteral<204>;
    }, z.core.$strip> | z.ZodObject<{
        status: z.ZodLiteral<200 | 201>;
        body: z.ZodObject<{
            '@type': z.ZodLiteral<"GetRecipeLinkResponse">;
            recipe_link: z.ZodObject<{
                "@type": z.ZodLiteral<"RecipeLink">;
                recipe_id: z.ZodUUID;
                ref_id: z.ZodOptional<z.ZodString>;
                href: z.ZodURL;
                expires: z.ZodOptional<z.ZodISODateTime>;
                size: z.ZodNumber;
                hash: z.ZodObject<{
                    "@type": z.ZodLiteral<"HashValue">;
                    method: z.ZodLiteral<"SHA256">;
                    hex: z.ZodString;
                }, z.core.$strip>;
                md5: z.ZodString;
                integrity: z.ZodString;
            }, z.core.$strip>;
        }, z.core.$strip>;
    }, z.core.$strip> | z.ZodUnion<readonly [z.ZodObject<{
        status: z.ZodLiteral<204>;
    }, z.core.$strip> | z.ZodObject<{
        status: z.ZodLiteral<200 | 201>;
        body: z.ZodObject<{
            '@type': z.ZodLiteral<"GetRecipeLinkResponse">;
            recipe_link: z.ZodObject<{
                "@type": z.ZodLiteral<"RecipeLink">;
                recipe_id: z.ZodUUID;
                ref_id: z.ZodOptional<z.ZodString>;
                href: z.ZodURL;
                expires: z.ZodOptional<z.ZodISODateTime>;
                size: z.ZodNumber;
                hash: z.ZodObject<{
                    "@type": z.ZodLiteral<"HashValue">;
                    method: z.ZodLiteral<"SHA256">;
                    hex: z.ZodString;
                }, z.core.$strip>;
                md5: z.ZodString;
                integrity: z.ZodString;
            }, z.core.$strip>;
        }, z.core.$strip>;
    }, z.core.$strip>, z.ZodObject<{
        status: z.ZodLiteral<304>;
    }, z.core.$strip>]>, import("@orpc/contract").MergedErrorMap<Record<never, never>, Record<string, ErrorDefinition & {
        data: typeof ErrorResponseSchema;
    }>>, {
        routeErrors: {
            default: string;
            byName: Record<string, string>;
            request: {
                default: string;
                byName: {
                    RecipeDbBadRequestError: string;
                };
            };
            response: {
                default: string;
                byName: {
                    RecipeDbBadGatewayError: string;
                };
            };
        };
    } & Record<never, never>>;
    getRecipeInput: import("@orpc/contract").ContractProcedureBuilderWithInputOutput<z.ZodObject<{
        headers: z.ZodOptional<z.ZodObject<{
            'if-match': z.ZodOptional<z.ZodString>;
            'if-none-match': z.ZodOptional<z.ZodString>;
            'if-modified-since': z.ZodOptional<z.ZodString>;
            'if-unmodified-since': z.ZodOptional<z.ZodString>;
        }, z.core.$strip>>;
        params: z.ZodObject<{
            recipe_id: z.ZodString;
        }, z.core.$strip>;
    }, z.core.$strip>, z.ZodObject<{
        status: z.ZodLiteral<204>;
    }, z.core.$strip> | z.ZodObject<{
        status: z.ZodLiteral<200 | 201>;
        body: z.ZodObject<{
            '@type': z.ZodLiteral<"GetRecipeInputResponse">;
            recipe_input: z.ZodObject<{
                "@type": z.ZodLiteral<"RecipeInputRecord">;
                tenant_id: z.ZodUUID;
                publish_id: z.ZodUUID;
                publisher_identity: z.ZodString;
                canvas_viewports: z.ZodArray<z.ZodObject<{
                    canvas_id: z.ZodUUID;
                    viewport_ids: z.ZodArray<z.ZodString>;
                    "@type": z.ZodLiteral<"CanvasViewportRecord">;
                    canvas_name: z.ZodOptional<z.ZodString>;
                    is_active: z.ZodBoolean;
                    is_latest: z.ZodBoolean;
                }, z.core.$strip>>;
                derived_playlists: z.ZodOptional<z.ZodArray<z.ZodObject<{
                    "@type": z.ZodLiteral<"DerivedPlaylistAssignment">;
                    scheduled_playlist_id: z.ZodUUID;
                    playlist: z.ZodObject<{
                        "@type": z.ZodLiteral<"Playlist">;
                        playlist_id: z.ZodUUID;
                        name: z.ZodString;
                        tags: z.ZodArray<z.ZodString>;
                        entries: z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
                            "@type": z.ZodLiteral<"HTMLImageElement">;
                            asset_id: z.ZodUUID;
                            derived_asset_id: z.ZodOptional<z.ZodUUID>;
                            version: z.ZodNumber;
                            name: z.ZodString;
                            href: z.ZodURL;
                            expires: z.ZodOptional<z.ZodISODateTime>;
                            size: z.ZodNumber;
                            hash: z.ZodObject<{
                                "@type": z.ZodLiteral<"HashValue">;
                                method: z.ZodLiteral<"SHA256">;
                                hex: z.ZodString;
                            }, z.core.$strip>;
                            md5: z.ZodString;
                            integrity: z.ZodString;
                            duration: z.ZodNumber;
                            params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                        }, z.core.$strip>, z.ZodObject<{
                            "@type": z.ZodLiteral<"HTMLVideoElement">;
                            asset_id: z.ZodUUID;
                            derived_asset_id: z.ZodOptional<z.ZodUUID>;
                            version: z.ZodNumber;
                            name: z.ZodString;
                            href: z.ZodURL;
                            expires: z.ZodOptional<z.ZodISODateTime>;
                            size: z.ZodNumber;
                            hash: z.ZodObject<{
                                "@type": z.ZodLiteral<"HashValue">;
                                method: z.ZodLiteral<"SHA256">;
                                hex: z.ZodString;
                            }, z.core.$strip>;
                            md5: z.ZodString;
                            integrity: z.ZodString;
                            duration: z.ZodNumber;
                            params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                        }, z.core.$strip>, z.ZodObject<{
                            "@type": z.ZodLiteral<"CustomElement">;
                            asset_id: z.ZodUUID;
                            derived_asset_id: z.ZodOptional<z.ZodUUID>;
                            version: z.ZodNumber;
                            name: z.ZodString;
                            href: z.ZodURL;
                            expires: z.ZodOptional<z.ZodISODateTime>;
                            size: z.ZodNumber;
                            hash: z.ZodObject<{
                                "@type": z.ZodLiteral<"HashValue">;
                                method: z.ZodLiteral<"SHA256">;
                                hex: z.ZodString;
                            }, z.core.$strip>;
                            md5: z.ZodString;
                            integrity: z.ZodString;
                            duration: z.ZodNumber;
                            params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                            sources: z.ZodOptional<z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
                                "@type": z.ZodLiteral<"HTMLImageElement">;
                                hash: z.ZodObject<{
                                    "@type": z.ZodLiteral<"HashValue">;
                                    method: z.ZodLiteral<"SHA256">;
                                    hex: z.ZodString;
                                }, z.core.$strip>;
                                asset_id: z.ZodUUID;
                                derived_asset_id: z.ZodOptional<z.ZodUUID>;
                                version: z.ZodNumber;
                                name: z.ZodString;
                                href: z.ZodURL;
                                expires: z.ZodOptional<z.ZodISODateTime>;
                                size: z.ZodNumber;
                                md5: z.ZodString;
                                integrity: z.ZodString;
                                params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                            }, z.core.$strip>, z.ZodObject<{
                                "@type": z.ZodLiteral<"HTMLVideoElement">;
                                hash: z.ZodObject<{
                                    "@type": z.ZodLiteral<"HashValue">;
                                    method: z.ZodLiteral<"SHA256">;
                                    hex: z.ZodString;
                                }, z.core.$strip>;
                                asset_id: z.ZodUUID;
                                derived_asset_id: z.ZodOptional<z.ZodUUID>;
                                version: z.ZodNumber;
                                name: z.ZodString;
                                href: z.ZodURL;
                                expires: z.ZodOptional<z.ZodISODateTime>;
                                size: z.ZodNumber;
                                md5: z.ZodString;
                                integrity: z.ZodString;
                                params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                            }, z.core.$strip>, z.ZodObject<{
                                "@type": z.ZodLiteral<"HTMLScriptElement">;
                                asset_id: z.ZodUUID;
                                version: z.ZodNumber;
                                name: z.ZodString;
                                href: z.ZodURL;
                                expires: z.ZodOptional<z.ZodISODateTime>;
                                size: z.ZodNumber;
                                hash: z.ZodObject<{
                                    "@type": z.ZodLiteral<"HashValue">;
                                    method: z.ZodLiteral<"SHA256">;
                                    hex: z.ZodString;
                                }, z.core.$strip>;
                                md5: z.ZodString;
                                integrity: z.ZodString;
                            }, z.core.$strip>]>>>;
                        }, z.core.$strip>]>>;
                        is_derived: z.ZodLiteral<true>;
                    }, z.core.$strip>;
                    viewports: z.ZodArray<z.ZodObject<{
                        "@type": z.ZodLiteral<"RecipeOutputDescriptor">;
                        canvas_id: z.ZodUUID;
                        viewport_id: z.ZodString;
                    }, z.core.$strip>>;
                }, z.core.$strip>>>;
                playlist_ids: z.ZodArray<z.ZodUUID>;
                asset_ids: z.ZodArray<z.ZodUUID>;
                system_tags: z.ZodArray<z.ZodString>;
                recipe_data: z.ZodObject<{
                    "@type": z.ZodLiteral<"RecipeBase">;
                    transition: z.ZodObject<{
                        "@type": z.ZodLiteral<"Transition">;
                        asset_id: z.ZodUUID;
                        version: z.ZodNumber;
                        name: z.ZodString;
                        href: z.ZodURL;
                        expires: z.ZodOptional<z.ZodISODateTime>;
                        size: z.ZodNumber;
                        hash: z.ZodObject<{
                            "@type": z.ZodLiteral<"HashValue">;
                            method: z.ZodLiteral<"SHA256">;
                            hex: z.ZodString;
                        }, z.core.$strip>;
                        md5: z.ZodString;
                        integrity: z.ZodString;
                        duration: z.ZodNumber;
                        params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                        sources: z.ZodOptional<z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
                            "@type": z.ZodLiteral<"HTMLImageElement">;
                            hash: z.ZodObject<{
                                "@type": z.ZodLiteral<"HashValue">;
                                method: z.ZodLiteral<"SHA256">;
                                hex: z.ZodString;
                            }, z.core.$strip>;
                            asset_id: z.ZodUUID;
                            derived_asset_id: z.ZodOptional<z.ZodUUID>;
                            version: z.ZodNumber;
                            name: z.ZodString;
                            href: z.ZodURL;
                            expires: z.ZodOptional<z.ZodISODateTime>;
                            size: z.ZodNumber;
                            md5: z.ZodString;
                            integrity: z.ZodString;
                            params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                        }, z.core.$strip>, z.ZodObject<{
                            "@type": z.ZodLiteral<"HTMLVideoElement">;
                            hash: z.ZodObject<{
                                "@type": z.ZodLiteral<"HashValue">;
                                method: z.ZodLiteral<"SHA256">;
                                hex: z.ZodString;
                            }, z.core.$strip>;
                            asset_id: z.ZodUUID;
                            derived_asset_id: z.ZodOptional<z.ZodUUID>;
                            version: z.ZodNumber;
                            name: z.ZodString;
                            href: z.ZodURL;
                            expires: z.ZodOptional<z.ZodISODateTime>;
                            size: z.ZodNumber;
                            md5: z.ZodString;
                            integrity: z.ZodString;
                            params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                        }, z.core.$strip>, z.ZodObject<{
                            "@type": z.ZodLiteral<"HTMLScriptElement">;
                            asset_id: z.ZodUUID;
                            version: z.ZodNumber;
                            name: z.ZodString;
                            href: z.ZodURL;
                            expires: z.ZodOptional<z.ZodISODateTime>;
                            size: z.ZodNumber;
                            hash: z.ZodObject<{
                                "@type": z.ZodLiteral<"HashValue">;
                                method: z.ZodLiteral<"SHA256">;
                                hex: z.ZodString;
                            }, z.core.$strip>;
                            md5: z.ZodString;
                            integrity: z.ZodString;
                        }, z.core.$strip>]>>>;
                    }, z.core.$strip>;
                    scheduled_playlists: z.ZodArray<z.ZodObject<{
                        "@type": z.ZodLiteral<"ScheduledPlaylist">;
                        scheduled_playlist_id: z.ZodUUID;
                        priority: z.ZodNumber;
                        start: z.ZodISODateTime;
                        time_zone: z.ZodString;
                        duration: z.ZodString;
                        playlist: z.ZodObject<{
                            "@type": z.ZodLiteral<"Playlist">;
                            playlist_id: z.ZodUUID;
                            name: z.ZodString;
                            tags: z.ZodArray<z.ZodString>;
                            is_derived: z.ZodDefault<z.ZodBoolean>;
                            entries: z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
                                "@type": z.ZodLiteral<"HTMLImageElement">;
                                asset_id: z.ZodUUID;
                                derived_asset_id: z.ZodOptional<z.ZodUUID>;
                                version: z.ZodNumber;
                                name: z.ZodString;
                                href: z.ZodURL;
                                expires: z.ZodOptional<z.ZodISODateTime>;
                                size: z.ZodNumber;
                                hash: z.ZodObject<{
                                    "@type": z.ZodLiteral<"HashValue">;
                                    method: z.ZodLiteral<"SHA256">;
                                    hex: z.ZodString;
                                }, z.core.$strip>;
                                md5: z.ZodString;
                                integrity: z.ZodString;
                                duration: z.ZodNumber;
                                params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                            }, z.core.$strip>, z.ZodObject<{
                                "@type": z.ZodLiteral<"HTMLVideoElement">;
                                asset_id: z.ZodUUID;
                                derived_asset_id: z.ZodOptional<z.ZodUUID>;
                                version: z.ZodNumber;
                                name: z.ZodString;
                                href: z.ZodURL;
                                expires: z.ZodOptional<z.ZodISODateTime>;
                                size: z.ZodNumber;
                                hash: z.ZodObject<{
                                    "@type": z.ZodLiteral<"HashValue">;
                                    method: z.ZodLiteral<"SHA256">;
                                    hex: z.ZodString;
                                }, z.core.$strip>;
                                md5: z.ZodString;
                                integrity: z.ZodString;
                                duration: z.ZodNumber;
                                params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                            }, z.core.$strip>, z.ZodObject<{
                                "@type": z.ZodLiteral<"CustomElement">;
                                asset_id: z.ZodUUID;
                                derived_asset_id: z.ZodOptional<z.ZodUUID>;
                                version: z.ZodNumber;
                                name: z.ZodString;
                                href: z.ZodURL;
                                expires: z.ZodOptional<z.ZodISODateTime>;
                                size: z.ZodNumber;
                                hash: z.ZodObject<{
                                    "@type": z.ZodLiteral<"HashValue">;
                                    method: z.ZodLiteral<"SHA256">;
                                    hex: z.ZodString;
                                }, z.core.$strip>;
                                md5: z.ZodString;
                                integrity: z.ZodString;
                                duration: z.ZodNumber;
                                params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                                sources: z.ZodOptional<z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
                                    "@type": z.ZodLiteral<"HTMLImageElement">;
                                    hash: z.ZodObject<{
                                        "@type": z.ZodLiteral<"HashValue">;
                                        method: z.ZodLiteral<"SHA256">;
                                        hex: z.ZodString;
                                    }, z.core.$strip>;
                                    asset_id: z.ZodUUID;
                                    derived_asset_id: z.ZodOptional<z.ZodUUID>;
                                    version: z.ZodNumber;
                                    name: z.ZodString;
                                    href: z.ZodURL;
                                    expires: z.ZodOptional<z.ZodISODateTime>;
                                    size: z.ZodNumber;
                                    md5: z.ZodString;
                                    integrity: z.ZodString;
                                    params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                                }, z.core.$strip>, z.ZodObject<{
                                    "@type": z.ZodLiteral<"HTMLVideoElement">;
                                    hash: z.ZodObject<{
                                        "@type": z.ZodLiteral<"HashValue">;
                                        method: z.ZodLiteral<"SHA256">;
                                        hex: z.ZodString;
                                    }, z.core.$strip>;
                                    asset_id: z.ZodUUID;
                                    derived_asset_id: z.ZodOptional<z.ZodUUID>;
                                    version: z.ZodNumber;
                                    name: z.ZodString;
                                    href: z.ZodURL;
                                    expires: z.ZodOptional<z.ZodISODateTime>;
                                    size: z.ZodNumber;
                                    md5: z.ZodString;
                                    integrity: z.ZodString;
                                    params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                                }, z.core.$strip>, z.ZodObject<{
                                    "@type": z.ZodLiteral<"HTMLScriptElement">;
                                    asset_id: z.ZodUUID;
                                    version: z.ZodNumber;
                                    name: z.ZodString;
                                    href: z.ZodURL;
                                    expires: z.ZodOptional<z.ZodISODateTime>;
                                    size: z.ZodNumber;
                                    hash: z.ZodObject<{
                                        "@type": z.ZodLiteral<"HashValue">;
                                        method: z.ZodLiteral<"SHA256">;
                                        hex: z.ZodString;
                                    }, z.core.$strip>;
                                    md5: z.ZodString;
                                    integrity: z.ZodString;
                                }, z.core.$strip>]>>>;
                            }, z.core.$strip>]>>;
                        }, z.core.$strip>;
                        recurrence_rules: z.ZodOptional<z.ZodArray<z.ZodObject<{
                            "@type": z.ZodLiteral<"RecurrenceRule">;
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
                            first_day_of_week: z.ZodOptional<z.ZodEnum<{
                                mo: "mo";
                                tu: "tu";
                                we: "we";
                                th: "th";
                                fr: "fr";
                                sa: "sa";
                                su: "su";
                            }>>;
                            by_day: z.ZodOptional<z.ZodArray<z.ZodObject<{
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
                            by_year_day: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
                            by_week_no: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
                            by_hour: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
                            by_minute: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
                            by_second: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
                            by_set_position: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
                            time_zone: z.ZodOptional<z.ZodString>;
                            times: z.ZodOptional<z.ZodNumber>;
                            until: z.ZodOptional<z.ZodISODateTime>;
                        }, z.core.$strip>>>;
                        recurrence_overrides: z.ZodOptional<z.ZodRecord<z.ZodISODateTime, z.ZodRecord<z.ZodString, z.ZodJSONSchema>>>;
                        once_on: z.ZodOptional<z.ZodObject<{
                            "@type": z.ZodLiteral<"DOMEvent">;
                            type: z.ZodString;
                            match: z.ZodObject<{
                                "@type": z.ZodLiteral<"MatchPattern">;
                                code: z.ZodString;
                            }, z.core.$strip>;
                        }, z.core.$strip>>;
                        enable_on: z.ZodOptional<z.ZodObject<{
                            "@type": z.ZodLiteral<"DOMEvent">;
                            type: z.ZodString;
                            match: z.ZodObject<{
                                "@type": z.ZodLiteral<"MatchPattern">;
                                code: z.ZodString;
                            }, z.core.$strip>;
                        }, z.core.$strip>>;
                        disable_on: z.ZodOptional<z.ZodObject<{
                            "@type": z.ZodLiteral<"DOMEvent">;
                            type: z.ZodString;
                            match: z.ZodObject<{
                                "@type": z.ZodLiteral<"MatchPattern">;
                                code: z.ZodString;
                            }, z.core.$strip>;
                        }, z.core.$strip>>;
                    }, z.core.$strip>>;
                    $defs: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodObject<{
                        "@type": z.ZodLiteral<"Playlist">;
                        playlist_id: z.ZodUUID;
                        name: z.ZodString;
                        tags: z.ZodArray<z.ZodString>;
                        is_derived: z.ZodDefault<z.ZodBoolean>;
                        entries: z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
                            "@type": z.ZodLiteral<"HTMLImageElement">;
                            asset_id: z.ZodUUID;
                            derived_asset_id: z.ZodOptional<z.ZodUUID>;
                            version: z.ZodNumber;
                            name: z.ZodString;
                            href: z.ZodURL;
                            expires: z.ZodOptional<z.ZodISODateTime>;
                            size: z.ZodNumber;
                            hash: z.ZodObject<{
                                "@type": z.ZodLiteral<"HashValue">;
                                method: z.ZodLiteral<"SHA256">;
                                hex: z.ZodString;
                            }, z.core.$strip>;
                            md5: z.ZodString;
                            integrity: z.ZodString;
                            duration: z.ZodNumber;
                            params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                        }, z.core.$strip>, z.ZodObject<{
                            "@type": z.ZodLiteral<"HTMLVideoElement">;
                            asset_id: z.ZodUUID;
                            derived_asset_id: z.ZodOptional<z.ZodUUID>;
                            version: z.ZodNumber;
                            name: z.ZodString;
                            href: z.ZodURL;
                            expires: z.ZodOptional<z.ZodISODateTime>;
                            size: z.ZodNumber;
                            hash: z.ZodObject<{
                                "@type": z.ZodLiteral<"HashValue">;
                                method: z.ZodLiteral<"SHA256">;
                                hex: z.ZodString;
                            }, z.core.$strip>;
                            md5: z.ZodString;
                            integrity: z.ZodString;
                            duration: z.ZodNumber;
                            params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                        }, z.core.$strip>, z.ZodObject<{
                            "@type": z.ZodLiteral<"CustomElement">;
                            asset_id: z.ZodUUID;
                            derived_asset_id: z.ZodOptional<z.ZodUUID>;
                            version: z.ZodNumber;
                            name: z.ZodString;
                            href: z.ZodURL;
                            expires: z.ZodOptional<z.ZodISODateTime>;
                            size: z.ZodNumber;
                            hash: z.ZodObject<{
                                "@type": z.ZodLiteral<"HashValue">;
                                method: z.ZodLiteral<"SHA256">;
                                hex: z.ZodString;
                            }, z.core.$strip>;
                            md5: z.ZodString;
                            integrity: z.ZodString;
                            duration: z.ZodNumber;
                            params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                            sources: z.ZodOptional<z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
                                "@type": z.ZodLiteral<"HTMLImageElement">;
                                hash: z.ZodObject<{
                                    "@type": z.ZodLiteral<"HashValue">;
                                    method: z.ZodLiteral<"SHA256">;
                                    hex: z.ZodString;
                                }, z.core.$strip>;
                                asset_id: z.ZodUUID;
                                derived_asset_id: z.ZodOptional<z.ZodUUID>;
                                version: z.ZodNumber;
                                name: z.ZodString;
                                href: z.ZodURL;
                                expires: z.ZodOptional<z.ZodISODateTime>;
                                size: z.ZodNumber;
                                md5: z.ZodString;
                                integrity: z.ZodString;
                                params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                            }, z.core.$strip>, z.ZodObject<{
                                "@type": z.ZodLiteral<"HTMLVideoElement">;
                                hash: z.ZodObject<{
                                    "@type": z.ZodLiteral<"HashValue">;
                                    method: z.ZodLiteral<"SHA256">;
                                    hex: z.ZodString;
                                }, z.core.$strip>;
                                asset_id: z.ZodUUID;
                                derived_asset_id: z.ZodOptional<z.ZodUUID>;
                                version: z.ZodNumber;
                                name: z.ZodString;
                                href: z.ZodURL;
                                expires: z.ZodOptional<z.ZodISODateTime>;
                                size: z.ZodNumber;
                                md5: z.ZodString;
                                integrity: z.ZodString;
                                params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                            }, z.core.$strip>, z.ZodObject<{
                                "@type": z.ZodLiteral<"HTMLScriptElement">;
                                asset_id: z.ZodUUID;
                                version: z.ZodNumber;
                                name: z.ZodString;
                                href: z.ZodURL;
                                expires: z.ZodOptional<z.ZodISODateTime>;
                                size: z.ZodNumber;
                                hash: z.ZodObject<{
                                    "@type": z.ZodLiteral<"HashValue">;
                                    method: z.ZodLiteral<"SHA256">;
                                    hex: z.ZodString;
                                }, z.core.$strip>;
                                md5: z.ZodString;
                                integrity: z.ZodString;
                            }, z.core.$strip>]>>>;
                        }, z.core.$strip>]>>;
                    }, z.core.$strip>>>;
                    cluster: z.ZodOptional<z.ZodObject<{
                        "@type": z.ZodLiteral<"Cluster">;
                        label: z.ZodString;
                        cluster_id: z.ZodUUID;
                        peers: z.ZodArray<z.ZodUUID>;
                        ice_servers: z.ZodArray<z.ZodObject<{
                            "@type": z.ZodLiteral<"IceServer">;
                            urls: z.ZodUnion<readonly [z.ZodString, z.ZodArray<z.ZodString>]>;
                            username: z.ZodOptional<z.ZodString>;
                            credential: z.ZodOptional<z.ZodString>;
                        }, z.core.$strip>>;
                        signaling_servers: z.ZodArray<z.ZodObject<{
                            "@type": z.ZodLiteral<"SignalingServer">;
                            url: z.ZodURL;
                        }, z.core.$strip>>;
                        enable_loopback: z.ZodOptional<z.ZodBoolean>;
                    }, z.core.$strip>>;
                }, z.core.$strip>;
                create_timestamp: z.ZodISODateTime;
                modify_timestamp: z.ZodISODateTime;
                expiry_timestamp: z.ZodNullable<z.ZodISODateTime>;
                is_expired: z.ZodBoolean;
            }, z.core.$strip>;
        }, z.core.$strip>;
    }, z.core.$strip> | z.ZodUnion<readonly [z.ZodObject<{
        status: z.ZodLiteral<204>;
    }, z.core.$strip> | z.ZodObject<{
        status: z.ZodLiteral<200 | 201>;
        body: z.ZodObject<{
            '@type': z.ZodLiteral<"GetRecipeInputResponse">;
            recipe_input: z.ZodObject<{
                "@type": z.ZodLiteral<"RecipeInputRecord">;
                tenant_id: z.ZodUUID;
                publish_id: z.ZodUUID;
                publisher_identity: z.ZodString;
                canvas_viewports: z.ZodArray<z.ZodObject<{
                    canvas_id: z.ZodUUID;
                    viewport_ids: z.ZodArray<z.ZodString>;
                    "@type": z.ZodLiteral<"CanvasViewportRecord">;
                    canvas_name: z.ZodOptional<z.ZodString>;
                    is_active: z.ZodBoolean;
                    is_latest: z.ZodBoolean;
                }, z.core.$strip>>;
                derived_playlists: z.ZodOptional<z.ZodArray<z.ZodObject<{
                    "@type": z.ZodLiteral<"DerivedPlaylistAssignment">;
                    scheduled_playlist_id: z.ZodUUID;
                    playlist: z.ZodObject<{
                        "@type": z.ZodLiteral<"Playlist">;
                        playlist_id: z.ZodUUID;
                        name: z.ZodString;
                        tags: z.ZodArray<z.ZodString>;
                        entries: z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
                            "@type": z.ZodLiteral<"HTMLImageElement">;
                            asset_id: z.ZodUUID;
                            derived_asset_id: z.ZodOptional<z.ZodUUID>;
                            version: z.ZodNumber;
                            name: z.ZodString;
                            href: z.ZodURL;
                            expires: z.ZodOptional<z.ZodISODateTime>;
                            size: z.ZodNumber;
                            hash: z.ZodObject<{
                                "@type": z.ZodLiteral<"HashValue">;
                                method: z.ZodLiteral<"SHA256">;
                                hex: z.ZodString;
                            }, z.core.$strip>;
                            md5: z.ZodString;
                            integrity: z.ZodString;
                            duration: z.ZodNumber;
                            params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                        }, z.core.$strip>, z.ZodObject<{
                            "@type": z.ZodLiteral<"HTMLVideoElement">;
                            asset_id: z.ZodUUID;
                            derived_asset_id: z.ZodOptional<z.ZodUUID>;
                            version: z.ZodNumber;
                            name: z.ZodString;
                            href: z.ZodURL;
                            expires: z.ZodOptional<z.ZodISODateTime>;
                            size: z.ZodNumber;
                            hash: z.ZodObject<{
                                "@type": z.ZodLiteral<"HashValue">;
                                method: z.ZodLiteral<"SHA256">;
                                hex: z.ZodString;
                            }, z.core.$strip>;
                            md5: z.ZodString;
                            integrity: z.ZodString;
                            duration: z.ZodNumber;
                            params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                        }, z.core.$strip>, z.ZodObject<{
                            "@type": z.ZodLiteral<"CustomElement">;
                            asset_id: z.ZodUUID;
                            derived_asset_id: z.ZodOptional<z.ZodUUID>;
                            version: z.ZodNumber;
                            name: z.ZodString;
                            href: z.ZodURL;
                            expires: z.ZodOptional<z.ZodISODateTime>;
                            size: z.ZodNumber;
                            hash: z.ZodObject<{
                                "@type": z.ZodLiteral<"HashValue">;
                                method: z.ZodLiteral<"SHA256">;
                                hex: z.ZodString;
                            }, z.core.$strip>;
                            md5: z.ZodString;
                            integrity: z.ZodString;
                            duration: z.ZodNumber;
                            params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                            sources: z.ZodOptional<z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
                                "@type": z.ZodLiteral<"HTMLImageElement">;
                                hash: z.ZodObject<{
                                    "@type": z.ZodLiteral<"HashValue">;
                                    method: z.ZodLiteral<"SHA256">;
                                    hex: z.ZodString;
                                }, z.core.$strip>;
                                asset_id: z.ZodUUID;
                                derived_asset_id: z.ZodOptional<z.ZodUUID>;
                                version: z.ZodNumber;
                                name: z.ZodString;
                                href: z.ZodURL;
                                expires: z.ZodOptional<z.ZodISODateTime>;
                                size: z.ZodNumber;
                                md5: z.ZodString;
                                integrity: z.ZodString;
                                params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                            }, z.core.$strip>, z.ZodObject<{
                                "@type": z.ZodLiteral<"HTMLVideoElement">;
                                hash: z.ZodObject<{
                                    "@type": z.ZodLiteral<"HashValue">;
                                    method: z.ZodLiteral<"SHA256">;
                                    hex: z.ZodString;
                                }, z.core.$strip>;
                                asset_id: z.ZodUUID;
                                derived_asset_id: z.ZodOptional<z.ZodUUID>;
                                version: z.ZodNumber;
                                name: z.ZodString;
                                href: z.ZodURL;
                                expires: z.ZodOptional<z.ZodISODateTime>;
                                size: z.ZodNumber;
                                md5: z.ZodString;
                                integrity: z.ZodString;
                                params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                            }, z.core.$strip>, z.ZodObject<{
                                "@type": z.ZodLiteral<"HTMLScriptElement">;
                                asset_id: z.ZodUUID;
                                version: z.ZodNumber;
                                name: z.ZodString;
                                href: z.ZodURL;
                                expires: z.ZodOptional<z.ZodISODateTime>;
                                size: z.ZodNumber;
                                hash: z.ZodObject<{
                                    "@type": z.ZodLiteral<"HashValue">;
                                    method: z.ZodLiteral<"SHA256">;
                                    hex: z.ZodString;
                                }, z.core.$strip>;
                                md5: z.ZodString;
                                integrity: z.ZodString;
                            }, z.core.$strip>]>>>;
                        }, z.core.$strip>]>>;
                        is_derived: z.ZodLiteral<true>;
                    }, z.core.$strip>;
                    viewports: z.ZodArray<z.ZodObject<{
                        "@type": z.ZodLiteral<"RecipeOutputDescriptor">;
                        canvas_id: z.ZodUUID;
                        viewport_id: z.ZodString;
                    }, z.core.$strip>>;
                }, z.core.$strip>>>;
                playlist_ids: z.ZodArray<z.ZodUUID>;
                asset_ids: z.ZodArray<z.ZodUUID>;
                system_tags: z.ZodArray<z.ZodString>;
                recipe_data: z.ZodObject<{
                    "@type": z.ZodLiteral<"RecipeBase">;
                    transition: z.ZodObject<{
                        "@type": z.ZodLiteral<"Transition">;
                        asset_id: z.ZodUUID;
                        version: z.ZodNumber;
                        name: z.ZodString;
                        href: z.ZodURL;
                        expires: z.ZodOptional<z.ZodISODateTime>;
                        size: z.ZodNumber;
                        hash: z.ZodObject<{
                            "@type": z.ZodLiteral<"HashValue">;
                            method: z.ZodLiteral<"SHA256">;
                            hex: z.ZodString;
                        }, z.core.$strip>;
                        md5: z.ZodString;
                        integrity: z.ZodString;
                        duration: z.ZodNumber;
                        params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                        sources: z.ZodOptional<z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
                            "@type": z.ZodLiteral<"HTMLImageElement">;
                            hash: z.ZodObject<{
                                "@type": z.ZodLiteral<"HashValue">;
                                method: z.ZodLiteral<"SHA256">;
                                hex: z.ZodString;
                            }, z.core.$strip>;
                            asset_id: z.ZodUUID;
                            derived_asset_id: z.ZodOptional<z.ZodUUID>;
                            version: z.ZodNumber;
                            name: z.ZodString;
                            href: z.ZodURL;
                            expires: z.ZodOptional<z.ZodISODateTime>;
                            size: z.ZodNumber;
                            md5: z.ZodString;
                            integrity: z.ZodString;
                            params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                        }, z.core.$strip>, z.ZodObject<{
                            "@type": z.ZodLiteral<"HTMLVideoElement">;
                            hash: z.ZodObject<{
                                "@type": z.ZodLiteral<"HashValue">;
                                method: z.ZodLiteral<"SHA256">;
                                hex: z.ZodString;
                            }, z.core.$strip>;
                            asset_id: z.ZodUUID;
                            derived_asset_id: z.ZodOptional<z.ZodUUID>;
                            version: z.ZodNumber;
                            name: z.ZodString;
                            href: z.ZodURL;
                            expires: z.ZodOptional<z.ZodISODateTime>;
                            size: z.ZodNumber;
                            md5: z.ZodString;
                            integrity: z.ZodString;
                            params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                        }, z.core.$strip>, z.ZodObject<{
                            "@type": z.ZodLiteral<"HTMLScriptElement">;
                            asset_id: z.ZodUUID;
                            version: z.ZodNumber;
                            name: z.ZodString;
                            href: z.ZodURL;
                            expires: z.ZodOptional<z.ZodISODateTime>;
                            size: z.ZodNumber;
                            hash: z.ZodObject<{
                                "@type": z.ZodLiteral<"HashValue">;
                                method: z.ZodLiteral<"SHA256">;
                                hex: z.ZodString;
                            }, z.core.$strip>;
                            md5: z.ZodString;
                            integrity: z.ZodString;
                        }, z.core.$strip>]>>>;
                    }, z.core.$strip>;
                    scheduled_playlists: z.ZodArray<z.ZodObject<{
                        "@type": z.ZodLiteral<"ScheduledPlaylist">;
                        scheduled_playlist_id: z.ZodUUID;
                        priority: z.ZodNumber;
                        start: z.ZodISODateTime;
                        time_zone: z.ZodString;
                        duration: z.ZodString;
                        playlist: z.ZodObject<{
                            "@type": z.ZodLiteral<"Playlist">;
                            playlist_id: z.ZodUUID;
                            name: z.ZodString;
                            tags: z.ZodArray<z.ZodString>;
                            is_derived: z.ZodDefault<z.ZodBoolean>;
                            entries: z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
                                "@type": z.ZodLiteral<"HTMLImageElement">;
                                asset_id: z.ZodUUID;
                                derived_asset_id: z.ZodOptional<z.ZodUUID>;
                                version: z.ZodNumber;
                                name: z.ZodString;
                                href: z.ZodURL;
                                expires: z.ZodOptional<z.ZodISODateTime>;
                                size: z.ZodNumber;
                                hash: z.ZodObject<{
                                    "@type": z.ZodLiteral<"HashValue">;
                                    method: z.ZodLiteral<"SHA256">;
                                    hex: z.ZodString;
                                }, z.core.$strip>;
                                md5: z.ZodString;
                                integrity: z.ZodString;
                                duration: z.ZodNumber;
                                params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                            }, z.core.$strip>, z.ZodObject<{
                                "@type": z.ZodLiteral<"HTMLVideoElement">;
                                asset_id: z.ZodUUID;
                                derived_asset_id: z.ZodOptional<z.ZodUUID>;
                                version: z.ZodNumber;
                                name: z.ZodString;
                                href: z.ZodURL;
                                expires: z.ZodOptional<z.ZodISODateTime>;
                                size: z.ZodNumber;
                                hash: z.ZodObject<{
                                    "@type": z.ZodLiteral<"HashValue">;
                                    method: z.ZodLiteral<"SHA256">;
                                    hex: z.ZodString;
                                }, z.core.$strip>;
                                md5: z.ZodString;
                                integrity: z.ZodString;
                                duration: z.ZodNumber;
                                params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                            }, z.core.$strip>, z.ZodObject<{
                                "@type": z.ZodLiteral<"CustomElement">;
                                asset_id: z.ZodUUID;
                                derived_asset_id: z.ZodOptional<z.ZodUUID>;
                                version: z.ZodNumber;
                                name: z.ZodString;
                                href: z.ZodURL;
                                expires: z.ZodOptional<z.ZodISODateTime>;
                                size: z.ZodNumber;
                                hash: z.ZodObject<{
                                    "@type": z.ZodLiteral<"HashValue">;
                                    method: z.ZodLiteral<"SHA256">;
                                    hex: z.ZodString;
                                }, z.core.$strip>;
                                md5: z.ZodString;
                                integrity: z.ZodString;
                                duration: z.ZodNumber;
                                params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                                sources: z.ZodOptional<z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
                                    "@type": z.ZodLiteral<"HTMLImageElement">;
                                    hash: z.ZodObject<{
                                        "@type": z.ZodLiteral<"HashValue">;
                                        method: z.ZodLiteral<"SHA256">;
                                        hex: z.ZodString;
                                    }, z.core.$strip>;
                                    asset_id: z.ZodUUID;
                                    derived_asset_id: z.ZodOptional<z.ZodUUID>;
                                    version: z.ZodNumber;
                                    name: z.ZodString;
                                    href: z.ZodURL;
                                    expires: z.ZodOptional<z.ZodISODateTime>;
                                    size: z.ZodNumber;
                                    md5: z.ZodString;
                                    integrity: z.ZodString;
                                    params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                                }, z.core.$strip>, z.ZodObject<{
                                    "@type": z.ZodLiteral<"HTMLVideoElement">;
                                    hash: z.ZodObject<{
                                        "@type": z.ZodLiteral<"HashValue">;
                                        method: z.ZodLiteral<"SHA256">;
                                        hex: z.ZodString;
                                    }, z.core.$strip>;
                                    asset_id: z.ZodUUID;
                                    derived_asset_id: z.ZodOptional<z.ZodUUID>;
                                    version: z.ZodNumber;
                                    name: z.ZodString;
                                    href: z.ZodURL;
                                    expires: z.ZodOptional<z.ZodISODateTime>;
                                    size: z.ZodNumber;
                                    md5: z.ZodString;
                                    integrity: z.ZodString;
                                    params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                                }, z.core.$strip>, z.ZodObject<{
                                    "@type": z.ZodLiteral<"HTMLScriptElement">;
                                    asset_id: z.ZodUUID;
                                    version: z.ZodNumber;
                                    name: z.ZodString;
                                    href: z.ZodURL;
                                    expires: z.ZodOptional<z.ZodISODateTime>;
                                    size: z.ZodNumber;
                                    hash: z.ZodObject<{
                                        "@type": z.ZodLiteral<"HashValue">;
                                        method: z.ZodLiteral<"SHA256">;
                                        hex: z.ZodString;
                                    }, z.core.$strip>;
                                    md5: z.ZodString;
                                    integrity: z.ZodString;
                                }, z.core.$strip>]>>>;
                            }, z.core.$strip>]>>;
                        }, z.core.$strip>;
                        recurrence_rules: z.ZodOptional<z.ZodArray<z.ZodObject<{
                            "@type": z.ZodLiteral<"RecurrenceRule">;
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
                            first_day_of_week: z.ZodOptional<z.ZodEnum<{
                                mo: "mo";
                                tu: "tu";
                                we: "we";
                                th: "th";
                                fr: "fr";
                                sa: "sa";
                                su: "su";
                            }>>;
                            by_day: z.ZodOptional<z.ZodArray<z.ZodObject<{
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
                            by_year_day: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
                            by_week_no: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
                            by_hour: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
                            by_minute: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
                            by_second: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
                            by_set_position: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
                            time_zone: z.ZodOptional<z.ZodString>;
                            times: z.ZodOptional<z.ZodNumber>;
                            until: z.ZodOptional<z.ZodISODateTime>;
                        }, z.core.$strip>>>;
                        recurrence_overrides: z.ZodOptional<z.ZodRecord<z.ZodISODateTime, z.ZodRecord<z.ZodString, z.ZodJSONSchema>>>;
                        once_on: z.ZodOptional<z.ZodObject<{
                            "@type": z.ZodLiteral<"DOMEvent">;
                            type: z.ZodString;
                            match: z.ZodObject<{
                                "@type": z.ZodLiteral<"MatchPattern">;
                                code: z.ZodString;
                            }, z.core.$strip>;
                        }, z.core.$strip>>;
                        enable_on: z.ZodOptional<z.ZodObject<{
                            "@type": z.ZodLiteral<"DOMEvent">;
                            type: z.ZodString;
                            match: z.ZodObject<{
                                "@type": z.ZodLiteral<"MatchPattern">;
                                code: z.ZodString;
                            }, z.core.$strip>;
                        }, z.core.$strip>>;
                        disable_on: z.ZodOptional<z.ZodObject<{
                            "@type": z.ZodLiteral<"DOMEvent">;
                            type: z.ZodString;
                            match: z.ZodObject<{
                                "@type": z.ZodLiteral<"MatchPattern">;
                                code: z.ZodString;
                            }, z.core.$strip>;
                        }, z.core.$strip>>;
                    }, z.core.$strip>>;
                    $defs: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodObject<{
                        "@type": z.ZodLiteral<"Playlist">;
                        playlist_id: z.ZodUUID;
                        name: z.ZodString;
                        tags: z.ZodArray<z.ZodString>;
                        is_derived: z.ZodDefault<z.ZodBoolean>;
                        entries: z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
                            "@type": z.ZodLiteral<"HTMLImageElement">;
                            asset_id: z.ZodUUID;
                            derived_asset_id: z.ZodOptional<z.ZodUUID>;
                            version: z.ZodNumber;
                            name: z.ZodString;
                            href: z.ZodURL;
                            expires: z.ZodOptional<z.ZodISODateTime>;
                            size: z.ZodNumber;
                            hash: z.ZodObject<{
                                "@type": z.ZodLiteral<"HashValue">;
                                method: z.ZodLiteral<"SHA256">;
                                hex: z.ZodString;
                            }, z.core.$strip>;
                            md5: z.ZodString;
                            integrity: z.ZodString;
                            duration: z.ZodNumber;
                            params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                        }, z.core.$strip>, z.ZodObject<{
                            "@type": z.ZodLiteral<"HTMLVideoElement">;
                            asset_id: z.ZodUUID;
                            derived_asset_id: z.ZodOptional<z.ZodUUID>;
                            version: z.ZodNumber;
                            name: z.ZodString;
                            href: z.ZodURL;
                            expires: z.ZodOptional<z.ZodISODateTime>;
                            size: z.ZodNumber;
                            hash: z.ZodObject<{
                                "@type": z.ZodLiteral<"HashValue">;
                                method: z.ZodLiteral<"SHA256">;
                                hex: z.ZodString;
                            }, z.core.$strip>;
                            md5: z.ZodString;
                            integrity: z.ZodString;
                            duration: z.ZodNumber;
                            params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                        }, z.core.$strip>, z.ZodObject<{
                            "@type": z.ZodLiteral<"CustomElement">;
                            asset_id: z.ZodUUID;
                            derived_asset_id: z.ZodOptional<z.ZodUUID>;
                            version: z.ZodNumber;
                            name: z.ZodString;
                            href: z.ZodURL;
                            expires: z.ZodOptional<z.ZodISODateTime>;
                            size: z.ZodNumber;
                            hash: z.ZodObject<{
                                "@type": z.ZodLiteral<"HashValue">;
                                method: z.ZodLiteral<"SHA256">;
                                hex: z.ZodString;
                            }, z.core.$strip>;
                            md5: z.ZodString;
                            integrity: z.ZodString;
                            duration: z.ZodNumber;
                            params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                            sources: z.ZodOptional<z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
                                "@type": z.ZodLiteral<"HTMLImageElement">;
                                hash: z.ZodObject<{
                                    "@type": z.ZodLiteral<"HashValue">;
                                    method: z.ZodLiteral<"SHA256">;
                                    hex: z.ZodString;
                                }, z.core.$strip>;
                                asset_id: z.ZodUUID;
                                derived_asset_id: z.ZodOptional<z.ZodUUID>;
                                version: z.ZodNumber;
                                name: z.ZodString;
                                href: z.ZodURL;
                                expires: z.ZodOptional<z.ZodISODateTime>;
                                size: z.ZodNumber;
                                md5: z.ZodString;
                                integrity: z.ZodString;
                                params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                            }, z.core.$strip>, z.ZodObject<{
                                "@type": z.ZodLiteral<"HTMLVideoElement">;
                                hash: z.ZodObject<{
                                    "@type": z.ZodLiteral<"HashValue">;
                                    method: z.ZodLiteral<"SHA256">;
                                    hex: z.ZodString;
                                }, z.core.$strip>;
                                asset_id: z.ZodUUID;
                                derived_asset_id: z.ZodOptional<z.ZodUUID>;
                                version: z.ZodNumber;
                                name: z.ZodString;
                                href: z.ZodURL;
                                expires: z.ZodOptional<z.ZodISODateTime>;
                                size: z.ZodNumber;
                                md5: z.ZodString;
                                integrity: z.ZodString;
                                params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                            }, z.core.$strip>, z.ZodObject<{
                                "@type": z.ZodLiteral<"HTMLScriptElement">;
                                asset_id: z.ZodUUID;
                                version: z.ZodNumber;
                                name: z.ZodString;
                                href: z.ZodURL;
                                expires: z.ZodOptional<z.ZodISODateTime>;
                                size: z.ZodNumber;
                                hash: z.ZodObject<{
                                    "@type": z.ZodLiteral<"HashValue">;
                                    method: z.ZodLiteral<"SHA256">;
                                    hex: z.ZodString;
                                }, z.core.$strip>;
                                md5: z.ZodString;
                                integrity: z.ZodString;
                            }, z.core.$strip>]>>>;
                        }, z.core.$strip>]>>;
                    }, z.core.$strip>>>;
                    cluster: z.ZodOptional<z.ZodObject<{
                        "@type": z.ZodLiteral<"Cluster">;
                        label: z.ZodString;
                        cluster_id: z.ZodUUID;
                        peers: z.ZodArray<z.ZodUUID>;
                        ice_servers: z.ZodArray<z.ZodObject<{
                            "@type": z.ZodLiteral<"IceServer">;
                            urls: z.ZodUnion<readonly [z.ZodString, z.ZodArray<z.ZodString>]>;
                            username: z.ZodOptional<z.ZodString>;
                            credential: z.ZodOptional<z.ZodString>;
                        }, z.core.$strip>>;
                        signaling_servers: z.ZodArray<z.ZodObject<{
                            "@type": z.ZodLiteral<"SignalingServer">;
                            url: z.ZodURL;
                        }, z.core.$strip>>;
                        enable_loopback: z.ZodOptional<z.ZodBoolean>;
                    }, z.core.$strip>>;
                }, z.core.$strip>;
                create_timestamp: z.ZodISODateTime;
                modify_timestamp: z.ZodISODateTime;
                expiry_timestamp: z.ZodNullable<z.ZodISODateTime>;
                is_expired: z.ZodBoolean;
            }, z.core.$strip>;
        }, z.core.$strip>;
    }, z.core.$strip>, z.ZodObject<{
        status: z.ZodLiteral<304>;
    }, z.core.$strip>]>, import("@orpc/contract").MergedErrorMap<Record<never, never>, Record<string, ErrorDefinition & {
        data: typeof ErrorResponseSchema;
    }>>, {
        routeErrors: {
            default: string;
            byName: Record<string, string>;
            request: {
                default: string;
                byName: {
                    RecipeDbBadRequestError: string;
                };
            };
            response: {
                default: string;
                byName: {
                    RecipeDbBadGatewayError: string;
                };
            };
        };
    } & Record<never, never>>;
    listInputs: import("@orpc/contract").ContractProcedureBuilderWithInputOutput<z.ZodObject<{
        headers: z.ZodOptional<z.ZodObject<{
            'if-match': z.ZodOptional<z.ZodString>;
            'if-none-match': z.ZodOptional<z.ZodString>;
            'if-modified-since': z.ZodOptional<z.ZodString>;
            'if-unmodified-since': z.ZodOptional<z.ZodString>;
        }, z.core.$strip>>;
        query: z.ZodObject<{
            max_results: z.ZodOptional<z.ZodString>;
            next_token: z.ZodOptional<z.ZodString>;
            sort_by: z.ZodOptional<z.ZodString>;
            sort_dir: z.ZodOptional<z.ZodString>;
            validity: z.ZodOptional<z.ZodString>;
            recipe_id: z.ZodOptional<z.ZodArray<z.ZodString>>;
            publish_id: z.ZodOptional<z.ZodArray<z.ZodString>>;
            canvas_id: z.ZodOptional<z.ZodArray<z.ZodString>>;
            viewport_id: z.ZodOptional<z.ZodArray<z.ZodString>>;
            playlist_id: z.ZodOptional<z.ZodArray<z.ZodString>>;
            asset_id: z.ZodOptional<z.ZodArray<z.ZodString>>;
            tags: z.ZodOptional<z.ZodArray<z.ZodString>>;
        }, z.core.$strip>;
    }, z.core.$strip>, z.ZodObject<{
        status: z.ZodLiteral<204>;
    }, z.core.$strip> | z.ZodObject<{
        status: z.ZodLiteral<200 | 201>;
        body: z.ZodObject<{
            '@type': z.ZodLiteral<"ListRecipeInputsResponse">;
            recipe_inputs: z.ZodArray<z.ZodObject<{
                "@type": z.ZodLiteral<"RecipeInputRecord">;
                tenant_id: z.ZodUUID;
                publish_id: z.ZodUUID;
                publisher_identity: z.ZodString;
                canvas_viewports: z.ZodArray<z.ZodObject<{
                    canvas_id: z.ZodUUID;
                    viewport_ids: z.ZodArray<z.ZodString>;
                    "@type": z.ZodLiteral<"CanvasViewportRecord">;
                    canvas_name: z.ZodOptional<z.ZodString>;
                    is_active: z.ZodBoolean;
                    is_latest: z.ZodBoolean;
                }, z.core.$strip>>;
                derived_playlists: z.ZodOptional<z.ZodArray<z.ZodObject<{
                    "@type": z.ZodLiteral<"DerivedPlaylistAssignment">;
                    scheduled_playlist_id: z.ZodUUID;
                    playlist: z.ZodObject<{
                        "@type": z.ZodLiteral<"Playlist">;
                        playlist_id: z.ZodUUID;
                        name: z.ZodString;
                        tags: z.ZodArray<z.ZodString>;
                        entries: z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
                            "@type": z.ZodLiteral<"HTMLImageElement">;
                            asset_id: z.ZodUUID;
                            derived_asset_id: z.ZodOptional<z.ZodUUID>;
                            version: z.ZodNumber;
                            name: z.ZodString;
                            href: z.ZodURL;
                            expires: z.ZodOptional<z.ZodISODateTime>;
                            size: z.ZodNumber;
                            hash: z.ZodObject<{
                                "@type": z.ZodLiteral<"HashValue">;
                                method: z.ZodLiteral<"SHA256">;
                                hex: z.ZodString;
                            }, z.core.$strip>;
                            md5: z.ZodString;
                            integrity: z.ZodString;
                            duration: z.ZodNumber;
                            params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                        }, z.core.$strip>, z.ZodObject<{
                            "@type": z.ZodLiteral<"HTMLVideoElement">;
                            asset_id: z.ZodUUID;
                            derived_asset_id: z.ZodOptional<z.ZodUUID>;
                            version: z.ZodNumber;
                            name: z.ZodString;
                            href: z.ZodURL;
                            expires: z.ZodOptional<z.ZodISODateTime>;
                            size: z.ZodNumber;
                            hash: z.ZodObject<{
                                "@type": z.ZodLiteral<"HashValue">;
                                method: z.ZodLiteral<"SHA256">;
                                hex: z.ZodString;
                            }, z.core.$strip>;
                            md5: z.ZodString;
                            integrity: z.ZodString;
                            duration: z.ZodNumber;
                            params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                        }, z.core.$strip>, z.ZodObject<{
                            "@type": z.ZodLiteral<"CustomElement">;
                            asset_id: z.ZodUUID;
                            derived_asset_id: z.ZodOptional<z.ZodUUID>;
                            version: z.ZodNumber;
                            name: z.ZodString;
                            href: z.ZodURL;
                            expires: z.ZodOptional<z.ZodISODateTime>;
                            size: z.ZodNumber;
                            hash: z.ZodObject<{
                                "@type": z.ZodLiteral<"HashValue">;
                                method: z.ZodLiteral<"SHA256">;
                                hex: z.ZodString;
                            }, z.core.$strip>;
                            md5: z.ZodString;
                            integrity: z.ZodString;
                            duration: z.ZodNumber;
                            params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                            sources: z.ZodOptional<z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
                                "@type": z.ZodLiteral<"HTMLImageElement">;
                                hash: z.ZodObject<{
                                    "@type": z.ZodLiteral<"HashValue">;
                                    method: z.ZodLiteral<"SHA256">;
                                    hex: z.ZodString;
                                }, z.core.$strip>;
                                asset_id: z.ZodUUID;
                                derived_asset_id: z.ZodOptional<z.ZodUUID>;
                                version: z.ZodNumber;
                                name: z.ZodString;
                                href: z.ZodURL;
                                expires: z.ZodOptional<z.ZodISODateTime>;
                                size: z.ZodNumber;
                                md5: z.ZodString;
                                integrity: z.ZodString;
                                params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                            }, z.core.$strip>, z.ZodObject<{
                                "@type": z.ZodLiteral<"HTMLVideoElement">;
                                hash: z.ZodObject<{
                                    "@type": z.ZodLiteral<"HashValue">;
                                    method: z.ZodLiteral<"SHA256">;
                                    hex: z.ZodString;
                                }, z.core.$strip>;
                                asset_id: z.ZodUUID;
                                derived_asset_id: z.ZodOptional<z.ZodUUID>;
                                version: z.ZodNumber;
                                name: z.ZodString;
                                href: z.ZodURL;
                                expires: z.ZodOptional<z.ZodISODateTime>;
                                size: z.ZodNumber;
                                md5: z.ZodString;
                                integrity: z.ZodString;
                                params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                            }, z.core.$strip>, z.ZodObject<{
                                "@type": z.ZodLiteral<"HTMLScriptElement">;
                                asset_id: z.ZodUUID;
                                version: z.ZodNumber;
                                name: z.ZodString;
                                href: z.ZodURL;
                                expires: z.ZodOptional<z.ZodISODateTime>;
                                size: z.ZodNumber;
                                hash: z.ZodObject<{
                                    "@type": z.ZodLiteral<"HashValue">;
                                    method: z.ZodLiteral<"SHA256">;
                                    hex: z.ZodString;
                                }, z.core.$strip>;
                                md5: z.ZodString;
                                integrity: z.ZodString;
                            }, z.core.$strip>]>>>;
                        }, z.core.$strip>]>>;
                        is_derived: z.ZodLiteral<true>;
                    }, z.core.$strip>;
                    viewports: z.ZodArray<z.ZodObject<{
                        "@type": z.ZodLiteral<"RecipeOutputDescriptor">;
                        canvas_id: z.ZodUUID;
                        viewport_id: z.ZodString;
                    }, z.core.$strip>>;
                }, z.core.$strip>>>;
                playlist_ids: z.ZodArray<z.ZodUUID>;
                asset_ids: z.ZodArray<z.ZodUUID>;
                system_tags: z.ZodArray<z.ZodString>;
                recipe_data: z.ZodObject<{
                    "@type": z.ZodLiteral<"RecipeBase">;
                    transition: z.ZodObject<{
                        "@type": z.ZodLiteral<"Transition">;
                        asset_id: z.ZodUUID;
                        version: z.ZodNumber;
                        name: z.ZodString;
                        href: z.ZodURL;
                        expires: z.ZodOptional<z.ZodISODateTime>;
                        size: z.ZodNumber;
                        hash: z.ZodObject<{
                            "@type": z.ZodLiteral<"HashValue">;
                            method: z.ZodLiteral<"SHA256">;
                            hex: z.ZodString;
                        }, z.core.$strip>;
                        md5: z.ZodString;
                        integrity: z.ZodString;
                        duration: z.ZodNumber;
                        params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                        sources: z.ZodOptional<z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
                            "@type": z.ZodLiteral<"HTMLImageElement">;
                            hash: z.ZodObject<{
                                "@type": z.ZodLiteral<"HashValue">;
                                method: z.ZodLiteral<"SHA256">;
                                hex: z.ZodString;
                            }, z.core.$strip>;
                            asset_id: z.ZodUUID;
                            derived_asset_id: z.ZodOptional<z.ZodUUID>;
                            version: z.ZodNumber;
                            name: z.ZodString;
                            href: z.ZodURL;
                            expires: z.ZodOptional<z.ZodISODateTime>;
                            size: z.ZodNumber;
                            md5: z.ZodString;
                            integrity: z.ZodString;
                            params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                        }, z.core.$strip>, z.ZodObject<{
                            "@type": z.ZodLiteral<"HTMLVideoElement">;
                            hash: z.ZodObject<{
                                "@type": z.ZodLiteral<"HashValue">;
                                method: z.ZodLiteral<"SHA256">;
                                hex: z.ZodString;
                            }, z.core.$strip>;
                            asset_id: z.ZodUUID;
                            derived_asset_id: z.ZodOptional<z.ZodUUID>;
                            version: z.ZodNumber;
                            name: z.ZodString;
                            href: z.ZodURL;
                            expires: z.ZodOptional<z.ZodISODateTime>;
                            size: z.ZodNumber;
                            md5: z.ZodString;
                            integrity: z.ZodString;
                            params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                        }, z.core.$strip>, z.ZodObject<{
                            "@type": z.ZodLiteral<"HTMLScriptElement">;
                            asset_id: z.ZodUUID;
                            version: z.ZodNumber;
                            name: z.ZodString;
                            href: z.ZodURL;
                            expires: z.ZodOptional<z.ZodISODateTime>;
                            size: z.ZodNumber;
                            hash: z.ZodObject<{
                                "@type": z.ZodLiteral<"HashValue">;
                                method: z.ZodLiteral<"SHA256">;
                                hex: z.ZodString;
                            }, z.core.$strip>;
                            md5: z.ZodString;
                            integrity: z.ZodString;
                        }, z.core.$strip>]>>>;
                    }, z.core.$strip>;
                    scheduled_playlists: z.ZodArray<z.ZodObject<{
                        "@type": z.ZodLiteral<"ScheduledPlaylist">;
                        scheduled_playlist_id: z.ZodUUID;
                        priority: z.ZodNumber;
                        start: z.ZodISODateTime;
                        time_zone: z.ZodString;
                        duration: z.ZodString;
                        playlist: z.ZodObject<{
                            "@type": z.ZodLiteral<"Playlist">;
                            playlist_id: z.ZodUUID;
                            name: z.ZodString;
                            tags: z.ZodArray<z.ZodString>;
                            is_derived: z.ZodDefault<z.ZodBoolean>;
                            entries: z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
                                "@type": z.ZodLiteral<"HTMLImageElement">;
                                asset_id: z.ZodUUID;
                                derived_asset_id: z.ZodOptional<z.ZodUUID>;
                                version: z.ZodNumber;
                                name: z.ZodString;
                                href: z.ZodURL;
                                expires: z.ZodOptional<z.ZodISODateTime>;
                                size: z.ZodNumber;
                                hash: z.ZodObject<{
                                    "@type": z.ZodLiteral<"HashValue">;
                                    method: z.ZodLiteral<"SHA256">;
                                    hex: z.ZodString;
                                }, z.core.$strip>;
                                md5: z.ZodString;
                                integrity: z.ZodString;
                                duration: z.ZodNumber;
                                params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                            }, z.core.$strip>, z.ZodObject<{
                                "@type": z.ZodLiteral<"HTMLVideoElement">;
                                asset_id: z.ZodUUID;
                                derived_asset_id: z.ZodOptional<z.ZodUUID>;
                                version: z.ZodNumber;
                                name: z.ZodString;
                                href: z.ZodURL;
                                expires: z.ZodOptional<z.ZodISODateTime>;
                                size: z.ZodNumber;
                                hash: z.ZodObject<{
                                    "@type": z.ZodLiteral<"HashValue">;
                                    method: z.ZodLiteral<"SHA256">;
                                    hex: z.ZodString;
                                }, z.core.$strip>;
                                md5: z.ZodString;
                                integrity: z.ZodString;
                                duration: z.ZodNumber;
                                params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                            }, z.core.$strip>, z.ZodObject<{
                                "@type": z.ZodLiteral<"CustomElement">;
                                asset_id: z.ZodUUID;
                                derived_asset_id: z.ZodOptional<z.ZodUUID>;
                                version: z.ZodNumber;
                                name: z.ZodString;
                                href: z.ZodURL;
                                expires: z.ZodOptional<z.ZodISODateTime>;
                                size: z.ZodNumber;
                                hash: z.ZodObject<{
                                    "@type": z.ZodLiteral<"HashValue">;
                                    method: z.ZodLiteral<"SHA256">;
                                    hex: z.ZodString;
                                }, z.core.$strip>;
                                md5: z.ZodString;
                                integrity: z.ZodString;
                                duration: z.ZodNumber;
                                params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                                sources: z.ZodOptional<z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
                                    "@type": z.ZodLiteral<"HTMLImageElement">;
                                    hash: z.ZodObject<{
                                        "@type": z.ZodLiteral<"HashValue">;
                                        method: z.ZodLiteral<"SHA256">;
                                        hex: z.ZodString;
                                    }, z.core.$strip>;
                                    asset_id: z.ZodUUID;
                                    derived_asset_id: z.ZodOptional<z.ZodUUID>;
                                    version: z.ZodNumber;
                                    name: z.ZodString;
                                    href: z.ZodURL;
                                    expires: z.ZodOptional<z.ZodISODateTime>;
                                    size: z.ZodNumber;
                                    md5: z.ZodString;
                                    integrity: z.ZodString;
                                    params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                                }, z.core.$strip>, z.ZodObject<{
                                    "@type": z.ZodLiteral<"HTMLVideoElement">;
                                    hash: z.ZodObject<{
                                        "@type": z.ZodLiteral<"HashValue">;
                                        method: z.ZodLiteral<"SHA256">;
                                        hex: z.ZodString;
                                    }, z.core.$strip>;
                                    asset_id: z.ZodUUID;
                                    derived_asset_id: z.ZodOptional<z.ZodUUID>;
                                    version: z.ZodNumber;
                                    name: z.ZodString;
                                    href: z.ZodURL;
                                    expires: z.ZodOptional<z.ZodISODateTime>;
                                    size: z.ZodNumber;
                                    md5: z.ZodString;
                                    integrity: z.ZodString;
                                    params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                                }, z.core.$strip>, z.ZodObject<{
                                    "@type": z.ZodLiteral<"HTMLScriptElement">;
                                    asset_id: z.ZodUUID;
                                    version: z.ZodNumber;
                                    name: z.ZodString;
                                    href: z.ZodURL;
                                    expires: z.ZodOptional<z.ZodISODateTime>;
                                    size: z.ZodNumber;
                                    hash: z.ZodObject<{
                                        "@type": z.ZodLiteral<"HashValue">;
                                        method: z.ZodLiteral<"SHA256">;
                                        hex: z.ZodString;
                                    }, z.core.$strip>;
                                    md5: z.ZodString;
                                    integrity: z.ZodString;
                                }, z.core.$strip>]>>>;
                            }, z.core.$strip>]>>;
                        }, z.core.$strip>;
                        recurrence_rules: z.ZodOptional<z.ZodArray<z.ZodObject<{
                            "@type": z.ZodLiteral<"RecurrenceRule">;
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
                            first_day_of_week: z.ZodOptional<z.ZodEnum<{
                                mo: "mo";
                                tu: "tu";
                                we: "we";
                                th: "th";
                                fr: "fr";
                                sa: "sa";
                                su: "su";
                            }>>;
                            by_day: z.ZodOptional<z.ZodArray<z.ZodObject<{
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
                            by_year_day: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
                            by_week_no: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
                            by_hour: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
                            by_minute: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
                            by_second: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
                            by_set_position: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
                            time_zone: z.ZodOptional<z.ZodString>;
                            times: z.ZodOptional<z.ZodNumber>;
                            until: z.ZodOptional<z.ZodISODateTime>;
                        }, z.core.$strip>>>;
                        recurrence_overrides: z.ZodOptional<z.ZodRecord<z.ZodISODateTime, z.ZodRecord<z.ZodString, z.ZodJSONSchema>>>;
                        once_on: z.ZodOptional<z.ZodObject<{
                            "@type": z.ZodLiteral<"DOMEvent">;
                            type: z.ZodString;
                            match: z.ZodObject<{
                                "@type": z.ZodLiteral<"MatchPattern">;
                                code: z.ZodString;
                            }, z.core.$strip>;
                        }, z.core.$strip>>;
                        enable_on: z.ZodOptional<z.ZodObject<{
                            "@type": z.ZodLiteral<"DOMEvent">;
                            type: z.ZodString;
                            match: z.ZodObject<{
                                "@type": z.ZodLiteral<"MatchPattern">;
                                code: z.ZodString;
                            }, z.core.$strip>;
                        }, z.core.$strip>>;
                        disable_on: z.ZodOptional<z.ZodObject<{
                            "@type": z.ZodLiteral<"DOMEvent">;
                            type: z.ZodString;
                            match: z.ZodObject<{
                                "@type": z.ZodLiteral<"MatchPattern">;
                                code: z.ZodString;
                            }, z.core.$strip>;
                        }, z.core.$strip>>;
                    }, z.core.$strip>>;
                    $defs: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodObject<{
                        "@type": z.ZodLiteral<"Playlist">;
                        playlist_id: z.ZodUUID;
                        name: z.ZodString;
                        tags: z.ZodArray<z.ZodString>;
                        is_derived: z.ZodDefault<z.ZodBoolean>;
                        entries: z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
                            "@type": z.ZodLiteral<"HTMLImageElement">;
                            asset_id: z.ZodUUID;
                            derived_asset_id: z.ZodOptional<z.ZodUUID>;
                            version: z.ZodNumber;
                            name: z.ZodString;
                            href: z.ZodURL;
                            expires: z.ZodOptional<z.ZodISODateTime>;
                            size: z.ZodNumber;
                            hash: z.ZodObject<{
                                "@type": z.ZodLiteral<"HashValue">;
                                method: z.ZodLiteral<"SHA256">;
                                hex: z.ZodString;
                            }, z.core.$strip>;
                            md5: z.ZodString;
                            integrity: z.ZodString;
                            duration: z.ZodNumber;
                            params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                        }, z.core.$strip>, z.ZodObject<{
                            "@type": z.ZodLiteral<"HTMLVideoElement">;
                            asset_id: z.ZodUUID;
                            derived_asset_id: z.ZodOptional<z.ZodUUID>;
                            version: z.ZodNumber;
                            name: z.ZodString;
                            href: z.ZodURL;
                            expires: z.ZodOptional<z.ZodISODateTime>;
                            size: z.ZodNumber;
                            hash: z.ZodObject<{
                                "@type": z.ZodLiteral<"HashValue">;
                                method: z.ZodLiteral<"SHA256">;
                                hex: z.ZodString;
                            }, z.core.$strip>;
                            md5: z.ZodString;
                            integrity: z.ZodString;
                            duration: z.ZodNumber;
                            params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                        }, z.core.$strip>, z.ZodObject<{
                            "@type": z.ZodLiteral<"CustomElement">;
                            asset_id: z.ZodUUID;
                            derived_asset_id: z.ZodOptional<z.ZodUUID>;
                            version: z.ZodNumber;
                            name: z.ZodString;
                            href: z.ZodURL;
                            expires: z.ZodOptional<z.ZodISODateTime>;
                            size: z.ZodNumber;
                            hash: z.ZodObject<{
                                "@type": z.ZodLiteral<"HashValue">;
                                method: z.ZodLiteral<"SHA256">;
                                hex: z.ZodString;
                            }, z.core.$strip>;
                            md5: z.ZodString;
                            integrity: z.ZodString;
                            duration: z.ZodNumber;
                            params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                            sources: z.ZodOptional<z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
                                "@type": z.ZodLiteral<"HTMLImageElement">;
                                hash: z.ZodObject<{
                                    "@type": z.ZodLiteral<"HashValue">;
                                    method: z.ZodLiteral<"SHA256">;
                                    hex: z.ZodString;
                                }, z.core.$strip>;
                                asset_id: z.ZodUUID;
                                derived_asset_id: z.ZodOptional<z.ZodUUID>;
                                version: z.ZodNumber;
                                name: z.ZodString;
                                href: z.ZodURL;
                                expires: z.ZodOptional<z.ZodISODateTime>;
                                size: z.ZodNumber;
                                md5: z.ZodString;
                                integrity: z.ZodString;
                                params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                            }, z.core.$strip>, z.ZodObject<{
                                "@type": z.ZodLiteral<"HTMLVideoElement">;
                                hash: z.ZodObject<{
                                    "@type": z.ZodLiteral<"HashValue">;
                                    method: z.ZodLiteral<"SHA256">;
                                    hex: z.ZodString;
                                }, z.core.$strip>;
                                asset_id: z.ZodUUID;
                                derived_asset_id: z.ZodOptional<z.ZodUUID>;
                                version: z.ZodNumber;
                                name: z.ZodString;
                                href: z.ZodURL;
                                expires: z.ZodOptional<z.ZodISODateTime>;
                                size: z.ZodNumber;
                                md5: z.ZodString;
                                integrity: z.ZodString;
                                params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                            }, z.core.$strip>, z.ZodObject<{
                                "@type": z.ZodLiteral<"HTMLScriptElement">;
                                asset_id: z.ZodUUID;
                                version: z.ZodNumber;
                                name: z.ZodString;
                                href: z.ZodURL;
                                expires: z.ZodOptional<z.ZodISODateTime>;
                                size: z.ZodNumber;
                                hash: z.ZodObject<{
                                    "@type": z.ZodLiteral<"HashValue">;
                                    method: z.ZodLiteral<"SHA256">;
                                    hex: z.ZodString;
                                }, z.core.$strip>;
                                md5: z.ZodString;
                                integrity: z.ZodString;
                            }, z.core.$strip>]>>>;
                        }, z.core.$strip>]>>;
                    }, z.core.$strip>>>;
                    cluster: z.ZodOptional<z.ZodObject<{
                        "@type": z.ZodLiteral<"Cluster">;
                        label: z.ZodString;
                        cluster_id: z.ZodUUID;
                        peers: z.ZodArray<z.ZodUUID>;
                        ice_servers: z.ZodArray<z.ZodObject<{
                            "@type": z.ZodLiteral<"IceServer">;
                            urls: z.ZodUnion<readonly [z.ZodString, z.ZodArray<z.ZodString>]>;
                            username: z.ZodOptional<z.ZodString>;
                            credential: z.ZodOptional<z.ZodString>;
                        }, z.core.$strip>>;
                        signaling_servers: z.ZodArray<z.ZodObject<{
                            "@type": z.ZodLiteral<"SignalingServer">;
                            url: z.ZodURL;
                        }, z.core.$strip>>;
                        enable_loopback: z.ZodOptional<z.ZodBoolean>;
                    }, z.core.$strip>>;
                }, z.core.$strip>;
                create_timestamp: z.ZodISODateTime;
                modify_timestamp: z.ZodISODateTime;
                expiry_timestamp: z.ZodNullable<z.ZodISODateTime>;
                is_expired: z.ZodBoolean;
            }, z.core.$strip>>;
            next_token: z.ZodNullable<z.ZodString>;
        }, z.core.$strip>;
    }, z.core.$strip> | z.ZodUnion<readonly [z.ZodObject<{
        status: z.ZodLiteral<204>;
    }, z.core.$strip> | z.ZodObject<{
        status: z.ZodLiteral<200 | 201>;
        body: z.ZodObject<{
            '@type': z.ZodLiteral<"ListRecipeInputsResponse">;
            recipe_inputs: z.ZodArray<z.ZodObject<{
                "@type": z.ZodLiteral<"RecipeInputRecord">;
                tenant_id: z.ZodUUID;
                publish_id: z.ZodUUID;
                publisher_identity: z.ZodString;
                canvas_viewports: z.ZodArray<z.ZodObject<{
                    canvas_id: z.ZodUUID;
                    viewport_ids: z.ZodArray<z.ZodString>;
                    "@type": z.ZodLiteral<"CanvasViewportRecord">;
                    canvas_name: z.ZodOptional<z.ZodString>;
                    is_active: z.ZodBoolean;
                    is_latest: z.ZodBoolean;
                }, z.core.$strip>>;
                derived_playlists: z.ZodOptional<z.ZodArray<z.ZodObject<{
                    "@type": z.ZodLiteral<"DerivedPlaylistAssignment">;
                    scheduled_playlist_id: z.ZodUUID;
                    playlist: z.ZodObject<{
                        "@type": z.ZodLiteral<"Playlist">;
                        playlist_id: z.ZodUUID;
                        name: z.ZodString;
                        tags: z.ZodArray<z.ZodString>;
                        entries: z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
                            "@type": z.ZodLiteral<"HTMLImageElement">;
                            asset_id: z.ZodUUID;
                            derived_asset_id: z.ZodOptional<z.ZodUUID>;
                            version: z.ZodNumber;
                            name: z.ZodString;
                            href: z.ZodURL;
                            expires: z.ZodOptional<z.ZodISODateTime>;
                            size: z.ZodNumber;
                            hash: z.ZodObject<{
                                "@type": z.ZodLiteral<"HashValue">;
                                method: z.ZodLiteral<"SHA256">;
                                hex: z.ZodString;
                            }, z.core.$strip>;
                            md5: z.ZodString;
                            integrity: z.ZodString;
                            duration: z.ZodNumber;
                            params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                        }, z.core.$strip>, z.ZodObject<{
                            "@type": z.ZodLiteral<"HTMLVideoElement">;
                            asset_id: z.ZodUUID;
                            derived_asset_id: z.ZodOptional<z.ZodUUID>;
                            version: z.ZodNumber;
                            name: z.ZodString;
                            href: z.ZodURL;
                            expires: z.ZodOptional<z.ZodISODateTime>;
                            size: z.ZodNumber;
                            hash: z.ZodObject<{
                                "@type": z.ZodLiteral<"HashValue">;
                                method: z.ZodLiteral<"SHA256">;
                                hex: z.ZodString;
                            }, z.core.$strip>;
                            md5: z.ZodString;
                            integrity: z.ZodString;
                            duration: z.ZodNumber;
                            params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                        }, z.core.$strip>, z.ZodObject<{
                            "@type": z.ZodLiteral<"CustomElement">;
                            asset_id: z.ZodUUID;
                            derived_asset_id: z.ZodOptional<z.ZodUUID>;
                            version: z.ZodNumber;
                            name: z.ZodString;
                            href: z.ZodURL;
                            expires: z.ZodOptional<z.ZodISODateTime>;
                            size: z.ZodNumber;
                            hash: z.ZodObject<{
                                "@type": z.ZodLiteral<"HashValue">;
                                method: z.ZodLiteral<"SHA256">;
                                hex: z.ZodString;
                            }, z.core.$strip>;
                            md5: z.ZodString;
                            integrity: z.ZodString;
                            duration: z.ZodNumber;
                            params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                            sources: z.ZodOptional<z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
                                "@type": z.ZodLiteral<"HTMLImageElement">;
                                hash: z.ZodObject<{
                                    "@type": z.ZodLiteral<"HashValue">;
                                    method: z.ZodLiteral<"SHA256">;
                                    hex: z.ZodString;
                                }, z.core.$strip>;
                                asset_id: z.ZodUUID;
                                derived_asset_id: z.ZodOptional<z.ZodUUID>;
                                version: z.ZodNumber;
                                name: z.ZodString;
                                href: z.ZodURL;
                                expires: z.ZodOptional<z.ZodISODateTime>;
                                size: z.ZodNumber;
                                md5: z.ZodString;
                                integrity: z.ZodString;
                                params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                            }, z.core.$strip>, z.ZodObject<{
                                "@type": z.ZodLiteral<"HTMLVideoElement">;
                                hash: z.ZodObject<{
                                    "@type": z.ZodLiteral<"HashValue">;
                                    method: z.ZodLiteral<"SHA256">;
                                    hex: z.ZodString;
                                }, z.core.$strip>;
                                asset_id: z.ZodUUID;
                                derived_asset_id: z.ZodOptional<z.ZodUUID>;
                                version: z.ZodNumber;
                                name: z.ZodString;
                                href: z.ZodURL;
                                expires: z.ZodOptional<z.ZodISODateTime>;
                                size: z.ZodNumber;
                                md5: z.ZodString;
                                integrity: z.ZodString;
                                params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                            }, z.core.$strip>, z.ZodObject<{
                                "@type": z.ZodLiteral<"HTMLScriptElement">;
                                asset_id: z.ZodUUID;
                                version: z.ZodNumber;
                                name: z.ZodString;
                                href: z.ZodURL;
                                expires: z.ZodOptional<z.ZodISODateTime>;
                                size: z.ZodNumber;
                                hash: z.ZodObject<{
                                    "@type": z.ZodLiteral<"HashValue">;
                                    method: z.ZodLiteral<"SHA256">;
                                    hex: z.ZodString;
                                }, z.core.$strip>;
                                md5: z.ZodString;
                                integrity: z.ZodString;
                            }, z.core.$strip>]>>>;
                        }, z.core.$strip>]>>;
                        is_derived: z.ZodLiteral<true>;
                    }, z.core.$strip>;
                    viewports: z.ZodArray<z.ZodObject<{
                        "@type": z.ZodLiteral<"RecipeOutputDescriptor">;
                        canvas_id: z.ZodUUID;
                        viewport_id: z.ZodString;
                    }, z.core.$strip>>;
                }, z.core.$strip>>>;
                playlist_ids: z.ZodArray<z.ZodUUID>;
                asset_ids: z.ZodArray<z.ZodUUID>;
                system_tags: z.ZodArray<z.ZodString>;
                recipe_data: z.ZodObject<{
                    "@type": z.ZodLiteral<"RecipeBase">;
                    transition: z.ZodObject<{
                        "@type": z.ZodLiteral<"Transition">;
                        asset_id: z.ZodUUID;
                        version: z.ZodNumber;
                        name: z.ZodString;
                        href: z.ZodURL;
                        expires: z.ZodOptional<z.ZodISODateTime>;
                        size: z.ZodNumber;
                        hash: z.ZodObject<{
                            "@type": z.ZodLiteral<"HashValue">;
                            method: z.ZodLiteral<"SHA256">;
                            hex: z.ZodString;
                        }, z.core.$strip>;
                        md5: z.ZodString;
                        integrity: z.ZodString;
                        duration: z.ZodNumber;
                        params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                        sources: z.ZodOptional<z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
                            "@type": z.ZodLiteral<"HTMLImageElement">;
                            hash: z.ZodObject<{
                                "@type": z.ZodLiteral<"HashValue">;
                                method: z.ZodLiteral<"SHA256">;
                                hex: z.ZodString;
                            }, z.core.$strip>;
                            asset_id: z.ZodUUID;
                            derived_asset_id: z.ZodOptional<z.ZodUUID>;
                            version: z.ZodNumber;
                            name: z.ZodString;
                            href: z.ZodURL;
                            expires: z.ZodOptional<z.ZodISODateTime>;
                            size: z.ZodNumber;
                            md5: z.ZodString;
                            integrity: z.ZodString;
                            params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                        }, z.core.$strip>, z.ZodObject<{
                            "@type": z.ZodLiteral<"HTMLVideoElement">;
                            hash: z.ZodObject<{
                                "@type": z.ZodLiteral<"HashValue">;
                                method: z.ZodLiteral<"SHA256">;
                                hex: z.ZodString;
                            }, z.core.$strip>;
                            asset_id: z.ZodUUID;
                            derived_asset_id: z.ZodOptional<z.ZodUUID>;
                            version: z.ZodNumber;
                            name: z.ZodString;
                            href: z.ZodURL;
                            expires: z.ZodOptional<z.ZodISODateTime>;
                            size: z.ZodNumber;
                            md5: z.ZodString;
                            integrity: z.ZodString;
                            params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                        }, z.core.$strip>, z.ZodObject<{
                            "@type": z.ZodLiteral<"HTMLScriptElement">;
                            asset_id: z.ZodUUID;
                            version: z.ZodNumber;
                            name: z.ZodString;
                            href: z.ZodURL;
                            expires: z.ZodOptional<z.ZodISODateTime>;
                            size: z.ZodNumber;
                            hash: z.ZodObject<{
                                "@type": z.ZodLiteral<"HashValue">;
                                method: z.ZodLiteral<"SHA256">;
                                hex: z.ZodString;
                            }, z.core.$strip>;
                            md5: z.ZodString;
                            integrity: z.ZodString;
                        }, z.core.$strip>]>>>;
                    }, z.core.$strip>;
                    scheduled_playlists: z.ZodArray<z.ZodObject<{
                        "@type": z.ZodLiteral<"ScheduledPlaylist">;
                        scheduled_playlist_id: z.ZodUUID;
                        priority: z.ZodNumber;
                        start: z.ZodISODateTime;
                        time_zone: z.ZodString;
                        duration: z.ZodString;
                        playlist: z.ZodObject<{
                            "@type": z.ZodLiteral<"Playlist">;
                            playlist_id: z.ZodUUID;
                            name: z.ZodString;
                            tags: z.ZodArray<z.ZodString>;
                            is_derived: z.ZodDefault<z.ZodBoolean>;
                            entries: z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
                                "@type": z.ZodLiteral<"HTMLImageElement">;
                                asset_id: z.ZodUUID;
                                derived_asset_id: z.ZodOptional<z.ZodUUID>;
                                version: z.ZodNumber;
                                name: z.ZodString;
                                href: z.ZodURL;
                                expires: z.ZodOptional<z.ZodISODateTime>;
                                size: z.ZodNumber;
                                hash: z.ZodObject<{
                                    "@type": z.ZodLiteral<"HashValue">;
                                    method: z.ZodLiteral<"SHA256">;
                                    hex: z.ZodString;
                                }, z.core.$strip>;
                                md5: z.ZodString;
                                integrity: z.ZodString;
                                duration: z.ZodNumber;
                                params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                            }, z.core.$strip>, z.ZodObject<{
                                "@type": z.ZodLiteral<"HTMLVideoElement">;
                                asset_id: z.ZodUUID;
                                derived_asset_id: z.ZodOptional<z.ZodUUID>;
                                version: z.ZodNumber;
                                name: z.ZodString;
                                href: z.ZodURL;
                                expires: z.ZodOptional<z.ZodISODateTime>;
                                size: z.ZodNumber;
                                hash: z.ZodObject<{
                                    "@type": z.ZodLiteral<"HashValue">;
                                    method: z.ZodLiteral<"SHA256">;
                                    hex: z.ZodString;
                                }, z.core.$strip>;
                                md5: z.ZodString;
                                integrity: z.ZodString;
                                duration: z.ZodNumber;
                                params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                            }, z.core.$strip>, z.ZodObject<{
                                "@type": z.ZodLiteral<"CustomElement">;
                                asset_id: z.ZodUUID;
                                derived_asset_id: z.ZodOptional<z.ZodUUID>;
                                version: z.ZodNumber;
                                name: z.ZodString;
                                href: z.ZodURL;
                                expires: z.ZodOptional<z.ZodISODateTime>;
                                size: z.ZodNumber;
                                hash: z.ZodObject<{
                                    "@type": z.ZodLiteral<"HashValue">;
                                    method: z.ZodLiteral<"SHA256">;
                                    hex: z.ZodString;
                                }, z.core.$strip>;
                                md5: z.ZodString;
                                integrity: z.ZodString;
                                duration: z.ZodNumber;
                                params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                                sources: z.ZodOptional<z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
                                    "@type": z.ZodLiteral<"HTMLImageElement">;
                                    hash: z.ZodObject<{
                                        "@type": z.ZodLiteral<"HashValue">;
                                        method: z.ZodLiteral<"SHA256">;
                                        hex: z.ZodString;
                                    }, z.core.$strip>;
                                    asset_id: z.ZodUUID;
                                    derived_asset_id: z.ZodOptional<z.ZodUUID>;
                                    version: z.ZodNumber;
                                    name: z.ZodString;
                                    href: z.ZodURL;
                                    expires: z.ZodOptional<z.ZodISODateTime>;
                                    size: z.ZodNumber;
                                    md5: z.ZodString;
                                    integrity: z.ZodString;
                                    params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                                }, z.core.$strip>, z.ZodObject<{
                                    "@type": z.ZodLiteral<"HTMLVideoElement">;
                                    hash: z.ZodObject<{
                                        "@type": z.ZodLiteral<"HashValue">;
                                        method: z.ZodLiteral<"SHA256">;
                                        hex: z.ZodString;
                                    }, z.core.$strip>;
                                    asset_id: z.ZodUUID;
                                    derived_asset_id: z.ZodOptional<z.ZodUUID>;
                                    version: z.ZodNumber;
                                    name: z.ZodString;
                                    href: z.ZodURL;
                                    expires: z.ZodOptional<z.ZodISODateTime>;
                                    size: z.ZodNumber;
                                    md5: z.ZodString;
                                    integrity: z.ZodString;
                                    params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                                }, z.core.$strip>, z.ZodObject<{
                                    "@type": z.ZodLiteral<"HTMLScriptElement">;
                                    asset_id: z.ZodUUID;
                                    version: z.ZodNumber;
                                    name: z.ZodString;
                                    href: z.ZodURL;
                                    expires: z.ZodOptional<z.ZodISODateTime>;
                                    size: z.ZodNumber;
                                    hash: z.ZodObject<{
                                        "@type": z.ZodLiteral<"HashValue">;
                                        method: z.ZodLiteral<"SHA256">;
                                        hex: z.ZodString;
                                    }, z.core.$strip>;
                                    md5: z.ZodString;
                                    integrity: z.ZodString;
                                }, z.core.$strip>]>>>;
                            }, z.core.$strip>]>>;
                        }, z.core.$strip>;
                        recurrence_rules: z.ZodOptional<z.ZodArray<z.ZodObject<{
                            "@type": z.ZodLiteral<"RecurrenceRule">;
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
                            first_day_of_week: z.ZodOptional<z.ZodEnum<{
                                mo: "mo";
                                tu: "tu";
                                we: "we";
                                th: "th";
                                fr: "fr";
                                sa: "sa";
                                su: "su";
                            }>>;
                            by_day: z.ZodOptional<z.ZodArray<z.ZodObject<{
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
                            by_year_day: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
                            by_week_no: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
                            by_hour: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
                            by_minute: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
                            by_second: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
                            by_set_position: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
                            time_zone: z.ZodOptional<z.ZodString>;
                            times: z.ZodOptional<z.ZodNumber>;
                            until: z.ZodOptional<z.ZodISODateTime>;
                        }, z.core.$strip>>>;
                        recurrence_overrides: z.ZodOptional<z.ZodRecord<z.ZodISODateTime, z.ZodRecord<z.ZodString, z.ZodJSONSchema>>>;
                        once_on: z.ZodOptional<z.ZodObject<{
                            "@type": z.ZodLiteral<"DOMEvent">;
                            type: z.ZodString;
                            match: z.ZodObject<{
                                "@type": z.ZodLiteral<"MatchPattern">;
                                code: z.ZodString;
                            }, z.core.$strip>;
                        }, z.core.$strip>>;
                        enable_on: z.ZodOptional<z.ZodObject<{
                            "@type": z.ZodLiteral<"DOMEvent">;
                            type: z.ZodString;
                            match: z.ZodObject<{
                                "@type": z.ZodLiteral<"MatchPattern">;
                                code: z.ZodString;
                            }, z.core.$strip>;
                        }, z.core.$strip>>;
                        disable_on: z.ZodOptional<z.ZodObject<{
                            "@type": z.ZodLiteral<"DOMEvent">;
                            type: z.ZodString;
                            match: z.ZodObject<{
                                "@type": z.ZodLiteral<"MatchPattern">;
                                code: z.ZodString;
                            }, z.core.$strip>;
                        }, z.core.$strip>>;
                    }, z.core.$strip>>;
                    $defs: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodObject<{
                        "@type": z.ZodLiteral<"Playlist">;
                        playlist_id: z.ZodUUID;
                        name: z.ZodString;
                        tags: z.ZodArray<z.ZodString>;
                        is_derived: z.ZodDefault<z.ZodBoolean>;
                        entries: z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
                            "@type": z.ZodLiteral<"HTMLImageElement">;
                            asset_id: z.ZodUUID;
                            derived_asset_id: z.ZodOptional<z.ZodUUID>;
                            version: z.ZodNumber;
                            name: z.ZodString;
                            href: z.ZodURL;
                            expires: z.ZodOptional<z.ZodISODateTime>;
                            size: z.ZodNumber;
                            hash: z.ZodObject<{
                                "@type": z.ZodLiteral<"HashValue">;
                                method: z.ZodLiteral<"SHA256">;
                                hex: z.ZodString;
                            }, z.core.$strip>;
                            md5: z.ZodString;
                            integrity: z.ZodString;
                            duration: z.ZodNumber;
                            params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                        }, z.core.$strip>, z.ZodObject<{
                            "@type": z.ZodLiteral<"HTMLVideoElement">;
                            asset_id: z.ZodUUID;
                            derived_asset_id: z.ZodOptional<z.ZodUUID>;
                            version: z.ZodNumber;
                            name: z.ZodString;
                            href: z.ZodURL;
                            expires: z.ZodOptional<z.ZodISODateTime>;
                            size: z.ZodNumber;
                            hash: z.ZodObject<{
                                "@type": z.ZodLiteral<"HashValue">;
                                method: z.ZodLiteral<"SHA256">;
                                hex: z.ZodString;
                            }, z.core.$strip>;
                            md5: z.ZodString;
                            integrity: z.ZodString;
                            duration: z.ZodNumber;
                            params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                        }, z.core.$strip>, z.ZodObject<{
                            "@type": z.ZodLiteral<"CustomElement">;
                            asset_id: z.ZodUUID;
                            derived_asset_id: z.ZodOptional<z.ZodUUID>;
                            version: z.ZodNumber;
                            name: z.ZodString;
                            href: z.ZodURL;
                            expires: z.ZodOptional<z.ZodISODateTime>;
                            size: z.ZodNumber;
                            hash: z.ZodObject<{
                                "@type": z.ZodLiteral<"HashValue">;
                                method: z.ZodLiteral<"SHA256">;
                                hex: z.ZodString;
                            }, z.core.$strip>;
                            md5: z.ZodString;
                            integrity: z.ZodString;
                            duration: z.ZodNumber;
                            params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                            sources: z.ZodOptional<z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
                                "@type": z.ZodLiteral<"HTMLImageElement">;
                                hash: z.ZodObject<{
                                    "@type": z.ZodLiteral<"HashValue">;
                                    method: z.ZodLiteral<"SHA256">;
                                    hex: z.ZodString;
                                }, z.core.$strip>;
                                asset_id: z.ZodUUID;
                                derived_asset_id: z.ZodOptional<z.ZodUUID>;
                                version: z.ZodNumber;
                                name: z.ZodString;
                                href: z.ZodURL;
                                expires: z.ZodOptional<z.ZodISODateTime>;
                                size: z.ZodNumber;
                                md5: z.ZodString;
                                integrity: z.ZodString;
                                params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                            }, z.core.$strip>, z.ZodObject<{
                                "@type": z.ZodLiteral<"HTMLVideoElement">;
                                hash: z.ZodObject<{
                                    "@type": z.ZodLiteral<"HashValue">;
                                    method: z.ZodLiteral<"SHA256">;
                                    hex: z.ZodString;
                                }, z.core.$strip>;
                                asset_id: z.ZodUUID;
                                derived_asset_id: z.ZodOptional<z.ZodUUID>;
                                version: z.ZodNumber;
                                name: z.ZodString;
                                href: z.ZodURL;
                                expires: z.ZodOptional<z.ZodISODateTime>;
                                size: z.ZodNumber;
                                md5: z.ZodString;
                                integrity: z.ZodString;
                                params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                            }, z.core.$strip>, z.ZodObject<{
                                "@type": z.ZodLiteral<"HTMLScriptElement">;
                                asset_id: z.ZodUUID;
                                version: z.ZodNumber;
                                name: z.ZodString;
                                href: z.ZodURL;
                                expires: z.ZodOptional<z.ZodISODateTime>;
                                size: z.ZodNumber;
                                hash: z.ZodObject<{
                                    "@type": z.ZodLiteral<"HashValue">;
                                    method: z.ZodLiteral<"SHA256">;
                                    hex: z.ZodString;
                                }, z.core.$strip>;
                                md5: z.ZodString;
                                integrity: z.ZodString;
                            }, z.core.$strip>]>>>;
                        }, z.core.$strip>]>>;
                    }, z.core.$strip>>>;
                    cluster: z.ZodOptional<z.ZodObject<{
                        "@type": z.ZodLiteral<"Cluster">;
                        label: z.ZodString;
                        cluster_id: z.ZodUUID;
                        peers: z.ZodArray<z.ZodUUID>;
                        ice_servers: z.ZodArray<z.ZodObject<{
                            "@type": z.ZodLiteral<"IceServer">;
                            urls: z.ZodUnion<readonly [z.ZodString, z.ZodArray<z.ZodString>]>;
                            username: z.ZodOptional<z.ZodString>;
                            credential: z.ZodOptional<z.ZodString>;
                        }, z.core.$strip>>;
                        signaling_servers: z.ZodArray<z.ZodObject<{
                            "@type": z.ZodLiteral<"SignalingServer">;
                            url: z.ZodURL;
                        }, z.core.$strip>>;
                        enable_loopback: z.ZodOptional<z.ZodBoolean>;
                    }, z.core.$strip>>;
                }, z.core.$strip>;
                create_timestamp: z.ZodISODateTime;
                modify_timestamp: z.ZodISODateTime;
                expiry_timestamp: z.ZodNullable<z.ZodISODateTime>;
                is_expired: z.ZodBoolean;
            }, z.core.$strip>>;
            next_token: z.ZodNullable<z.ZodString>;
        }, z.core.$strip>;
    }, z.core.$strip>, z.ZodObject<{
        status: z.ZodLiteral<304>;
    }, z.core.$strip>]>, import("@orpc/contract").MergedErrorMap<Record<never, never>, Record<string, ErrorDefinition & {
        data: typeof ErrorResponseSchema;
    }>>, {
        routeErrors: {
            default: string;
            byName: Record<string, string>;
            request: {
                default: string;
                byName: {
                    RecipeDbBadRequestError: string;
                };
            };
            response: {
                default: string;
                byName: {
                    RecipeDbBadGatewayError: string;
                };
            };
        };
    } & Record<never, never>>;
    listRecipes: import("@orpc/contract").ContractProcedureBuilderWithInputOutput<z.ZodObject<{
        headers: z.ZodOptional<z.ZodObject<{
            'if-match': z.ZodOptional<z.ZodString>;
            'if-none-match': z.ZodOptional<z.ZodString>;
            'if-modified-since': z.ZodOptional<z.ZodString>;
            'if-unmodified-since': z.ZodOptional<z.ZodString>;
        }, z.core.$strip>>;
        query: z.ZodObject<{
            max_results: z.ZodOptional<z.ZodString>;
            next_token: z.ZodOptional<z.ZodString>;
            sort_by: z.ZodOptional<z.ZodString>;
            sort_dir: z.ZodOptional<z.ZodString>;
            recipe_id: z.ZodOptional<z.ZodArray<z.ZodString>>;
            publish_id: z.ZodOptional<z.ZodArray<z.ZodString>>;
            canvas_id: z.ZodOptional<z.ZodArray<z.ZodString>>;
            viewport_id: z.ZodOptional<z.ZodArray<z.ZodString>>;
        }, z.core.$strip>;
    }, z.core.$strip>, z.ZodObject<{
        status: z.ZodLiteral<204>;
    }, z.core.$strip> | z.ZodObject<{
        status: z.ZodLiteral<200 | 201>;
        body: z.ZodObject<{
            '@type': z.ZodLiteral<"ListRecipesResponse">;
            recipes: z.ZodArray<z.ZodObject<{
                "@type": z.ZodLiteral<"RecipeOutputRecord">;
                tenant_id: z.ZodUUID;
                recipe_id: z.ZodUUID;
                publish_id: z.ZodUUID;
                recipe_data: z.ZodObject<{
                    transition: z.ZodObject<{
                        "@type": z.ZodLiteral<"Transition">;
                        asset_id: z.ZodUUID;
                        version: z.ZodNumber;
                        name: z.ZodString;
                        href: z.ZodURL;
                        expires: z.ZodOptional<z.ZodISODateTime>;
                        size: z.ZodNumber;
                        hash: z.ZodObject<{
                            "@type": z.ZodLiteral<"HashValue">;
                            method: z.ZodLiteral<"SHA256">;
                            hex: z.ZodString;
                        }, z.core.$strip>;
                        md5: z.ZodString;
                        integrity: z.ZodString;
                        duration: z.ZodNumber;
                        params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                        sources: z.ZodOptional<z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
                            "@type": z.ZodLiteral<"HTMLImageElement">;
                            hash: z.ZodObject<{
                                "@type": z.ZodLiteral<"HashValue">;
                                method: z.ZodLiteral<"SHA256">;
                                hex: z.ZodString;
                            }, z.core.$strip>;
                            asset_id: z.ZodUUID;
                            derived_asset_id: z.ZodOptional<z.ZodUUID>;
                            version: z.ZodNumber;
                            name: z.ZodString;
                            href: z.ZodURL;
                            expires: z.ZodOptional<z.ZodISODateTime>;
                            size: z.ZodNumber;
                            md5: z.ZodString;
                            integrity: z.ZodString;
                            params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                        }, z.core.$strip>, z.ZodObject<{
                            "@type": z.ZodLiteral<"HTMLVideoElement">;
                            hash: z.ZodObject<{
                                "@type": z.ZodLiteral<"HashValue">;
                                method: z.ZodLiteral<"SHA256">;
                                hex: z.ZodString;
                            }, z.core.$strip>;
                            asset_id: z.ZodUUID;
                            derived_asset_id: z.ZodOptional<z.ZodUUID>;
                            version: z.ZodNumber;
                            name: z.ZodString;
                            href: z.ZodURL;
                            expires: z.ZodOptional<z.ZodISODateTime>;
                            size: z.ZodNumber;
                            md5: z.ZodString;
                            integrity: z.ZodString;
                            params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                        }, z.core.$strip>, z.ZodObject<{
                            "@type": z.ZodLiteral<"HTMLScriptElement">;
                            asset_id: z.ZodUUID;
                            version: z.ZodNumber;
                            name: z.ZodString;
                            href: z.ZodURL;
                            expires: z.ZodOptional<z.ZodISODateTime>;
                            size: z.ZodNumber;
                            hash: z.ZodObject<{
                                "@type": z.ZodLiteral<"HashValue">;
                                method: z.ZodLiteral<"SHA256">;
                                hex: z.ZodString;
                            }, z.core.$strip>;
                            md5: z.ZodString;
                            integrity: z.ZodString;
                        }, z.core.$strip>]>>>;
                    }, z.core.$strip>;
                    scheduled_playlists: z.ZodArray<z.ZodObject<{
                        "@type": z.ZodLiteral<"ScheduledPlaylist">;
                        scheduled_playlist_id: z.ZodUUID;
                        priority: z.ZodNumber;
                        start: z.ZodISODateTime;
                        time_zone: z.ZodString;
                        duration: z.ZodString;
                        playlist: z.ZodObject<{
                            "@type": z.ZodLiteral<"Playlist">;
                            playlist_id: z.ZodUUID;
                            name: z.ZodString;
                            tags: z.ZodArray<z.ZodString>;
                            is_derived: z.ZodDefault<z.ZodBoolean>;
                            entries: z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
                                "@type": z.ZodLiteral<"HTMLImageElement">;
                                asset_id: z.ZodUUID;
                                derived_asset_id: z.ZodOptional<z.ZodUUID>;
                                version: z.ZodNumber;
                                name: z.ZodString;
                                href: z.ZodURL;
                                expires: z.ZodOptional<z.ZodISODateTime>;
                                size: z.ZodNumber;
                                hash: z.ZodObject<{
                                    "@type": z.ZodLiteral<"HashValue">;
                                    method: z.ZodLiteral<"SHA256">;
                                    hex: z.ZodString;
                                }, z.core.$strip>;
                                md5: z.ZodString;
                                integrity: z.ZodString;
                                duration: z.ZodNumber;
                                params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                            }, z.core.$strip>, z.ZodObject<{
                                "@type": z.ZodLiteral<"HTMLVideoElement">;
                                asset_id: z.ZodUUID;
                                derived_asset_id: z.ZodOptional<z.ZodUUID>;
                                version: z.ZodNumber;
                                name: z.ZodString;
                                href: z.ZodURL;
                                expires: z.ZodOptional<z.ZodISODateTime>;
                                size: z.ZodNumber;
                                hash: z.ZodObject<{
                                    "@type": z.ZodLiteral<"HashValue">;
                                    method: z.ZodLiteral<"SHA256">;
                                    hex: z.ZodString;
                                }, z.core.$strip>;
                                md5: z.ZodString;
                                integrity: z.ZodString;
                                duration: z.ZodNumber;
                                params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                            }, z.core.$strip>, z.ZodObject<{
                                "@type": z.ZodLiteral<"CustomElement">;
                                asset_id: z.ZodUUID;
                                derived_asset_id: z.ZodOptional<z.ZodUUID>;
                                version: z.ZodNumber;
                                name: z.ZodString;
                                href: z.ZodURL;
                                expires: z.ZodOptional<z.ZodISODateTime>;
                                size: z.ZodNumber;
                                hash: z.ZodObject<{
                                    "@type": z.ZodLiteral<"HashValue">;
                                    method: z.ZodLiteral<"SHA256">;
                                    hex: z.ZodString;
                                }, z.core.$strip>;
                                md5: z.ZodString;
                                integrity: z.ZodString;
                                duration: z.ZodNumber;
                                params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                                sources: z.ZodOptional<z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
                                    "@type": z.ZodLiteral<"HTMLImageElement">;
                                    hash: z.ZodObject<{
                                        "@type": z.ZodLiteral<"HashValue">;
                                        method: z.ZodLiteral<"SHA256">;
                                        hex: z.ZodString;
                                    }, z.core.$strip>;
                                    asset_id: z.ZodUUID;
                                    derived_asset_id: z.ZodOptional<z.ZodUUID>;
                                    version: z.ZodNumber;
                                    name: z.ZodString;
                                    href: z.ZodURL;
                                    expires: z.ZodOptional<z.ZodISODateTime>;
                                    size: z.ZodNumber;
                                    md5: z.ZodString;
                                    integrity: z.ZodString;
                                    params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                                }, z.core.$strip>, z.ZodObject<{
                                    "@type": z.ZodLiteral<"HTMLVideoElement">;
                                    hash: z.ZodObject<{
                                        "@type": z.ZodLiteral<"HashValue">;
                                        method: z.ZodLiteral<"SHA256">;
                                        hex: z.ZodString;
                                    }, z.core.$strip>;
                                    asset_id: z.ZodUUID;
                                    derived_asset_id: z.ZodOptional<z.ZodUUID>;
                                    version: z.ZodNumber;
                                    name: z.ZodString;
                                    href: z.ZodURL;
                                    expires: z.ZodOptional<z.ZodISODateTime>;
                                    size: z.ZodNumber;
                                    md5: z.ZodString;
                                    integrity: z.ZodString;
                                    params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                                }, z.core.$strip>, z.ZodObject<{
                                    "@type": z.ZodLiteral<"HTMLScriptElement">;
                                    asset_id: z.ZodUUID;
                                    version: z.ZodNumber;
                                    name: z.ZodString;
                                    href: z.ZodURL;
                                    expires: z.ZodOptional<z.ZodISODateTime>;
                                    size: z.ZodNumber;
                                    hash: z.ZodObject<{
                                        "@type": z.ZodLiteral<"HashValue">;
                                        method: z.ZodLiteral<"SHA256">;
                                        hex: z.ZodString;
                                    }, z.core.$strip>;
                                    md5: z.ZodString;
                                    integrity: z.ZodString;
                                }, z.core.$strip>]>>>;
                            }, z.core.$strip>]>>;
                        }, z.core.$strip>;
                        recurrence_rules: z.ZodOptional<z.ZodArray<z.ZodObject<{
                            "@type": z.ZodLiteral<"RecurrenceRule">;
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
                            first_day_of_week: z.ZodOptional<z.ZodEnum<{
                                mo: "mo";
                                tu: "tu";
                                we: "we";
                                th: "th";
                                fr: "fr";
                                sa: "sa";
                                su: "su";
                            }>>;
                            by_day: z.ZodOptional<z.ZodArray<z.ZodObject<{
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
                            by_year_day: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
                            by_week_no: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
                            by_hour: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
                            by_minute: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
                            by_second: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
                            by_set_position: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
                            time_zone: z.ZodOptional<z.ZodString>;
                            times: z.ZodOptional<z.ZodNumber>;
                            until: z.ZodOptional<z.ZodISODateTime>;
                        }, z.core.$strip>>>;
                        recurrence_overrides: z.ZodOptional<z.ZodRecord<z.ZodISODateTime, z.ZodRecord<z.ZodString, z.ZodJSONSchema>>>;
                        once_on: z.ZodOptional<z.ZodObject<{
                            "@type": z.ZodLiteral<"DOMEvent">;
                            type: z.ZodString;
                            match: z.ZodObject<{
                                "@type": z.ZodLiteral<"MatchPattern">;
                                code: z.ZodString;
                            }, z.core.$strip>;
                        }, z.core.$strip>>;
                        enable_on: z.ZodOptional<z.ZodObject<{
                            "@type": z.ZodLiteral<"DOMEvent">;
                            type: z.ZodString;
                            match: z.ZodObject<{
                                "@type": z.ZodLiteral<"MatchPattern">;
                                code: z.ZodString;
                            }, z.core.$strip>;
                        }, z.core.$strip>>;
                        disable_on: z.ZodOptional<z.ZodObject<{
                            "@type": z.ZodLiteral<"DOMEvent">;
                            type: z.ZodString;
                            match: z.ZodObject<{
                                "@type": z.ZodLiteral<"MatchPattern">;
                                code: z.ZodString;
                            }, z.core.$strip>;
                        }, z.core.$strip>>;
                    }, z.core.$strip>>;
                    $defs: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodObject<{
                        "@type": z.ZodLiteral<"Playlist">;
                        playlist_id: z.ZodUUID;
                        name: z.ZodString;
                        tags: z.ZodArray<z.ZodString>;
                        is_derived: z.ZodDefault<z.ZodBoolean>;
                        entries: z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
                            "@type": z.ZodLiteral<"HTMLImageElement">;
                            asset_id: z.ZodUUID;
                            derived_asset_id: z.ZodOptional<z.ZodUUID>;
                            version: z.ZodNumber;
                            name: z.ZodString;
                            href: z.ZodURL;
                            expires: z.ZodOptional<z.ZodISODateTime>;
                            size: z.ZodNumber;
                            hash: z.ZodObject<{
                                "@type": z.ZodLiteral<"HashValue">;
                                method: z.ZodLiteral<"SHA256">;
                                hex: z.ZodString;
                            }, z.core.$strip>;
                            md5: z.ZodString;
                            integrity: z.ZodString;
                            duration: z.ZodNumber;
                            params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                        }, z.core.$strip>, z.ZodObject<{
                            "@type": z.ZodLiteral<"HTMLVideoElement">;
                            asset_id: z.ZodUUID;
                            derived_asset_id: z.ZodOptional<z.ZodUUID>;
                            version: z.ZodNumber;
                            name: z.ZodString;
                            href: z.ZodURL;
                            expires: z.ZodOptional<z.ZodISODateTime>;
                            size: z.ZodNumber;
                            hash: z.ZodObject<{
                                "@type": z.ZodLiteral<"HashValue">;
                                method: z.ZodLiteral<"SHA256">;
                                hex: z.ZodString;
                            }, z.core.$strip>;
                            md5: z.ZodString;
                            integrity: z.ZodString;
                            duration: z.ZodNumber;
                            params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                        }, z.core.$strip>, z.ZodObject<{
                            "@type": z.ZodLiteral<"CustomElement">;
                            asset_id: z.ZodUUID;
                            derived_asset_id: z.ZodOptional<z.ZodUUID>;
                            version: z.ZodNumber;
                            name: z.ZodString;
                            href: z.ZodURL;
                            expires: z.ZodOptional<z.ZodISODateTime>;
                            size: z.ZodNumber;
                            hash: z.ZodObject<{
                                "@type": z.ZodLiteral<"HashValue">;
                                method: z.ZodLiteral<"SHA256">;
                                hex: z.ZodString;
                            }, z.core.$strip>;
                            md5: z.ZodString;
                            integrity: z.ZodString;
                            duration: z.ZodNumber;
                            params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                            sources: z.ZodOptional<z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
                                "@type": z.ZodLiteral<"HTMLImageElement">;
                                hash: z.ZodObject<{
                                    "@type": z.ZodLiteral<"HashValue">;
                                    method: z.ZodLiteral<"SHA256">;
                                    hex: z.ZodString;
                                }, z.core.$strip>;
                                asset_id: z.ZodUUID;
                                derived_asset_id: z.ZodOptional<z.ZodUUID>;
                                version: z.ZodNumber;
                                name: z.ZodString;
                                href: z.ZodURL;
                                expires: z.ZodOptional<z.ZodISODateTime>;
                                size: z.ZodNumber;
                                md5: z.ZodString;
                                integrity: z.ZodString;
                                params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                            }, z.core.$strip>, z.ZodObject<{
                                "@type": z.ZodLiteral<"HTMLVideoElement">;
                                hash: z.ZodObject<{
                                    "@type": z.ZodLiteral<"HashValue">;
                                    method: z.ZodLiteral<"SHA256">;
                                    hex: z.ZodString;
                                }, z.core.$strip>;
                                asset_id: z.ZodUUID;
                                derived_asset_id: z.ZodOptional<z.ZodUUID>;
                                version: z.ZodNumber;
                                name: z.ZodString;
                                href: z.ZodURL;
                                expires: z.ZodOptional<z.ZodISODateTime>;
                                size: z.ZodNumber;
                                md5: z.ZodString;
                                integrity: z.ZodString;
                                params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                            }, z.core.$strip>, z.ZodObject<{
                                "@type": z.ZodLiteral<"HTMLScriptElement">;
                                asset_id: z.ZodUUID;
                                version: z.ZodNumber;
                                name: z.ZodString;
                                href: z.ZodURL;
                                expires: z.ZodOptional<z.ZodISODateTime>;
                                size: z.ZodNumber;
                                hash: z.ZodObject<{
                                    "@type": z.ZodLiteral<"HashValue">;
                                    method: z.ZodLiteral<"SHA256">;
                                    hex: z.ZodString;
                                }, z.core.$strip>;
                                md5: z.ZodString;
                                integrity: z.ZodString;
                            }, z.core.$strip>]>>>;
                        }, z.core.$strip>]>>;
                    }, z.core.$strip>>>;
                    cluster: z.ZodOptional<z.ZodObject<{
                        "@type": z.ZodLiteral<"Cluster">;
                        label: z.ZodString;
                        cluster_id: z.ZodUUID;
                        peers: z.ZodArray<z.ZodUUID>;
                        ice_servers: z.ZodArray<z.ZodObject<{
                            "@type": z.ZodLiteral<"IceServer">;
                            urls: z.ZodUnion<readonly [z.ZodString, z.ZodArray<z.ZodString>]>;
                            username: z.ZodOptional<z.ZodString>;
                            credential: z.ZodOptional<z.ZodString>;
                        }, z.core.$strip>>;
                        signaling_servers: z.ZodArray<z.ZodObject<{
                            "@type": z.ZodLiteral<"SignalingServer">;
                            url: z.ZodURL;
                        }, z.core.$strip>>;
                        enable_loopback: z.ZodOptional<z.ZodBoolean>;
                    }, z.core.$strip>>;
                    recipe_id: z.ZodUUID;
                    publish_id: z.ZodUUID;
                    publisher_identity: z.ZodString;
                    canvas_id: z.ZodUUID;
                    viewport_id: z.ZodString;
                    create_timestamp: z.ZodISODateTime;
                    modify_timestamp: z.ZodISODateTime;
                    expiry_timestamp: z.ZodOptional<z.ZodISODateTime>;
                    "@type": z.ZodLiteral<"Recipe">;
                }, z.core.$strip>;
                recipe_link: z.ZodObject<{
                    "@type": z.ZodLiteral<"RecipeLink">;
                    recipe_id: z.ZodUUID;
                    ref_id: z.ZodOptional<z.ZodString>;
                    href: z.ZodURL;
                    expires: z.ZodOptional<z.ZodISODateTime>;
                    size: z.ZodNumber;
                    hash: z.ZodObject<{
                        "@type": z.ZodLiteral<"HashValue">;
                        method: z.ZodLiteral<"SHA256">;
                        hex: z.ZodString;
                    }, z.core.$strip>;
                    md5: z.ZodString;
                    integrity: z.ZodString;
                }, z.core.$strip>;
                s3_metadata: z.ZodRecord<z.ZodString, z.ZodUnknown>;
                s3_uri: z.ZodString;
                create_timestamp: z.ZodISODateTime;
                modify_timestamp: z.ZodISODateTime;
                expiry_timestamp: z.ZodNullable<z.ZodISODateTime>;
                is_expired: z.ZodBoolean;
            }, z.core.$strip>>;
            next_token: z.ZodNullable<z.ZodString>;
        }, z.core.$strip>;
    }, z.core.$strip> | z.ZodUnion<readonly [z.ZodObject<{
        status: z.ZodLiteral<204>;
    }, z.core.$strip> | z.ZodObject<{
        status: z.ZodLiteral<200 | 201>;
        body: z.ZodObject<{
            '@type': z.ZodLiteral<"ListRecipesResponse">;
            recipes: z.ZodArray<z.ZodObject<{
                "@type": z.ZodLiteral<"RecipeOutputRecord">;
                tenant_id: z.ZodUUID;
                recipe_id: z.ZodUUID;
                publish_id: z.ZodUUID;
                recipe_data: z.ZodObject<{
                    transition: z.ZodObject<{
                        "@type": z.ZodLiteral<"Transition">;
                        asset_id: z.ZodUUID;
                        version: z.ZodNumber;
                        name: z.ZodString;
                        href: z.ZodURL;
                        expires: z.ZodOptional<z.ZodISODateTime>;
                        size: z.ZodNumber;
                        hash: z.ZodObject<{
                            "@type": z.ZodLiteral<"HashValue">;
                            method: z.ZodLiteral<"SHA256">;
                            hex: z.ZodString;
                        }, z.core.$strip>;
                        md5: z.ZodString;
                        integrity: z.ZodString;
                        duration: z.ZodNumber;
                        params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                        sources: z.ZodOptional<z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
                            "@type": z.ZodLiteral<"HTMLImageElement">;
                            hash: z.ZodObject<{
                                "@type": z.ZodLiteral<"HashValue">;
                                method: z.ZodLiteral<"SHA256">;
                                hex: z.ZodString;
                            }, z.core.$strip>;
                            asset_id: z.ZodUUID;
                            derived_asset_id: z.ZodOptional<z.ZodUUID>;
                            version: z.ZodNumber;
                            name: z.ZodString;
                            href: z.ZodURL;
                            expires: z.ZodOptional<z.ZodISODateTime>;
                            size: z.ZodNumber;
                            md5: z.ZodString;
                            integrity: z.ZodString;
                            params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                        }, z.core.$strip>, z.ZodObject<{
                            "@type": z.ZodLiteral<"HTMLVideoElement">;
                            hash: z.ZodObject<{
                                "@type": z.ZodLiteral<"HashValue">;
                                method: z.ZodLiteral<"SHA256">;
                                hex: z.ZodString;
                            }, z.core.$strip>;
                            asset_id: z.ZodUUID;
                            derived_asset_id: z.ZodOptional<z.ZodUUID>;
                            version: z.ZodNumber;
                            name: z.ZodString;
                            href: z.ZodURL;
                            expires: z.ZodOptional<z.ZodISODateTime>;
                            size: z.ZodNumber;
                            md5: z.ZodString;
                            integrity: z.ZodString;
                            params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                        }, z.core.$strip>, z.ZodObject<{
                            "@type": z.ZodLiteral<"HTMLScriptElement">;
                            asset_id: z.ZodUUID;
                            version: z.ZodNumber;
                            name: z.ZodString;
                            href: z.ZodURL;
                            expires: z.ZodOptional<z.ZodISODateTime>;
                            size: z.ZodNumber;
                            hash: z.ZodObject<{
                                "@type": z.ZodLiteral<"HashValue">;
                                method: z.ZodLiteral<"SHA256">;
                                hex: z.ZodString;
                            }, z.core.$strip>;
                            md5: z.ZodString;
                            integrity: z.ZodString;
                        }, z.core.$strip>]>>>;
                    }, z.core.$strip>;
                    scheduled_playlists: z.ZodArray<z.ZodObject<{
                        "@type": z.ZodLiteral<"ScheduledPlaylist">;
                        scheduled_playlist_id: z.ZodUUID;
                        priority: z.ZodNumber;
                        start: z.ZodISODateTime;
                        time_zone: z.ZodString;
                        duration: z.ZodString;
                        playlist: z.ZodObject<{
                            "@type": z.ZodLiteral<"Playlist">;
                            playlist_id: z.ZodUUID;
                            name: z.ZodString;
                            tags: z.ZodArray<z.ZodString>;
                            is_derived: z.ZodDefault<z.ZodBoolean>;
                            entries: z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
                                "@type": z.ZodLiteral<"HTMLImageElement">;
                                asset_id: z.ZodUUID;
                                derived_asset_id: z.ZodOptional<z.ZodUUID>;
                                version: z.ZodNumber;
                                name: z.ZodString;
                                href: z.ZodURL;
                                expires: z.ZodOptional<z.ZodISODateTime>;
                                size: z.ZodNumber;
                                hash: z.ZodObject<{
                                    "@type": z.ZodLiteral<"HashValue">;
                                    method: z.ZodLiteral<"SHA256">;
                                    hex: z.ZodString;
                                }, z.core.$strip>;
                                md5: z.ZodString;
                                integrity: z.ZodString;
                                duration: z.ZodNumber;
                                params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                            }, z.core.$strip>, z.ZodObject<{
                                "@type": z.ZodLiteral<"HTMLVideoElement">;
                                asset_id: z.ZodUUID;
                                derived_asset_id: z.ZodOptional<z.ZodUUID>;
                                version: z.ZodNumber;
                                name: z.ZodString;
                                href: z.ZodURL;
                                expires: z.ZodOptional<z.ZodISODateTime>;
                                size: z.ZodNumber;
                                hash: z.ZodObject<{
                                    "@type": z.ZodLiteral<"HashValue">;
                                    method: z.ZodLiteral<"SHA256">;
                                    hex: z.ZodString;
                                }, z.core.$strip>;
                                md5: z.ZodString;
                                integrity: z.ZodString;
                                duration: z.ZodNumber;
                                params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                            }, z.core.$strip>, z.ZodObject<{
                                "@type": z.ZodLiteral<"CustomElement">;
                                asset_id: z.ZodUUID;
                                derived_asset_id: z.ZodOptional<z.ZodUUID>;
                                version: z.ZodNumber;
                                name: z.ZodString;
                                href: z.ZodURL;
                                expires: z.ZodOptional<z.ZodISODateTime>;
                                size: z.ZodNumber;
                                hash: z.ZodObject<{
                                    "@type": z.ZodLiteral<"HashValue">;
                                    method: z.ZodLiteral<"SHA256">;
                                    hex: z.ZodString;
                                }, z.core.$strip>;
                                md5: z.ZodString;
                                integrity: z.ZodString;
                                duration: z.ZodNumber;
                                params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                                sources: z.ZodOptional<z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
                                    "@type": z.ZodLiteral<"HTMLImageElement">;
                                    hash: z.ZodObject<{
                                        "@type": z.ZodLiteral<"HashValue">;
                                        method: z.ZodLiteral<"SHA256">;
                                        hex: z.ZodString;
                                    }, z.core.$strip>;
                                    asset_id: z.ZodUUID;
                                    derived_asset_id: z.ZodOptional<z.ZodUUID>;
                                    version: z.ZodNumber;
                                    name: z.ZodString;
                                    href: z.ZodURL;
                                    expires: z.ZodOptional<z.ZodISODateTime>;
                                    size: z.ZodNumber;
                                    md5: z.ZodString;
                                    integrity: z.ZodString;
                                    params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                                }, z.core.$strip>, z.ZodObject<{
                                    "@type": z.ZodLiteral<"HTMLVideoElement">;
                                    hash: z.ZodObject<{
                                        "@type": z.ZodLiteral<"HashValue">;
                                        method: z.ZodLiteral<"SHA256">;
                                        hex: z.ZodString;
                                    }, z.core.$strip>;
                                    asset_id: z.ZodUUID;
                                    derived_asset_id: z.ZodOptional<z.ZodUUID>;
                                    version: z.ZodNumber;
                                    name: z.ZodString;
                                    href: z.ZodURL;
                                    expires: z.ZodOptional<z.ZodISODateTime>;
                                    size: z.ZodNumber;
                                    md5: z.ZodString;
                                    integrity: z.ZodString;
                                    params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                                }, z.core.$strip>, z.ZodObject<{
                                    "@type": z.ZodLiteral<"HTMLScriptElement">;
                                    asset_id: z.ZodUUID;
                                    version: z.ZodNumber;
                                    name: z.ZodString;
                                    href: z.ZodURL;
                                    expires: z.ZodOptional<z.ZodISODateTime>;
                                    size: z.ZodNumber;
                                    hash: z.ZodObject<{
                                        "@type": z.ZodLiteral<"HashValue">;
                                        method: z.ZodLiteral<"SHA256">;
                                        hex: z.ZodString;
                                    }, z.core.$strip>;
                                    md5: z.ZodString;
                                    integrity: z.ZodString;
                                }, z.core.$strip>]>>>;
                            }, z.core.$strip>]>>;
                        }, z.core.$strip>;
                        recurrence_rules: z.ZodOptional<z.ZodArray<z.ZodObject<{
                            "@type": z.ZodLiteral<"RecurrenceRule">;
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
                            first_day_of_week: z.ZodOptional<z.ZodEnum<{
                                mo: "mo";
                                tu: "tu";
                                we: "we";
                                th: "th";
                                fr: "fr";
                                sa: "sa";
                                su: "su";
                            }>>;
                            by_day: z.ZodOptional<z.ZodArray<z.ZodObject<{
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
                            by_year_day: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
                            by_week_no: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
                            by_hour: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
                            by_minute: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
                            by_second: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
                            by_set_position: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
                            time_zone: z.ZodOptional<z.ZodString>;
                            times: z.ZodOptional<z.ZodNumber>;
                            until: z.ZodOptional<z.ZodISODateTime>;
                        }, z.core.$strip>>>;
                        recurrence_overrides: z.ZodOptional<z.ZodRecord<z.ZodISODateTime, z.ZodRecord<z.ZodString, z.ZodJSONSchema>>>;
                        once_on: z.ZodOptional<z.ZodObject<{
                            "@type": z.ZodLiteral<"DOMEvent">;
                            type: z.ZodString;
                            match: z.ZodObject<{
                                "@type": z.ZodLiteral<"MatchPattern">;
                                code: z.ZodString;
                            }, z.core.$strip>;
                        }, z.core.$strip>>;
                        enable_on: z.ZodOptional<z.ZodObject<{
                            "@type": z.ZodLiteral<"DOMEvent">;
                            type: z.ZodString;
                            match: z.ZodObject<{
                                "@type": z.ZodLiteral<"MatchPattern">;
                                code: z.ZodString;
                            }, z.core.$strip>;
                        }, z.core.$strip>>;
                        disable_on: z.ZodOptional<z.ZodObject<{
                            "@type": z.ZodLiteral<"DOMEvent">;
                            type: z.ZodString;
                            match: z.ZodObject<{
                                "@type": z.ZodLiteral<"MatchPattern">;
                                code: z.ZodString;
                            }, z.core.$strip>;
                        }, z.core.$strip>>;
                    }, z.core.$strip>>;
                    $defs: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodObject<{
                        "@type": z.ZodLiteral<"Playlist">;
                        playlist_id: z.ZodUUID;
                        name: z.ZodString;
                        tags: z.ZodArray<z.ZodString>;
                        is_derived: z.ZodDefault<z.ZodBoolean>;
                        entries: z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
                            "@type": z.ZodLiteral<"HTMLImageElement">;
                            asset_id: z.ZodUUID;
                            derived_asset_id: z.ZodOptional<z.ZodUUID>;
                            version: z.ZodNumber;
                            name: z.ZodString;
                            href: z.ZodURL;
                            expires: z.ZodOptional<z.ZodISODateTime>;
                            size: z.ZodNumber;
                            hash: z.ZodObject<{
                                "@type": z.ZodLiteral<"HashValue">;
                                method: z.ZodLiteral<"SHA256">;
                                hex: z.ZodString;
                            }, z.core.$strip>;
                            md5: z.ZodString;
                            integrity: z.ZodString;
                            duration: z.ZodNumber;
                            params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                        }, z.core.$strip>, z.ZodObject<{
                            "@type": z.ZodLiteral<"HTMLVideoElement">;
                            asset_id: z.ZodUUID;
                            derived_asset_id: z.ZodOptional<z.ZodUUID>;
                            version: z.ZodNumber;
                            name: z.ZodString;
                            href: z.ZodURL;
                            expires: z.ZodOptional<z.ZodISODateTime>;
                            size: z.ZodNumber;
                            hash: z.ZodObject<{
                                "@type": z.ZodLiteral<"HashValue">;
                                method: z.ZodLiteral<"SHA256">;
                                hex: z.ZodString;
                            }, z.core.$strip>;
                            md5: z.ZodString;
                            integrity: z.ZodString;
                            duration: z.ZodNumber;
                            params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                        }, z.core.$strip>, z.ZodObject<{
                            "@type": z.ZodLiteral<"CustomElement">;
                            asset_id: z.ZodUUID;
                            derived_asset_id: z.ZodOptional<z.ZodUUID>;
                            version: z.ZodNumber;
                            name: z.ZodString;
                            href: z.ZodURL;
                            expires: z.ZodOptional<z.ZodISODateTime>;
                            size: z.ZodNumber;
                            hash: z.ZodObject<{
                                "@type": z.ZodLiteral<"HashValue">;
                                method: z.ZodLiteral<"SHA256">;
                                hex: z.ZodString;
                            }, z.core.$strip>;
                            md5: z.ZodString;
                            integrity: z.ZodString;
                            duration: z.ZodNumber;
                            params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                            sources: z.ZodOptional<z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
                                "@type": z.ZodLiteral<"HTMLImageElement">;
                                hash: z.ZodObject<{
                                    "@type": z.ZodLiteral<"HashValue">;
                                    method: z.ZodLiteral<"SHA256">;
                                    hex: z.ZodString;
                                }, z.core.$strip>;
                                asset_id: z.ZodUUID;
                                derived_asset_id: z.ZodOptional<z.ZodUUID>;
                                version: z.ZodNumber;
                                name: z.ZodString;
                                href: z.ZodURL;
                                expires: z.ZodOptional<z.ZodISODateTime>;
                                size: z.ZodNumber;
                                md5: z.ZodString;
                                integrity: z.ZodString;
                                params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                            }, z.core.$strip>, z.ZodObject<{
                                "@type": z.ZodLiteral<"HTMLVideoElement">;
                                hash: z.ZodObject<{
                                    "@type": z.ZodLiteral<"HashValue">;
                                    method: z.ZodLiteral<"SHA256">;
                                    hex: z.ZodString;
                                }, z.core.$strip>;
                                asset_id: z.ZodUUID;
                                derived_asset_id: z.ZodOptional<z.ZodUUID>;
                                version: z.ZodNumber;
                                name: z.ZodString;
                                href: z.ZodURL;
                                expires: z.ZodOptional<z.ZodISODateTime>;
                                size: z.ZodNumber;
                                md5: z.ZodString;
                                integrity: z.ZodString;
                                params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                            }, z.core.$strip>, z.ZodObject<{
                                "@type": z.ZodLiteral<"HTMLScriptElement">;
                                asset_id: z.ZodUUID;
                                version: z.ZodNumber;
                                name: z.ZodString;
                                href: z.ZodURL;
                                expires: z.ZodOptional<z.ZodISODateTime>;
                                size: z.ZodNumber;
                                hash: z.ZodObject<{
                                    "@type": z.ZodLiteral<"HashValue">;
                                    method: z.ZodLiteral<"SHA256">;
                                    hex: z.ZodString;
                                }, z.core.$strip>;
                                md5: z.ZodString;
                                integrity: z.ZodString;
                            }, z.core.$strip>]>>>;
                        }, z.core.$strip>]>>;
                    }, z.core.$strip>>>;
                    cluster: z.ZodOptional<z.ZodObject<{
                        "@type": z.ZodLiteral<"Cluster">;
                        label: z.ZodString;
                        cluster_id: z.ZodUUID;
                        peers: z.ZodArray<z.ZodUUID>;
                        ice_servers: z.ZodArray<z.ZodObject<{
                            "@type": z.ZodLiteral<"IceServer">;
                            urls: z.ZodUnion<readonly [z.ZodString, z.ZodArray<z.ZodString>]>;
                            username: z.ZodOptional<z.ZodString>;
                            credential: z.ZodOptional<z.ZodString>;
                        }, z.core.$strip>>;
                        signaling_servers: z.ZodArray<z.ZodObject<{
                            "@type": z.ZodLiteral<"SignalingServer">;
                            url: z.ZodURL;
                        }, z.core.$strip>>;
                        enable_loopback: z.ZodOptional<z.ZodBoolean>;
                    }, z.core.$strip>>;
                    recipe_id: z.ZodUUID;
                    publish_id: z.ZodUUID;
                    publisher_identity: z.ZodString;
                    canvas_id: z.ZodUUID;
                    viewport_id: z.ZodString;
                    create_timestamp: z.ZodISODateTime;
                    modify_timestamp: z.ZodISODateTime;
                    expiry_timestamp: z.ZodOptional<z.ZodISODateTime>;
                    "@type": z.ZodLiteral<"Recipe">;
                }, z.core.$strip>;
                recipe_link: z.ZodObject<{
                    "@type": z.ZodLiteral<"RecipeLink">;
                    recipe_id: z.ZodUUID;
                    ref_id: z.ZodOptional<z.ZodString>;
                    href: z.ZodURL;
                    expires: z.ZodOptional<z.ZodISODateTime>;
                    size: z.ZodNumber;
                    hash: z.ZodObject<{
                        "@type": z.ZodLiteral<"HashValue">;
                        method: z.ZodLiteral<"SHA256">;
                        hex: z.ZodString;
                    }, z.core.$strip>;
                    md5: z.ZodString;
                    integrity: z.ZodString;
                }, z.core.$strip>;
                s3_metadata: z.ZodRecord<z.ZodString, z.ZodUnknown>;
                s3_uri: z.ZodString;
                create_timestamp: z.ZodISODateTime;
                modify_timestamp: z.ZodISODateTime;
                expiry_timestamp: z.ZodNullable<z.ZodISODateTime>;
                is_expired: z.ZodBoolean;
            }, z.core.$strip>>;
            next_token: z.ZodNullable<z.ZodString>;
        }, z.core.$strip>;
    }, z.core.$strip>, z.ZodObject<{
        status: z.ZodLiteral<304>;
    }, z.core.$strip>]>, import("@orpc/contract").MergedErrorMap<Record<never, never>, Record<string, ErrorDefinition & {
        data: typeof ErrorResponseSchema;
    }>>, {
        routeErrors: {
            default: string;
            byName: Record<string, string>;
            request: {
                default: string;
                byName: {
                    RecipeDbBadRequestError: string;
                };
            };
            response: {
                default: string;
                byName: {
                    RecipeDbBadGatewayError: string;
                };
            };
        };
    } & Record<never, never>>;
    createRecipe: import("@orpc/contract").ContractProcedureBuilderWithInputOutput<z.ZodObject<{
        body: z.ZodObject<{
            '@type': z.ZodLiteral<"CreateRecipeRequest">;
            client_request_token: z.ZodOptional<z.ZodString>;
            tenant_id: z.ZodUUID;
            recipe_input: z.ZodObject<{
                transition: z.ZodObject<{
                    "@type": z.ZodLiteral<"Transition">;
                    asset_id: z.ZodUUID;
                    version: z.ZodNumber;
                    name: z.ZodString;
                    href: z.ZodURL;
                    expires: z.ZodOptional<z.ZodISODateTime>;
                    size: z.ZodNumber;
                    hash: z.ZodObject<{
                        "@type": z.ZodLiteral<"HashValue">;
                        method: z.ZodLiteral<"SHA256">;
                        hex: z.ZodString;
                    }, z.core.$strip>;
                    md5: z.ZodString;
                    integrity: z.ZodString;
                    duration: z.ZodNumber;
                    params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                    sources: z.ZodOptional<z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
                        "@type": z.ZodLiteral<"HTMLImageElement">;
                        hash: z.ZodObject<{
                            "@type": z.ZodLiteral<"HashValue">;
                            method: z.ZodLiteral<"SHA256">;
                            hex: z.ZodString;
                        }, z.core.$strip>;
                        asset_id: z.ZodUUID;
                        derived_asset_id: z.ZodOptional<z.ZodUUID>;
                        version: z.ZodNumber;
                        name: z.ZodString;
                        href: z.ZodURL;
                        expires: z.ZodOptional<z.ZodISODateTime>;
                        size: z.ZodNumber;
                        md5: z.ZodString;
                        integrity: z.ZodString;
                        params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                    }, z.core.$strip>, z.ZodObject<{
                        "@type": z.ZodLiteral<"HTMLVideoElement">;
                        hash: z.ZodObject<{
                            "@type": z.ZodLiteral<"HashValue">;
                            method: z.ZodLiteral<"SHA256">;
                            hex: z.ZodString;
                        }, z.core.$strip>;
                        asset_id: z.ZodUUID;
                        derived_asset_id: z.ZodOptional<z.ZodUUID>;
                        version: z.ZodNumber;
                        name: z.ZodString;
                        href: z.ZodURL;
                        expires: z.ZodOptional<z.ZodISODateTime>;
                        size: z.ZodNumber;
                        md5: z.ZodString;
                        integrity: z.ZodString;
                        params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                    }, z.core.$strip>, z.ZodObject<{
                        "@type": z.ZodLiteral<"HTMLScriptElement">;
                        asset_id: z.ZodUUID;
                        version: z.ZodNumber;
                        name: z.ZodString;
                        href: z.ZodURL;
                        expires: z.ZodOptional<z.ZodISODateTime>;
                        size: z.ZodNumber;
                        hash: z.ZodObject<{
                            "@type": z.ZodLiteral<"HashValue">;
                            method: z.ZodLiteral<"SHA256">;
                            hex: z.ZodString;
                        }, z.core.$strip>;
                        md5: z.ZodString;
                        integrity: z.ZodString;
                    }, z.core.$strip>]>>>;
                }, z.core.$strip>;
                scheduled_playlists: z.ZodArray<z.ZodObject<{
                    "@type": z.ZodLiteral<"ScheduledPlaylist">;
                    scheduled_playlist_id: z.ZodUUID;
                    priority: z.ZodNumber;
                    start: z.ZodISODateTime;
                    time_zone: z.ZodString;
                    duration: z.ZodString;
                    playlist: z.ZodObject<{
                        "@type": z.ZodLiteral<"Playlist">;
                        playlist_id: z.ZodUUID;
                        name: z.ZodString;
                        tags: z.ZodArray<z.ZodString>;
                        is_derived: z.ZodDefault<z.ZodBoolean>;
                        entries: z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
                            "@type": z.ZodLiteral<"HTMLImageElement">;
                            asset_id: z.ZodUUID;
                            derived_asset_id: z.ZodOptional<z.ZodUUID>;
                            version: z.ZodNumber;
                            name: z.ZodString;
                            href: z.ZodURL;
                            expires: z.ZodOptional<z.ZodISODateTime>;
                            size: z.ZodNumber;
                            hash: z.ZodObject<{
                                "@type": z.ZodLiteral<"HashValue">;
                                method: z.ZodLiteral<"SHA256">;
                                hex: z.ZodString;
                            }, z.core.$strip>;
                            md5: z.ZodString;
                            integrity: z.ZodString;
                            duration: z.ZodNumber;
                            params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                        }, z.core.$strip>, z.ZodObject<{
                            "@type": z.ZodLiteral<"HTMLVideoElement">;
                            asset_id: z.ZodUUID;
                            derived_asset_id: z.ZodOptional<z.ZodUUID>;
                            version: z.ZodNumber;
                            name: z.ZodString;
                            href: z.ZodURL;
                            expires: z.ZodOptional<z.ZodISODateTime>;
                            size: z.ZodNumber;
                            hash: z.ZodObject<{
                                "@type": z.ZodLiteral<"HashValue">;
                                method: z.ZodLiteral<"SHA256">;
                                hex: z.ZodString;
                            }, z.core.$strip>;
                            md5: z.ZodString;
                            integrity: z.ZodString;
                            duration: z.ZodNumber;
                            params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                        }, z.core.$strip>, z.ZodObject<{
                            "@type": z.ZodLiteral<"CustomElement">;
                            asset_id: z.ZodUUID;
                            derived_asset_id: z.ZodOptional<z.ZodUUID>;
                            version: z.ZodNumber;
                            name: z.ZodString;
                            href: z.ZodURL;
                            expires: z.ZodOptional<z.ZodISODateTime>;
                            size: z.ZodNumber;
                            hash: z.ZodObject<{
                                "@type": z.ZodLiteral<"HashValue">;
                                method: z.ZodLiteral<"SHA256">;
                                hex: z.ZodString;
                            }, z.core.$strip>;
                            md5: z.ZodString;
                            integrity: z.ZodString;
                            duration: z.ZodNumber;
                            params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                            sources: z.ZodOptional<z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
                                "@type": z.ZodLiteral<"HTMLImageElement">;
                                hash: z.ZodObject<{
                                    "@type": z.ZodLiteral<"HashValue">;
                                    method: z.ZodLiteral<"SHA256">;
                                    hex: z.ZodString;
                                }, z.core.$strip>;
                                asset_id: z.ZodUUID;
                                derived_asset_id: z.ZodOptional<z.ZodUUID>;
                                version: z.ZodNumber;
                                name: z.ZodString;
                                href: z.ZodURL;
                                expires: z.ZodOptional<z.ZodISODateTime>;
                                size: z.ZodNumber;
                                md5: z.ZodString;
                                integrity: z.ZodString;
                                params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                            }, z.core.$strip>, z.ZodObject<{
                                "@type": z.ZodLiteral<"HTMLVideoElement">;
                                hash: z.ZodObject<{
                                    "@type": z.ZodLiteral<"HashValue">;
                                    method: z.ZodLiteral<"SHA256">;
                                    hex: z.ZodString;
                                }, z.core.$strip>;
                                asset_id: z.ZodUUID;
                                derived_asset_id: z.ZodOptional<z.ZodUUID>;
                                version: z.ZodNumber;
                                name: z.ZodString;
                                href: z.ZodURL;
                                expires: z.ZodOptional<z.ZodISODateTime>;
                                size: z.ZodNumber;
                                md5: z.ZodString;
                                integrity: z.ZodString;
                                params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                            }, z.core.$strip>, z.ZodObject<{
                                "@type": z.ZodLiteral<"HTMLScriptElement">;
                                asset_id: z.ZodUUID;
                                version: z.ZodNumber;
                                name: z.ZodString;
                                href: z.ZodURL;
                                expires: z.ZodOptional<z.ZodISODateTime>;
                                size: z.ZodNumber;
                                hash: z.ZodObject<{
                                    "@type": z.ZodLiteral<"HashValue">;
                                    method: z.ZodLiteral<"SHA256">;
                                    hex: z.ZodString;
                                }, z.core.$strip>;
                                md5: z.ZodString;
                                integrity: z.ZodString;
                            }, z.core.$strip>]>>>;
                        }, z.core.$strip>]>>;
                    }, z.core.$strip>;
                    recurrence_rules: z.ZodOptional<z.ZodArray<z.ZodObject<{
                        "@type": z.ZodLiteral<"RecurrenceRule">;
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
                        first_day_of_week: z.ZodOptional<z.ZodEnum<{
                            mo: "mo";
                            tu: "tu";
                            we: "we";
                            th: "th";
                            fr: "fr";
                            sa: "sa";
                            su: "su";
                        }>>;
                        by_day: z.ZodOptional<z.ZodArray<z.ZodObject<{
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
                        by_year_day: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
                        by_week_no: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
                        by_hour: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
                        by_minute: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
                        by_second: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
                        by_set_position: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
                        time_zone: z.ZodOptional<z.ZodString>;
                        times: z.ZodOptional<z.ZodNumber>;
                        until: z.ZodOptional<z.ZodISODateTime>;
                    }, z.core.$strip>>>;
                    recurrence_overrides: z.ZodOptional<z.ZodRecord<z.ZodISODateTime, z.ZodRecord<z.ZodString, z.ZodJSONSchema>>>;
                    once_on: z.ZodOptional<z.ZodObject<{
                        "@type": z.ZodLiteral<"DOMEvent">;
                        type: z.ZodString;
                        match: z.ZodObject<{
                            "@type": z.ZodLiteral<"MatchPattern">;
                            code: z.ZodString;
                        }, z.core.$strip>;
                    }, z.core.$strip>>;
                    enable_on: z.ZodOptional<z.ZodObject<{
                        "@type": z.ZodLiteral<"DOMEvent">;
                        type: z.ZodString;
                        match: z.ZodObject<{
                            "@type": z.ZodLiteral<"MatchPattern">;
                            code: z.ZodString;
                        }, z.core.$strip>;
                    }, z.core.$strip>>;
                    disable_on: z.ZodOptional<z.ZodObject<{
                        "@type": z.ZodLiteral<"DOMEvent">;
                        type: z.ZodString;
                        match: z.ZodObject<{
                            "@type": z.ZodLiteral<"MatchPattern">;
                            code: z.ZodString;
                        }, z.core.$strip>;
                    }, z.core.$strip>>;
                }, z.core.$strip>>;
                $defs: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodObject<{
                    "@type": z.ZodLiteral<"Playlist">;
                    playlist_id: z.ZodUUID;
                    name: z.ZodString;
                    tags: z.ZodArray<z.ZodString>;
                    is_derived: z.ZodDefault<z.ZodBoolean>;
                    entries: z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
                        "@type": z.ZodLiteral<"HTMLImageElement">;
                        asset_id: z.ZodUUID;
                        derived_asset_id: z.ZodOptional<z.ZodUUID>;
                        version: z.ZodNumber;
                        name: z.ZodString;
                        href: z.ZodURL;
                        expires: z.ZodOptional<z.ZodISODateTime>;
                        size: z.ZodNumber;
                        hash: z.ZodObject<{
                            "@type": z.ZodLiteral<"HashValue">;
                            method: z.ZodLiteral<"SHA256">;
                            hex: z.ZodString;
                        }, z.core.$strip>;
                        md5: z.ZodString;
                        integrity: z.ZodString;
                        duration: z.ZodNumber;
                        params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                    }, z.core.$strip>, z.ZodObject<{
                        "@type": z.ZodLiteral<"HTMLVideoElement">;
                        asset_id: z.ZodUUID;
                        derived_asset_id: z.ZodOptional<z.ZodUUID>;
                        version: z.ZodNumber;
                        name: z.ZodString;
                        href: z.ZodURL;
                        expires: z.ZodOptional<z.ZodISODateTime>;
                        size: z.ZodNumber;
                        hash: z.ZodObject<{
                            "@type": z.ZodLiteral<"HashValue">;
                            method: z.ZodLiteral<"SHA256">;
                            hex: z.ZodString;
                        }, z.core.$strip>;
                        md5: z.ZodString;
                        integrity: z.ZodString;
                        duration: z.ZodNumber;
                        params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                    }, z.core.$strip>, z.ZodObject<{
                        "@type": z.ZodLiteral<"CustomElement">;
                        asset_id: z.ZodUUID;
                        derived_asset_id: z.ZodOptional<z.ZodUUID>;
                        version: z.ZodNumber;
                        name: z.ZodString;
                        href: z.ZodURL;
                        expires: z.ZodOptional<z.ZodISODateTime>;
                        size: z.ZodNumber;
                        hash: z.ZodObject<{
                            "@type": z.ZodLiteral<"HashValue">;
                            method: z.ZodLiteral<"SHA256">;
                            hex: z.ZodString;
                        }, z.core.$strip>;
                        md5: z.ZodString;
                        integrity: z.ZodString;
                        duration: z.ZodNumber;
                        params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                        sources: z.ZodOptional<z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
                            "@type": z.ZodLiteral<"HTMLImageElement">;
                            hash: z.ZodObject<{
                                "@type": z.ZodLiteral<"HashValue">;
                                method: z.ZodLiteral<"SHA256">;
                                hex: z.ZodString;
                            }, z.core.$strip>;
                            asset_id: z.ZodUUID;
                            derived_asset_id: z.ZodOptional<z.ZodUUID>;
                            version: z.ZodNumber;
                            name: z.ZodString;
                            href: z.ZodURL;
                            expires: z.ZodOptional<z.ZodISODateTime>;
                            size: z.ZodNumber;
                            md5: z.ZodString;
                            integrity: z.ZodString;
                            params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                        }, z.core.$strip>, z.ZodObject<{
                            "@type": z.ZodLiteral<"HTMLVideoElement">;
                            hash: z.ZodObject<{
                                "@type": z.ZodLiteral<"HashValue">;
                                method: z.ZodLiteral<"SHA256">;
                                hex: z.ZodString;
                            }, z.core.$strip>;
                            asset_id: z.ZodUUID;
                            derived_asset_id: z.ZodOptional<z.ZodUUID>;
                            version: z.ZodNumber;
                            name: z.ZodString;
                            href: z.ZodURL;
                            expires: z.ZodOptional<z.ZodISODateTime>;
                            size: z.ZodNumber;
                            md5: z.ZodString;
                            integrity: z.ZodString;
                            params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                        }, z.core.$strip>, z.ZodObject<{
                            "@type": z.ZodLiteral<"HTMLScriptElement">;
                            asset_id: z.ZodUUID;
                            version: z.ZodNumber;
                            name: z.ZodString;
                            href: z.ZodURL;
                            expires: z.ZodOptional<z.ZodISODateTime>;
                            size: z.ZodNumber;
                            hash: z.ZodObject<{
                                "@type": z.ZodLiteral<"HashValue">;
                                method: z.ZodLiteral<"SHA256">;
                                hex: z.ZodString;
                            }, z.core.$strip>;
                            md5: z.ZodString;
                            integrity: z.ZodString;
                        }, z.core.$strip>]>>>;
                    }, z.core.$strip>]>>;
                }, z.core.$strip>>>;
                cluster: z.ZodOptional<z.ZodObject<{
                    "@type": z.ZodLiteral<"Cluster">;
                    label: z.ZodString;
                    cluster_id: z.ZodUUID;
                    peers: z.ZodArray<z.ZodUUID>;
                    ice_servers: z.ZodArray<z.ZodObject<{
                        "@type": z.ZodLiteral<"IceServer">;
                        urls: z.ZodUnion<readonly [z.ZodString, z.ZodArray<z.ZodString>]>;
                        username: z.ZodOptional<z.ZodString>;
                        credential: z.ZodOptional<z.ZodString>;
                    }, z.core.$strip>>;
                    signaling_servers: z.ZodArray<z.ZodObject<{
                        "@type": z.ZodLiteral<"SignalingServer">;
                        url: z.ZodURL;
                    }, z.core.$strip>>;
                    enable_loopback: z.ZodOptional<z.ZodBoolean>;
                }, z.core.$strip>>;
                "@type": z.ZodLiteral<"RecipeInput">;
                publish_id: z.ZodUUID;
                publisher_identity: z.ZodString;
                canvas_viewports: z.ZodArray<z.ZodObject<{
                    "@type": z.ZodLiteral<"CanvasViewportInput">;
                    canvas_id: z.ZodUUID;
                    canvas_name: z.ZodString;
                    viewport_ids: z.ZodArray<z.ZodString>;
                }, z.core.$strip>>;
                derived_playlists: z.ZodOptional<z.ZodArray<z.ZodObject<{
                    "@type": z.ZodLiteral<"DerivedPlaylistAssignment">;
                    scheduled_playlist_id: z.ZodUUID;
                    playlist: z.ZodObject<{
                        "@type": z.ZodLiteral<"Playlist">;
                        playlist_id: z.ZodUUID;
                        name: z.ZodString;
                        tags: z.ZodArray<z.ZodString>;
                        entries: z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
                            "@type": z.ZodLiteral<"HTMLImageElement">;
                            asset_id: z.ZodUUID;
                            derived_asset_id: z.ZodOptional<z.ZodUUID>;
                            version: z.ZodNumber;
                            name: z.ZodString;
                            href: z.ZodURL;
                            expires: z.ZodOptional<z.ZodISODateTime>;
                            size: z.ZodNumber;
                            hash: z.ZodObject<{
                                "@type": z.ZodLiteral<"HashValue">;
                                method: z.ZodLiteral<"SHA256">;
                                hex: z.ZodString;
                            }, z.core.$strip>;
                            md5: z.ZodString;
                            integrity: z.ZodString;
                            duration: z.ZodNumber;
                            params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                        }, z.core.$strip>, z.ZodObject<{
                            "@type": z.ZodLiteral<"HTMLVideoElement">;
                            asset_id: z.ZodUUID;
                            derived_asset_id: z.ZodOptional<z.ZodUUID>;
                            version: z.ZodNumber;
                            name: z.ZodString;
                            href: z.ZodURL;
                            expires: z.ZodOptional<z.ZodISODateTime>;
                            size: z.ZodNumber;
                            hash: z.ZodObject<{
                                "@type": z.ZodLiteral<"HashValue">;
                                method: z.ZodLiteral<"SHA256">;
                                hex: z.ZodString;
                            }, z.core.$strip>;
                            md5: z.ZodString;
                            integrity: z.ZodString;
                            duration: z.ZodNumber;
                            params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                        }, z.core.$strip>, z.ZodObject<{
                            "@type": z.ZodLiteral<"CustomElement">;
                            asset_id: z.ZodUUID;
                            derived_asset_id: z.ZodOptional<z.ZodUUID>;
                            version: z.ZodNumber;
                            name: z.ZodString;
                            href: z.ZodURL;
                            expires: z.ZodOptional<z.ZodISODateTime>;
                            size: z.ZodNumber;
                            hash: z.ZodObject<{
                                "@type": z.ZodLiteral<"HashValue">;
                                method: z.ZodLiteral<"SHA256">;
                                hex: z.ZodString;
                            }, z.core.$strip>;
                            md5: z.ZodString;
                            integrity: z.ZodString;
                            duration: z.ZodNumber;
                            params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                            sources: z.ZodOptional<z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
                                "@type": z.ZodLiteral<"HTMLImageElement">;
                                hash: z.ZodObject<{
                                    "@type": z.ZodLiteral<"HashValue">;
                                    method: z.ZodLiteral<"SHA256">;
                                    hex: z.ZodString;
                                }, z.core.$strip>;
                                asset_id: z.ZodUUID;
                                derived_asset_id: z.ZodOptional<z.ZodUUID>;
                                version: z.ZodNumber;
                                name: z.ZodString;
                                href: z.ZodURL;
                                expires: z.ZodOptional<z.ZodISODateTime>;
                                size: z.ZodNumber;
                                md5: z.ZodString;
                                integrity: z.ZodString;
                                params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                            }, z.core.$strip>, z.ZodObject<{
                                "@type": z.ZodLiteral<"HTMLVideoElement">;
                                hash: z.ZodObject<{
                                    "@type": z.ZodLiteral<"HashValue">;
                                    method: z.ZodLiteral<"SHA256">;
                                    hex: z.ZodString;
                                }, z.core.$strip>;
                                asset_id: z.ZodUUID;
                                derived_asset_id: z.ZodOptional<z.ZodUUID>;
                                version: z.ZodNumber;
                                name: z.ZodString;
                                href: z.ZodURL;
                                expires: z.ZodOptional<z.ZodISODateTime>;
                                size: z.ZodNumber;
                                md5: z.ZodString;
                                integrity: z.ZodString;
                                params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                            }, z.core.$strip>, z.ZodObject<{
                                "@type": z.ZodLiteral<"HTMLScriptElement">;
                                asset_id: z.ZodUUID;
                                version: z.ZodNumber;
                                name: z.ZodString;
                                href: z.ZodURL;
                                expires: z.ZodOptional<z.ZodISODateTime>;
                                size: z.ZodNumber;
                                hash: z.ZodObject<{
                                    "@type": z.ZodLiteral<"HashValue">;
                                    method: z.ZodLiteral<"SHA256">;
                                    hex: z.ZodString;
                                }, z.core.$strip>;
                                md5: z.ZodString;
                                integrity: z.ZodString;
                            }, z.core.$strip>]>>>;
                        }, z.core.$strip>]>>;
                        is_derived: z.ZodLiteral<true>;
                    }, z.core.$strip>;
                    viewports: z.ZodArray<z.ZodObject<{
                        "@type": z.ZodLiteral<"RecipeOutputDescriptor">;
                        canvas_id: z.ZodUUID;
                        viewport_id: z.ZodString;
                    }, z.core.$strip>>;
                }, z.core.$strip>>>;
            }, z.core.$strip>;
            expires: z.ZodOptional<z.ZodISODateTime>;
        }, z.core.$strict>;
    }, z.core.$strip>, z.ZodObject<{
        status: z.ZodLiteral<204>;
    }, z.core.$strip> | z.ZodObject<{
        status: z.ZodLiteral<200 | 201>;
        body: z.ZodObject<{
            '@type': z.ZodLiteral<"CreateRecipeResponse">;
            recipe_outputs: z.ZodArray<z.ZodObject<{
                "@type": z.ZodLiteral<"RecipeOutputDescriptor">;
                canvas_id: z.ZodUUID;
                viewport_id: z.ZodString;
                recipe_link: z.ZodObject<{
                    "@type": z.ZodLiteral<"RecipeLink">;
                    recipe_id: z.ZodUUID;
                    ref_id: z.ZodOptional<z.ZodString>;
                    href: z.ZodURL;
                    expires: z.ZodOptional<z.ZodISODateTime>;
                    size: z.ZodNumber;
                    hash: z.ZodObject<{
                        "@type": z.ZodLiteral<"HashValue">;
                        method: z.ZodLiteral<"SHA256">;
                        hex: z.ZodString;
                    }, z.core.$strip>;
                    md5: z.ZodString;
                    integrity: z.ZodString;
                }, z.core.$strip>;
                timestamp: z.ZodISODateTime;
            }, z.core.$strip>>;
        }, z.core.$strip>;
    }, z.core.$strip> | z.ZodUnion<readonly [z.ZodObject<{
        status: z.ZodLiteral<204>;
    }, z.core.$strip> | z.ZodObject<{
        status: z.ZodLiteral<200 | 201>;
        body: z.ZodObject<{
            '@type': z.ZodLiteral<"CreateRecipeResponse">;
            recipe_outputs: z.ZodArray<z.ZodObject<{
                "@type": z.ZodLiteral<"RecipeOutputDescriptor">;
                canvas_id: z.ZodUUID;
                viewport_id: z.ZodString;
                recipe_link: z.ZodObject<{
                    "@type": z.ZodLiteral<"RecipeLink">;
                    recipe_id: z.ZodUUID;
                    ref_id: z.ZodOptional<z.ZodString>;
                    href: z.ZodURL;
                    expires: z.ZodOptional<z.ZodISODateTime>;
                    size: z.ZodNumber;
                    hash: z.ZodObject<{
                        "@type": z.ZodLiteral<"HashValue">;
                        method: z.ZodLiteral<"SHA256">;
                        hex: z.ZodString;
                    }, z.core.$strip>;
                    md5: z.ZodString;
                    integrity: z.ZodString;
                }, z.core.$strip>;
                timestamp: z.ZodISODateTime;
            }, z.core.$strip>>;
        }, z.core.$strip>;
    }, z.core.$strip>, z.ZodObject<{
        status: z.ZodLiteral<304>;
    }, z.core.$strip>]>, import("@orpc/contract").MergedErrorMap<Record<never, never>, Record<string, ErrorDefinition & {
        data: typeof ErrorResponseSchema;
    }>>, {
        routeErrors: {
            default: string;
            byName: Record<string, string>;
            request: {
                default: string;
                byName: {
                    RecipeDbBadRequestError: string;
                };
            };
            response: {
                default: string;
                byName: {
                    RecipeDbBadGatewayError: string;
                };
            };
        };
    } & Record<never, never>>;
    suggestPlaylist: import("@orpc/contract").ContractProcedureBuilderWithInputOutput<z.ZodObject<{
        query: z.ZodObject<{
            q: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>;
    }, z.core.$strip>, z.ZodObject<{
        status: z.ZodLiteral<204>;
    }, z.core.$strip> | z.ZodObject<{
        status: z.ZodLiteral<200 | 201>;
        body: z.ZodObject<{
            '@type': z.ZodOptional<z.ZodLiteral<"GetPlaylistSuggestionsResponse">>;
            c: z.ZodString;
            s: z.ZodArray<z.ZodString>;
        }, z.core.$strip>;
    }, z.core.$strip> | z.ZodUnion<readonly [z.ZodObject<{
        status: z.ZodLiteral<204>;
    }, z.core.$strip> | z.ZodObject<{
        status: z.ZodLiteral<200 | 201>;
        body: z.ZodObject<{
            '@type': z.ZodOptional<z.ZodLiteral<"GetPlaylistSuggestionsResponse">>;
            c: z.ZodString;
            s: z.ZodArray<z.ZodString>;
        }, z.core.$strip>;
    }, z.core.$strip>, z.ZodObject<{
        status: z.ZodLiteral<304>;
    }, z.core.$strip>]>, import("@orpc/contract").MergedErrorMap<Record<never, never>, Record<string, ErrorDefinition & {
        data: typeof ErrorResponseSchema;
    }>>, {
        routeErrors: {
            default: string;
            byName: Record<string, string>;
            request: {
                default: string;
                byName: {
                    RecipeDbBadRequestError: string;
                };
            };
            response: {
                default: string;
                byName: {
                    RecipeDbBadGatewayError: string;
                };
            };
        };
    } & Record<never, never>>;
    suggestRecipeInput: import("@orpc/contract").ContractProcedureBuilderWithInputOutput<z.ZodObject<{
        query: z.ZodObject<{
            q: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>;
    }, z.core.$strip>, z.ZodObject<{
        status: z.ZodLiteral<204>;
    }, z.core.$strip> | z.ZodObject<{
        status: z.ZodLiteral<200 | 201>;
        body: z.ZodObject<{
            '@type': z.ZodOptional<z.ZodLiteral<"GetRecipeInputSuggestionsResponse">>;
            c: z.ZodString;
            s: z.ZodArray<z.ZodString>;
        }, z.core.$strip>;
    }, z.core.$strip> | z.ZodUnion<readonly [z.ZodObject<{
        status: z.ZodLiteral<204>;
    }, z.core.$strip> | z.ZodObject<{
        status: z.ZodLiteral<200 | 201>;
        body: z.ZodObject<{
            '@type': z.ZodOptional<z.ZodLiteral<"GetRecipeInputSuggestionsResponse">>;
            c: z.ZodString;
            s: z.ZodArray<z.ZodString>;
        }, z.core.$strip>;
    }, z.core.$strip>, z.ZodObject<{
        status: z.ZodLiteral<304>;
    }, z.core.$strip>]>, import("@orpc/contract").MergedErrorMap<Record<never, never>, Record<string, ErrorDefinition & {
        data: typeof ErrorResponseSchema;
    }>>, {
        routeErrors: {
            default: string;
            byName: Record<string, string>;
            request: {
                default: string;
                byName: {
                    RecipeDbBadRequestError: string;
                };
            };
            response: {
                default: string;
                byName: {
                    RecipeDbBadGatewayError: string;
                };
            };
        };
    } & Record<never, never>>;
    playlistAvailability: import("@orpc/contract").ContractProcedureBuilderWithInputOutput<z.ZodObject<{
        query: z.ZodObject<{
            name: z.ZodString;
        }, z.core.$strip>;
    }, z.core.$strip>, z.ZodObject<{
        status: z.ZodLiteral<204>;
    }, z.core.$strip> | z.ZodObject<{
        status: z.ZodLiteral<200 | 201>;
        body: z.ZodObject<{
            '@type': z.ZodLiteral<"GetPlaylistAvailabilityResponse">;
            is_available: z.ZodBoolean;
        }, z.core.$strip>;
    }, z.core.$strip> | z.ZodUnion<readonly [z.ZodObject<{
        status: z.ZodLiteral<204>;
    }, z.core.$strip> | z.ZodObject<{
        status: z.ZodLiteral<200 | 201>;
        body: z.ZodObject<{
            '@type': z.ZodLiteral<"GetPlaylistAvailabilityResponse">;
            is_available: z.ZodBoolean;
        }, z.core.$strip>;
    }, z.core.$strip>, z.ZodObject<{
        status: z.ZodLiteral<304>;
    }, z.core.$strip>]>, import("@orpc/contract").MergedErrorMap<Record<never, never>, Record<string, ErrorDefinition & {
        data: typeof ErrorResponseSchema;
    }>>, {
        routeErrors: {
            default: string;
            byName: Record<string, string>;
            request: {
                default: string;
                byName: {
                    RecipeDbBadRequestError: string;
                };
            };
            response: {
                default: string;
                byName: {
                    RecipeDbBadGatewayError: string;
                };
            };
        };
    } & Record<never, never>>;
    getPlaylist: import("@orpc/contract").ContractProcedureBuilderWithInputOutput<z.ZodObject<{
        headers: z.ZodOptional<z.ZodObject<{
            'if-match': z.ZodOptional<z.ZodString>;
            'if-none-match': z.ZodOptional<z.ZodString>;
            'if-modified-since': z.ZodOptional<z.ZodString>;
            'if-unmodified-since': z.ZodOptional<z.ZodString>;
        }, z.core.$strip>>;
        params: z.ZodObject<{
            playlist_id: z.ZodString;
        }, z.core.$strip>;
    }, z.core.$strip>, z.ZodObject<{
        status: z.ZodLiteral<204>;
    }, z.core.$strip> | z.ZodObject<{
        status: z.ZodLiteral<200 | 201>;
        body: z.ZodObject<{
            '@type': z.ZodLiteral<"GetPlaylistResponse">;
            playlist_record: z.ZodObject<{
                playlist_id: z.ZodUUID;
                name: z.ZodString;
                tags: z.ZodArray<z.ZodString>;
                is_derived: z.ZodDefault<z.ZodBoolean>;
                entries: z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
                    "@type": z.ZodLiteral<"HTMLImageElement">;
                    asset_id: z.ZodUUID;
                    derived_asset_id: z.ZodOptional<z.ZodUUID>;
                    version: z.ZodNumber;
                    name: z.ZodString;
                    href: z.ZodURL;
                    expires: z.ZodOptional<z.ZodISODateTime>;
                    size: z.ZodNumber;
                    hash: z.ZodObject<{
                        "@type": z.ZodLiteral<"HashValue">;
                        method: z.ZodLiteral<"SHA256">;
                        hex: z.ZodString;
                    }, z.core.$strip>;
                    md5: z.ZodString;
                    integrity: z.ZodString;
                    duration: z.ZodNumber;
                    params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                }, z.core.$strip>, z.ZodObject<{
                    "@type": z.ZodLiteral<"HTMLVideoElement">;
                    asset_id: z.ZodUUID;
                    derived_asset_id: z.ZodOptional<z.ZodUUID>;
                    version: z.ZodNumber;
                    name: z.ZodString;
                    href: z.ZodURL;
                    expires: z.ZodOptional<z.ZodISODateTime>;
                    size: z.ZodNumber;
                    hash: z.ZodObject<{
                        "@type": z.ZodLiteral<"HashValue">;
                        method: z.ZodLiteral<"SHA256">;
                        hex: z.ZodString;
                    }, z.core.$strip>;
                    md5: z.ZodString;
                    integrity: z.ZodString;
                    duration: z.ZodNumber;
                    params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                }, z.core.$strip>, z.ZodObject<{
                    "@type": z.ZodLiteral<"CustomElement">;
                    asset_id: z.ZodUUID;
                    derived_asset_id: z.ZodOptional<z.ZodUUID>;
                    version: z.ZodNumber;
                    name: z.ZodString;
                    href: z.ZodURL;
                    expires: z.ZodOptional<z.ZodISODateTime>;
                    size: z.ZodNumber;
                    hash: z.ZodObject<{
                        "@type": z.ZodLiteral<"HashValue">;
                        method: z.ZodLiteral<"SHA256">;
                        hex: z.ZodString;
                    }, z.core.$strip>;
                    md5: z.ZodString;
                    integrity: z.ZodString;
                    duration: z.ZodNumber;
                    params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                    sources: z.ZodOptional<z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
                        "@type": z.ZodLiteral<"HTMLImageElement">;
                        hash: z.ZodObject<{
                            "@type": z.ZodLiteral<"HashValue">;
                            method: z.ZodLiteral<"SHA256">;
                            hex: z.ZodString;
                        }, z.core.$strip>;
                        asset_id: z.ZodUUID;
                        derived_asset_id: z.ZodOptional<z.ZodUUID>;
                        version: z.ZodNumber;
                        name: z.ZodString;
                        href: z.ZodURL;
                        expires: z.ZodOptional<z.ZodISODateTime>;
                        size: z.ZodNumber;
                        md5: z.ZodString;
                        integrity: z.ZodString;
                        params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                    }, z.core.$strip>, z.ZodObject<{
                        "@type": z.ZodLiteral<"HTMLVideoElement">;
                        hash: z.ZodObject<{
                            "@type": z.ZodLiteral<"HashValue">;
                            method: z.ZodLiteral<"SHA256">;
                            hex: z.ZodString;
                        }, z.core.$strip>;
                        asset_id: z.ZodUUID;
                        derived_asset_id: z.ZodOptional<z.ZodUUID>;
                        version: z.ZodNumber;
                        name: z.ZodString;
                        href: z.ZodURL;
                        expires: z.ZodOptional<z.ZodISODateTime>;
                        size: z.ZodNumber;
                        md5: z.ZodString;
                        integrity: z.ZodString;
                        params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                    }, z.core.$strip>, z.ZodObject<{
                        "@type": z.ZodLiteral<"HTMLScriptElement">;
                        asset_id: z.ZodUUID;
                        version: z.ZodNumber;
                        name: z.ZodString;
                        href: z.ZodURL;
                        expires: z.ZodOptional<z.ZodISODateTime>;
                        size: z.ZodNumber;
                        hash: z.ZodObject<{
                            "@type": z.ZodLiteral<"HashValue">;
                            method: z.ZodLiteral<"SHA256">;
                            hex: z.ZodString;
                        }, z.core.$strip>;
                        md5: z.ZodString;
                        integrity: z.ZodString;
                    }, z.core.$strip>]>>>;
                }, z.core.$strip>]>>;
                "@type": z.ZodLiteral<"PlaylistRecord">;
                tenant_id: z.ZodUUID;
                is_active: z.ZodBoolean;
                create_timestamp: z.ZodISODateTime;
                modify_timestamp: z.ZodISODateTime;
                expiry_timestamp: z.ZodNullable<z.ZodISODateTime>;
            }, z.core.$strip>;
        }, z.core.$strip>;
    }, z.core.$strip> | z.ZodUnion<readonly [z.ZodObject<{
        status: z.ZodLiteral<204>;
    }, z.core.$strip> | z.ZodObject<{
        status: z.ZodLiteral<200 | 201>;
        body: z.ZodObject<{
            '@type': z.ZodLiteral<"GetPlaylistResponse">;
            playlist_record: z.ZodObject<{
                playlist_id: z.ZodUUID;
                name: z.ZodString;
                tags: z.ZodArray<z.ZodString>;
                is_derived: z.ZodDefault<z.ZodBoolean>;
                entries: z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
                    "@type": z.ZodLiteral<"HTMLImageElement">;
                    asset_id: z.ZodUUID;
                    derived_asset_id: z.ZodOptional<z.ZodUUID>;
                    version: z.ZodNumber;
                    name: z.ZodString;
                    href: z.ZodURL;
                    expires: z.ZodOptional<z.ZodISODateTime>;
                    size: z.ZodNumber;
                    hash: z.ZodObject<{
                        "@type": z.ZodLiteral<"HashValue">;
                        method: z.ZodLiteral<"SHA256">;
                        hex: z.ZodString;
                    }, z.core.$strip>;
                    md5: z.ZodString;
                    integrity: z.ZodString;
                    duration: z.ZodNumber;
                    params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                }, z.core.$strip>, z.ZodObject<{
                    "@type": z.ZodLiteral<"HTMLVideoElement">;
                    asset_id: z.ZodUUID;
                    derived_asset_id: z.ZodOptional<z.ZodUUID>;
                    version: z.ZodNumber;
                    name: z.ZodString;
                    href: z.ZodURL;
                    expires: z.ZodOptional<z.ZodISODateTime>;
                    size: z.ZodNumber;
                    hash: z.ZodObject<{
                        "@type": z.ZodLiteral<"HashValue">;
                        method: z.ZodLiteral<"SHA256">;
                        hex: z.ZodString;
                    }, z.core.$strip>;
                    md5: z.ZodString;
                    integrity: z.ZodString;
                    duration: z.ZodNumber;
                    params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                }, z.core.$strip>, z.ZodObject<{
                    "@type": z.ZodLiteral<"CustomElement">;
                    asset_id: z.ZodUUID;
                    derived_asset_id: z.ZodOptional<z.ZodUUID>;
                    version: z.ZodNumber;
                    name: z.ZodString;
                    href: z.ZodURL;
                    expires: z.ZodOptional<z.ZodISODateTime>;
                    size: z.ZodNumber;
                    hash: z.ZodObject<{
                        "@type": z.ZodLiteral<"HashValue">;
                        method: z.ZodLiteral<"SHA256">;
                        hex: z.ZodString;
                    }, z.core.$strip>;
                    md5: z.ZodString;
                    integrity: z.ZodString;
                    duration: z.ZodNumber;
                    params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                    sources: z.ZodOptional<z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
                        "@type": z.ZodLiteral<"HTMLImageElement">;
                        hash: z.ZodObject<{
                            "@type": z.ZodLiteral<"HashValue">;
                            method: z.ZodLiteral<"SHA256">;
                            hex: z.ZodString;
                        }, z.core.$strip>;
                        asset_id: z.ZodUUID;
                        derived_asset_id: z.ZodOptional<z.ZodUUID>;
                        version: z.ZodNumber;
                        name: z.ZodString;
                        href: z.ZodURL;
                        expires: z.ZodOptional<z.ZodISODateTime>;
                        size: z.ZodNumber;
                        md5: z.ZodString;
                        integrity: z.ZodString;
                        params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                    }, z.core.$strip>, z.ZodObject<{
                        "@type": z.ZodLiteral<"HTMLVideoElement">;
                        hash: z.ZodObject<{
                            "@type": z.ZodLiteral<"HashValue">;
                            method: z.ZodLiteral<"SHA256">;
                            hex: z.ZodString;
                        }, z.core.$strip>;
                        asset_id: z.ZodUUID;
                        derived_asset_id: z.ZodOptional<z.ZodUUID>;
                        version: z.ZodNumber;
                        name: z.ZodString;
                        href: z.ZodURL;
                        expires: z.ZodOptional<z.ZodISODateTime>;
                        size: z.ZodNumber;
                        md5: z.ZodString;
                        integrity: z.ZodString;
                        params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                    }, z.core.$strip>, z.ZodObject<{
                        "@type": z.ZodLiteral<"HTMLScriptElement">;
                        asset_id: z.ZodUUID;
                        version: z.ZodNumber;
                        name: z.ZodString;
                        href: z.ZodURL;
                        expires: z.ZodOptional<z.ZodISODateTime>;
                        size: z.ZodNumber;
                        hash: z.ZodObject<{
                            "@type": z.ZodLiteral<"HashValue">;
                            method: z.ZodLiteral<"SHA256">;
                            hex: z.ZodString;
                        }, z.core.$strip>;
                        md5: z.ZodString;
                        integrity: z.ZodString;
                    }, z.core.$strip>]>>>;
                }, z.core.$strip>]>>;
                "@type": z.ZodLiteral<"PlaylistRecord">;
                tenant_id: z.ZodUUID;
                is_active: z.ZodBoolean;
                create_timestamp: z.ZodISODateTime;
                modify_timestamp: z.ZodISODateTime;
                expiry_timestamp: z.ZodNullable<z.ZodISODateTime>;
            }, z.core.$strip>;
        }, z.core.$strip>;
    }, z.core.$strip>, z.ZodObject<{
        status: z.ZodLiteral<304>;
    }, z.core.$strip>]>, import("@orpc/contract").MergedErrorMap<Record<never, never>, Record<string, ErrorDefinition & {
        data: typeof ErrorResponseSchema;
    }>>, {
        routeErrors: {
            default: string;
            byName: Record<string, string>;
            request: {
                default: string;
                byName: {
                    RecipeDbBadRequestError: string;
                };
            };
            response: {
                default: string;
                byName: {
                    RecipeDbBadGatewayError: string;
                };
            };
        };
    } & Record<never, never>>;
    patchPlaylist: import("@orpc/contract").ContractProcedureBuilderWithInputOutput<z.ZodObject<{
        headers: z.ZodOptional<z.ZodObject<{
            'if-match': z.ZodOptional<z.ZodString>;
            'if-none-match': z.ZodOptional<z.ZodString>;
            'if-modified-since': z.ZodOptional<z.ZodString>;
            'if-unmodified-since': z.ZodOptional<z.ZodString>;
        }, z.core.$strip>>;
        params: z.ZodObject<{
            playlist_id: z.ZodString;
        }, z.core.$strip>;
        body: z.ZodObject<{
            '@type': z.ZodLiteral<"PatchPlaylistRequest">;
            patch_operations: z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
                path: z.ZodString;
                op: z.ZodLiteral<"add">;
                value: z.ZodAny;
            }, z.core.$strip>, z.ZodObject<{
                path: z.ZodString;
                op: z.ZodLiteral<"remove">;
            }, z.core.$strip>, z.ZodObject<{
                path: z.ZodString;
                op: z.ZodLiteral<"replace">;
                value: z.ZodAny;
            }, z.core.$strip>, z.ZodObject<{
                path: z.ZodString;
                op: z.ZodLiteral<"move">;
                from: z.ZodString;
            }, z.core.$strip>, z.ZodObject<{
                path: z.ZodString;
                op: z.ZodLiteral<"copy">;
                from: z.ZodString;
            }, z.core.$strip>, z.ZodObject<{
                path: z.ZodString;
                op: z.ZodLiteral<"test">;
                value: z.ZodAny;
                not: z.ZodOptional<z.ZodBoolean>;
            }, z.core.$strip>], "op">>;
        }, z.core.$strip>;
    }, z.core.$strip>, z.ZodObject<{
        status: z.ZodLiteral<204>;
    }, z.core.$strip> | z.ZodObject<{
        status: z.ZodLiteral<200 | 201>;
        body: z.ZodObject<{
            '@type': z.ZodLiteral<"PatchPlaylistResponse">;
            playlist_record: z.ZodObject<{
                playlist_id: z.ZodUUID;
                name: z.ZodString;
                tags: z.ZodArray<z.ZodString>;
                is_derived: z.ZodDefault<z.ZodBoolean>;
                entries: z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
                    "@type": z.ZodLiteral<"HTMLImageElement">;
                    asset_id: z.ZodUUID;
                    derived_asset_id: z.ZodOptional<z.ZodUUID>;
                    version: z.ZodNumber;
                    name: z.ZodString;
                    href: z.ZodURL;
                    expires: z.ZodOptional<z.ZodISODateTime>;
                    size: z.ZodNumber;
                    hash: z.ZodObject<{
                        "@type": z.ZodLiteral<"HashValue">;
                        method: z.ZodLiteral<"SHA256">;
                        hex: z.ZodString;
                    }, z.core.$strip>;
                    md5: z.ZodString;
                    integrity: z.ZodString;
                    duration: z.ZodNumber;
                    params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                }, z.core.$strip>, z.ZodObject<{
                    "@type": z.ZodLiteral<"HTMLVideoElement">;
                    asset_id: z.ZodUUID;
                    derived_asset_id: z.ZodOptional<z.ZodUUID>;
                    version: z.ZodNumber;
                    name: z.ZodString;
                    href: z.ZodURL;
                    expires: z.ZodOptional<z.ZodISODateTime>;
                    size: z.ZodNumber;
                    hash: z.ZodObject<{
                        "@type": z.ZodLiteral<"HashValue">;
                        method: z.ZodLiteral<"SHA256">;
                        hex: z.ZodString;
                    }, z.core.$strip>;
                    md5: z.ZodString;
                    integrity: z.ZodString;
                    duration: z.ZodNumber;
                    params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                }, z.core.$strip>, z.ZodObject<{
                    "@type": z.ZodLiteral<"CustomElement">;
                    asset_id: z.ZodUUID;
                    derived_asset_id: z.ZodOptional<z.ZodUUID>;
                    version: z.ZodNumber;
                    name: z.ZodString;
                    href: z.ZodURL;
                    expires: z.ZodOptional<z.ZodISODateTime>;
                    size: z.ZodNumber;
                    hash: z.ZodObject<{
                        "@type": z.ZodLiteral<"HashValue">;
                        method: z.ZodLiteral<"SHA256">;
                        hex: z.ZodString;
                    }, z.core.$strip>;
                    md5: z.ZodString;
                    integrity: z.ZodString;
                    duration: z.ZodNumber;
                    params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                    sources: z.ZodOptional<z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
                        "@type": z.ZodLiteral<"HTMLImageElement">;
                        hash: z.ZodObject<{
                            "@type": z.ZodLiteral<"HashValue">;
                            method: z.ZodLiteral<"SHA256">;
                            hex: z.ZodString;
                        }, z.core.$strip>;
                        asset_id: z.ZodUUID;
                        derived_asset_id: z.ZodOptional<z.ZodUUID>;
                        version: z.ZodNumber;
                        name: z.ZodString;
                        href: z.ZodURL;
                        expires: z.ZodOptional<z.ZodISODateTime>;
                        size: z.ZodNumber;
                        md5: z.ZodString;
                        integrity: z.ZodString;
                        params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                    }, z.core.$strip>, z.ZodObject<{
                        "@type": z.ZodLiteral<"HTMLVideoElement">;
                        hash: z.ZodObject<{
                            "@type": z.ZodLiteral<"HashValue">;
                            method: z.ZodLiteral<"SHA256">;
                            hex: z.ZodString;
                        }, z.core.$strip>;
                        asset_id: z.ZodUUID;
                        derived_asset_id: z.ZodOptional<z.ZodUUID>;
                        version: z.ZodNumber;
                        name: z.ZodString;
                        href: z.ZodURL;
                        expires: z.ZodOptional<z.ZodISODateTime>;
                        size: z.ZodNumber;
                        md5: z.ZodString;
                        integrity: z.ZodString;
                        params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                    }, z.core.$strip>, z.ZodObject<{
                        "@type": z.ZodLiteral<"HTMLScriptElement">;
                        asset_id: z.ZodUUID;
                        version: z.ZodNumber;
                        name: z.ZodString;
                        href: z.ZodURL;
                        expires: z.ZodOptional<z.ZodISODateTime>;
                        size: z.ZodNumber;
                        hash: z.ZodObject<{
                            "@type": z.ZodLiteral<"HashValue">;
                            method: z.ZodLiteral<"SHA256">;
                            hex: z.ZodString;
                        }, z.core.$strip>;
                        md5: z.ZodString;
                        integrity: z.ZodString;
                    }, z.core.$strip>]>>>;
                }, z.core.$strip>]>>;
                "@type": z.ZodLiteral<"PlaylistRecord">;
                tenant_id: z.ZodUUID;
                is_active: z.ZodBoolean;
                create_timestamp: z.ZodISODateTime;
                modify_timestamp: z.ZodISODateTime;
                expiry_timestamp: z.ZodNullable<z.ZodISODateTime>;
            }, z.core.$strip>;
        }, z.core.$strip>;
    }, z.core.$strip> | z.ZodUnion<readonly [z.ZodObject<{
        status: z.ZodLiteral<204>;
    }, z.core.$strip> | z.ZodObject<{
        status: z.ZodLiteral<200 | 201>;
        body: z.ZodObject<{
            '@type': z.ZodLiteral<"PatchPlaylistResponse">;
            playlist_record: z.ZodObject<{
                playlist_id: z.ZodUUID;
                name: z.ZodString;
                tags: z.ZodArray<z.ZodString>;
                is_derived: z.ZodDefault<z.ZodBoolean>;
                entries: z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
                    "@type": z.ZodLiteral<"HTMLImageElement">;
                    asset_id: z.ZodUUID;
                    derived_asset_id: z.ZodOptional<z.ZodUUID>;
                    version: z.ZodNumber;
                    name: z.ZodString;
                    href: z.ZodURL;
                    expires: z.ZodOptional<z.ZodISODateTime>;
                    size: z.ZodNumber;
                    hash: z.ZodObject<{
                        "@type": z.ZodLiteral<"HashValue">;
                        method: z.ZodLiteral<"SHA256">;
                        hex: z.ZodString;
                    }, z.core.$strip>;
                    md5: z.ZodString;
                    integrity: z.ZodString;
                    duration: z.ZodNumber;
                    params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                }, z.core.$strip>, z.ZodObject<{
                    "@type": z.ZodLiteral<"HTMLVideoElement">;
                    asset_id: z.ZodUUID;
                    derived_asset_id: z.ZodOptional<z.ZodUUID>;
                    version: z.ZodNumber;
                    name: z.ZodString;
                    href: z.ZodURL;
                    expires: z.ZodOptional<z.ZodISODateTime>;
                    size: z.ZodNumber;
                    hash: z.ZodObject<{
                        "@type": z.ZodLiteral<"HashValue">;
                        method: z.ZodLiteral<"SHA256">;
                        hex: z.ZodString;
                    }, z.core.$strip>;
                    md5: z.ZodString;
                    integrity: z.ZodString;
                    duration: z.ZodNumber;
                    params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                }, z.core.$strip>, z.ZodObject<{
                    "@type": z.ZodLiteral<"CustomElement">;
                    asset_id: z.ZodUUID;
                    derived_asset_id: z.ZodOptional<z.ZodUUID>;
                    version: z.ZodNumber;
                    name: z.ZodString;
                    href: z.ZodURL;
                    expires: z.ZodOptional<z.ZodISODateTime>;
                    size: z.ZodNumber;
                    hash: z.ZodObject<{
                        "@type": z.ZodLiteral<"HashValue">;
                        method: z.ZodLiteral<"SHA256">;
                        hex: z.ZodString;
                    }, z.core.$strip>;
                    md5: z.ZodString;
                    integrity: z.ZodString;
                    duration: z.ZodNumber;
                    params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                    sources: z.ZodOptional<z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
                        "@type": z.ZodLiteral<"HTMLImageElement">;
                        hash: z.ZodObject<{
                            "@type": z.ZodLiteral<"HashValue">;
                            method: z.ZodLiteral<"SHA256">;
                            hex: z.ZodString;
                        }, z.core.$strip>;
                        asset_id: z.ZodUUID;
                        derived_asset_id: z.ZodOptional<z.ZodUUID>;
                        version: z.ZodNumber;
                        name: z.ZodString;
                        href: z.ZodURL;
                        expires: z.ZodOptional<z.ZodISODateTime>;
                        size: z.ZodNumber;
                        md5: z.ZodString;
                        integrity: z.ZodString;
                        params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                    }, z.core.$strip>, z.ZodObject<{
                        "@type": z.ZodLiteral<"HTMLVideoElement">;
                        hash: z.ZodObject<{
                            "@type": z.ZodLiteral<"HashValue">;
                            method: z.ZodLiteral<"SHA256">;
                            hex: z.ZodString;
                        }, z.core.$strip>;
                        asset_id: z.ZodUUID;
                        derived_asset_id: z.ZodOptional<z.ZodUUID>;
                        version: z.ZodNumber;
                        name: z.ZodString;
                        href: z.ZodURL;
                        expires: z.ZodOptional<z.ZodISODateTime>;
                        size: z.ZodNumber;
                        md5: z.ZodString;
                        integrity: z.ZodString;
                        params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                    }, z.core.$strip>, z.ZodObject<{
                        "@type": z.ZodLiteral<"HTMLScriptElement">;
                        asset_id: z.ZodUUID;
                        version: z.ZodNumber;
                        name: z.ZodString;
                        href: z.ZodURL;
                        expires: z.ZodOptional<z.ZodISODateTime>;
                        size: z.ZodNumber;
                        hash: z.ZodObject<{
                            "@type": z.ZodLiteral<"HashValue">;
                            method: z.ZodLiteral<"SHA256">;
                            hex: z.ZodString;
                        }, z.core.$strip>;
                        md5: z.ZodString;
                        integrity: z.ZodString;
                    }, z.core.$strip>]>>>;
                }, z.core.$strip>]>>;
                "@type": z.ZodLiteral<"PlaylistRecord">;
                tenant_id: z.ZodUUID;
                is_active: z.ZodBoolean;
                create_timestamp: z.ZodISODateTime;
                modify_timestamp: z.ZodISODateTime;
                expiry_timestamp: z.ZodNullable<z.ZodISODateTime>;
            }, z.core.$strip>;
        }, z.core.$strip>;
    }, z.core.$strip>, z.ZodObject<{
        status: z.ZodLiteral<304>;
    }, z.core.$strip>]>, import("@orpc/contract").MergedErrorMap<Record<never, never>, Record<string, ErrorDefinition & {
        data: typeof ErrorResponseSchema;
    }>>, {
        routeErrors: {
            default: string;
            byName: Record<string, string>;
            request: {
                default: string;
                byName: {
                    RecipeDbBadRequestError: string;
                };
            };
            response: {
                default: string;
                byName: {
                    RecipeDbBadGatewayError: string;
                };
            };
        };
    } & Record<never, never>>;
    deletePlaylist: import("@orpc/contract").ContractProcedureBuilderWithInputOutput<z.ZodObject<{
        headers: z.ZodOptional<z.ZodObject<{
            'if-match': z.ZodOptional<z.ZodString>;
            'if-none-match': z.ZodOptional<z.ZodString>;
            'if-modified-since': z.ZodOptional<z.ZodString>;
            'if-unmodified-since': z.ZodOptional<z.ZodString>;
        }, z.core.$strip>>;
        params: z.ZodObject<{
            playlist_id: z.ZodString;
        }, z.core.$strip>;
    }, z.core.$strip>, z.ZodObject<{
        status: z.ZodLiteral<204>;
    }, z.core.$strip> | z.ZodObject<{
        status: z.ZodLiteral<200 | 201>;
        body: z.ZodVoid;
    }, z.core.$strip> | z.ZodUnion<readonly [z.ZodObject<{
        status: z.ZodLiteral<204>;
    }, z.core.$strip> | z.ZodObject<{
        status: z.ZodLiteral<200 | 201>;
        body: z.ZodVoid;
    }, z.core.$strip>, z.ZodObject<{
        status: z.ZodLiteral<304>;
    }, z.core.$strip>]>, import("@orpc/contract").MergedErrorMap<Record<never, never>, Record<string, ErrorDefinition & {
        data: typeof ErrorResponseSchema;
    }>>, {
        routeErrors: {
            default: string;
            byName: Record<string, string>;
            request: {
                default: string;
                byName: {
                    RecipeDbBadRequestError: string;
                };
            };
            response: {
                default: string;
                byName: {
                    RecipeDbBadGatewayError: string;
                };
            };
        };
    } & Record<never, never>>;
    listPlaylists: import("@orpc/contract").ContractProcedureBuilderWithInputOutput<z.ZodObject<{
        headers: z.ZodOptional<z.ZodObject<{
            'if-match': z.ZodOptional<z.ZodString>;
            'if-none-match': z.ZodOptional<z.ZodString>;
            'if-modified-since': z.ZodOptional<z.ZodString>;
            'if-unmodified-since': z.ZodOptional<z.ZodString>;
        }, z.core.$strip>>;
        query: z.ZodObject<{
            max_results: z.ZodOptional<z.ZodString>;
            next_token: z.ZodOptional<z.ZodString>;
            sort_by: z.ZodOptional<z.ZodString>;
            sort_dir: z.ZodOptional<z.ZodString>;
            id: z.ZodOptional<z.ZodString>;
            playlist_id: z.ZodOptional<z.ZodArray<z.ZodString>>;
            q: z.ZodOptional<z.ZodString>;
            tags: z.ZodOptional<z.ZodArray<z.ZodString>>;
        }, z.core.$strip>;
    }, z.core.$strip>, z.ZodObject<{
        status: z.ZodLiteral<204>;
    }, z.core.$strip> | z.ZodObject<{
        status: z.ZodLiteral<200 | 201>;
        body: z.ZodObject<{
            '@type': z.ZodLiteral<"ListPlaylistsResponse">;
            playlist_records: z.ZodArray<z.ZodObject<{
                playlist_id: z.ZodUUID;
                name: z.ZodString;
                tags: z.ZodArray<z.ZodString>;
                is_derived: z.ZodDefault<z.ZodBoolean>;
                entries: z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
                    "@type": z.ZodLiteral<"HTMLImageElement">;
                    asset_id: z.ZodUUID;
                    derived_asset_id: z.ZodOptional<z.ZodUUID>;
                    version: z.ZodNumber;
                    name: z.ZodString;
                    href: z.ZodURL;
                    expires: z.ZodOptional<z.ZodISODateTime>;
                    size: z.ZodNumber;
                    hash: z.ZodObject<{
                        "@type": z.ZodLiteral<"HashValue">;
                        method: z.ZodLiteral<"SHA256">;
                        hex: z.ZodString;
                    }, z.core.$strip>;
                    md5: z.ZodString;
                    integrity: z.ZodString;
                    duration: z.ZodNumber;
                    params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                }, z.core.$strip>, z.ZodObject<{
                    "@type": z.ZodLiteral<"HTMLVideoElement">;
                    asset_id: z.ZodUUID;
                    derived_asset_id: z.ZodOptional<z.ZodUUID>;
                    version: z.ZodNumber;
                    name: z.ZodString;
                    href: z.ZodURL;
                    expires: z.ZodOptional<z.ZodISODateTime>;
                    size: z.ZodNumber;
                    hash: z.ZodObject<{
                        "@type": z.ZodLiteral<"HashValue">;
                        method: z.ZodLiteral<"SHA256">;
                        hex: z.ZodString;
                    }, z.core.$strip>;
                    md5: z.ZodString;
                    integrity: z.ZodString;
                    duration: z.ZodNumber;
                    params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                }, z.core.$strip>, z.ZodObject<{
                    "@type": z.ZodLiteral<"CustomElement">;
                    asset_id: z.ZodUUID;
                    derived_asset_id: z.ZodOptional<z.ZodUUID>;
                    version: z.ZodNumber;
                    name: z.ZodString;
                    href: z.ZodURL;
                    expires: z.ZodOptional<z.ZodISODateTime>;
                    size: z.ZodNumber;
                    hash: z.ZodObject<{
                        "@type": z.ZodLiteral<"HashValue">;
                        method: z.ZodLiteral<"SHA256">;
                        hex: z.ZodString;
                    }, z.core.$strip>;
                    md5: z.ZodString;
                    integrity: z.ZodString;
                    duration: z.ZodNumber;
                    params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                    sources: z.ZodOptional<z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
                        "@type": z.ZodLiteral<"HTMLImageElement">;
                        hash: z.ZodObject<{
                            "@type": z.ZodLiteral<"HashValue">;
                            method: z.ZodLiteral<"SHA256">;
                            hex: z.ZodString;
                        }, z.core.$strip>;
                        asset_id: z.ZodUUID;
                        derived_asset_id: z.ZodOptional<z.ZodUUID>;
                        version: z.ZodNumber;
                        name: z.ZodString;
                        href: z.ZodURL;
                        expires: z.ZodOptional<z.ZodISODateTime>;
                        size: z.ZodNumber;
                        md5: z.ZodString;
                        integrity: z.ZodString;
                        params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                    }, z.core.$strip>, z.ZodObject<{
                        "@type": z.ZodLiteral<"HTMLVideoElement">;
                        hash: z.ZodObject<{
                            "@type": z.ZodLiteral<"HashValue">;
                            method: z.ZodLiteral<"SHA256">;
                            hex: z.ZodString;
                        }, z.core.$strip>;
                        asset_id: z.ZodUUID;
                        derived_asset_id: z.ZodOptional<z.ZodUUID>;
                        version: z.ZodNumber;
                        name: z.ZodString;
                        href: z.ZodURL;
                        expires: z.ZodOptional<z.ZodISODateTime>;
                        size: z.ZodNumber;
                        md5: z.ZodString;
                        integrity: z.ZodString;
                        params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                    }, z.core.$strip>, z.ZodObject<{
                        "@type": z.ZodLiteral<"HTMLScriptElement">;
                        asset_id: z.ZodUUID;
                        version: z.ZodNumber;
                        name: z.ZodString;
                        href: z.ZodURL;
                        expires: z.ZodOptional<z.ZodISODateTime>;
                        size: z.ZodNumber;
                        hash: z.ZodObject<{
                            "@type": z.ZodLiteral<"HashValue">;
                            method: z.ZodLiteral<"SHA256">;
                            hex: z.ZodString;
                        }, z.core.$strip>;
                        md5: z.ZodString;
                        integrity: z.ZodString;
                    }, z.core.$strip>]>>>;
                }, z.core.$strip>]>>;
                "@type": z.ZodLiteral<"PlaylistRecord">;
                tenant_id: z.ZodUUID;
                is_active: z.ZodBoolean;
                create_timestamp: z.ZodISODateTime;
                modify_timestamp: z.ZodISODateTime;
                expiry_timestamp: z.ZodNullable<z.ZodISODateTime>;
            }, z.core.$strip>>;
            next_token: z.ZodNullable<z.ZodString>;
        }, z.core.$strip>;
    }, z.core.$strip> | z.ZodUnion<readonly [z.ZodObject<{
        status: z.ZodLiteral<204>;
    }, z.core.$strip> | z.ZodObject<{
        status: z.ZodLiteral<200 | 201>;
        body: z.ZodObject<{
            '@type': z.ZodLiteral<"ListPlaylistsResponse">;
            playlist_records: z.ZodArray<z.ZodObject<{
                playlist_id: z.ZodUUID;
                name: z.ZodString;
                tags: z.ZodArray<z.ZodString>;
                is_derived: z.ZodDefault<z.ZodBoolean>;
                entries: z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
                    "@type": z.ZodLiteral<"HTMLImageElement">;
                    asset_id: z.ZodUUID;
                    derived_asset_id: z.ZodOptional<z.ZodUUID>;
                    version: z.ZodNumber;
                    name: z.ZodString;
                    href: z.ZodURL;
                    expires: z.ZodOptional<z.ZodISODateTime>;
                    size: z.ZodNumber;
                    hash: z.ZodObject<{
                        "@type": z.ZodLiteral<"HashValue">;
                        method: z.ZodLiteral<"SHA256">;
                        hex: z.ZodString;
                    }, z.core.$strip>;
                    md5: z.ZodString;
                    integrity: z.ZodString;
                    duration: z.ZodNumber;
                    params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                }, z.core.$strip>, z.ZodObject<{
                    "@type": z.ZodLiteral<"HTMLVideoElement">;
                    asset_id: z.ZodUUID;
                    derived_asset_id: z.ZodOptional<z.ZodUUID>;
                    version: z.ZodNumber;
                    name: z.ZodString;
                    href: z.ZodURL;
                    expires: z.ZodOptional<z.ZodISODateTime>;
                    size: z.ZodNumber;
                    hash: z.ZodObject<{
                        "@type": z.ZodLiteral<"HashValue">;
                        method: z.ZodLiteral<"SHA256">;
                        hex: z.ZodString;
                    }, z.core.$strip>;
                    md5: z.ZodString;
                    integrity: z.ZodString;
                    duration: z.ZodNumber;
                    params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                }, z.core.$strip>, z.ZodObject<{
                    "@type": z.ZodLiteral<"CustomElement">;
                    asset_id: z.ZodUUID;
                    derived_asset_id: z.ZodOptional<z.ZodUUID>;
                    version: z.ZodNumber;
                    name: z.ZodString;
                    href: z.ZodURL;
                    expires: z.ZodOptional<z.ZodISODateTime>;
                    size: z.ZodNumber;
                    hash: z.ZodObject<{
                        "@type": z.ZodLiteral<"HashValue">;
                        method: z.ZodLiteral<"SHA256">;
                        hex: z.ZodString;
                    }, z.core.$strip>;
                    md5: z.ZodString;
                    integrity: z.ZodString;
                    duration: z.ZodNumber;
                    params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                    sources: z.ZodOptional<z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
                        "@type": z.ZodLiteral<"HTMLImageElement">;
                        hash: z.ZodObject<{
                            "@type": z.ZodLiteral<"HashValue">;
                            method: z.ZodLiteral<"SHA256">;
                            hex: z.ZodString;
                        }, z.core.$strip>;
                        asset_id: z.ZodUUID;
                        derived_asset_id: z.ZodOptional<z.ZodUUID>;
                        version: z.ZodNumber;
                        name: z.ZodString;
                        href: z.ZodURL;
                        expires: z.ZodOptional<z.ZodISODateTime>;
                        size: z.ZodNumber;
                        md5: z.ZodString;
                        integrity: z.ZodString;
                        params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                    }, z.core.$strip>, z.ZodObject<{
                        "@type": z.ZodLiteral<"HTMLVideoElement">;
                        hash: z.ZodObject<{
                            "@type": z.ZodLiteral<"HashValue">;
                            method: z.ZodLiteral<"SHA256">;
                            hex: z.ZodString;
                        }, z.core.$strip>;
                        asset_id: z.ZodUUID;
                        derived_asset_id: z.ZodOptional<z.ZodUUID>;
                        version: z.ZodNumber;
                        name: z.ZodString;
                        href: z.ZodURL;
                        expires: z.ZodOptional<z.ZodISODateTime>;
                        size: z.ZodNumber;
                        md5: z.ZodString;
                        integrity: z.ZodString;
                        params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                    }, z.core.$strip>, z.ZodObject<{
                        "@type": z.ZodLiteral<"HTMLScriptElement">;
                        asset_id: z.ZodUUID;
                        version: z.ZodNumber;
                        name: z.ZodString;
                        href: z.ZodURL;
                        expires: z.ZodOptional<z.ZodISODateTime>;
                        size: z.ZodNumber;
                        hash: z.ZodObject<{
                            "@type": z.ZodLiteral<"HashValue">;
                            method: z.ZodLiteral<"SHA256">;
                            hex: z.ZodString;
                        }, z.core.$strip>;
                        md5: z.ZodString;
                        integrity: z.ZodString;
                    }, z.core.$strip>]>>>;
                }, z.core.$strip>]>>;
                "@type": z.ZodLiteral<"PlaylistRecord">;
                tenant_id: z.ZodUUID;
                is_active: z.ZodBoolean;
                create_timestamp: z.ZodISODateTime;
                modify_timestamp: z.ZodISODateTime;
                expiry_timestamp: z.ZodNullable<z.ZodISODateTime>;
            }, z.core.$strip>>;
            next_token: z.ZodNullable<z.ZodString>;
        }, z.core.$strip>;
    }, z.core.$strip>, z.ZodObject<{
        status: z.ZodLiteral<304>;
    }, z.core.$strip>]>, import("@orpc/contract").MergedErrorMap<Record<never, never>, Record<string, ErrorDefinition & {
        data: typeof ErrorResponseSchema;
    }>>, {
        routeErrors: {
            default: string;
            byName: Record<string, string>;
            request: {
                default: string;
                byName: {
                    RecipeDbBadRequestError: string;
                };
            };
            response: {
                default: string;
                byName: {
                    RecipeDbBadGatewayError: string;
                };
            };
        };
    } & Record<never, never>>;
    createPlaylist: import("@orpc/contract").ContractProcedureBuilderWithInputOutput<z.ZodObject<{
        body: z.ZodObject<{
            '@type': z.ZodLiteral<"CreatePlaylistRequest">;
            client_request_token: z.ZodOptional<z.ZodString>;
            tenant_id: z.ZodUUID;
            playlist_input: z.ZodObject<{
                name: z.ZodString;
                tags: z.ZodArray<z.ZodString>;
                entries: z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
                    "@type": z.ZodLiteral<"HTMLImageElement">;
                    asset_id: z.ZodUUID;
                    derived_asset_id: z.ZodOptional<z.ZodUUID>;
                    version: z.ZodNumber;
                    name: z.ZodString;
                    href: z.ZodURL;
                    expires: z.ZodOptional<z.ZodISODateTime>;
                    size: z.ZodNumber;
                    hash: z.ZodObject<{
                        "@type": z.ZodLiteral<"HashValue">;
                        method: z.ZodLiteral<"SHA256">;
                        hex: z.ZodString;
                    }, z.core.$strip>;
                    md5: z.ZodString;
                    integrity: z.ZodString;
                    duration: z.ZodNumber;
                    params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                }, z.core.$strip>, z.ZodObject<{
                    "@type": z.ZodLiteral<"HTMLVideoElement">;
                    asset_id: z.ZodUUID;
                    derived_asset_id: z.ZodOptional<z.ZodUUID>;
                    version: z.ZodNumber;
                    name: z.ZodString;
                    href: z.ZodURL;
                    expires: z.ZodOptional<z.ZodISODateTime>;
                    size: z.ZodNumber;
                    hash: z.ZodObject<{
                        "@type": z.ZodLiteral<"HashValue">;
                        method: z.ZodLiteral<"SHA256">;
                        hex: z.ZodString;
                    }, z.core.$strip>;
                    md5: z.ZodString;
                    integrity: z.ZodString;
                    duration: z.ZodNumber;
                    params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                }, z.core.$strip>, z.ZodObject<{
                    "@type": z.ZodLiteral<"CustomElement">;
                    asset_id: z.ZodUUID;
                    derived_asset_id: z.ZodOptional<z.ZodUUID>;
                    version: z.ZodNumber;
                    name: z.ZodString;
                    href: z.ZodURL;
                    expires: z.ZodOptional<z.ZodISODateTime>;
                    size: z.ZodNumber;
                    hash: z.ZodObject<{
                        "@type": z.ZodLiteral<"HashValue">;
                        method: z.ZodLiteral<"SHA256">;
                        hex: z.ZodString;
                    }, z.core.$strip>;
                    md5: z.ZodString;
                    integrity: z.ZodString;
                    duration: z.ZodNumber;
                    params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                    sources: z.ZodOptional<z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
                        "@type": z.ZodLiteral<"HTMLImageElement">;
                        hash: z.ZodObject<{
                            "@type": z.ZodLiteral<"HashValue">;
                            method: z.ZodLiteral<"SHA256">;
                            hex: z.ZodString;
                        }, z.core.$strip>;
                        asset_id: z.ZodUUID;
                        derived_asset_id: z.ZodOptional<z.ZodUUID>;
                        version: z.ZodNumber;
                        name: z.ZodString;
                        href: z.ZodURL;
                        expires: z.ZodOptional<z.ZodISODateTime>;
                        size: z.ZodNumber;
                        md5: z.ZodString;
                        integrity: z.ZodString;
                        params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                    }, z.core.$strip>, z.ZodObject<{
                        "@type": z.ZodLiteral<"HTMLVideoElement">;
                        hash: z.ZodObject<{
                            "@type": z.ZodLiteral<"HashValue">;
                            method: z.ZodLiteral<"SHA256">;
                            hex: z.ZodString;
                        }, z.core.$strip>;
                        asset_id: z.ZodUUID;
                        derived_asset_id: z.ZodOptional<z.ZodUUID>;
                        version: z.ZodNumber;
                        name: z.ZodString;
                        href: z.ZodURL;
                        expires: z.ZodOptional<z.ZodISODateTime>;
                        size: z.ZodNumber;
                        md5: z.ZodString;
                        integrity: z.ZodString;
                        params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                    }, z.core.$strip>, z.ZodObject<{
                        "@type": z.ZodLiteral<"HTMLScriptElement">;
                        asset_id: z.ZodUUID;
                        version: z.ZodNumber;
                        name: z.ZodString;
                        href: z.ZodURL;
                        expires: z.ZodOptional<z.ZodISODateTime>;
                        size: z.ZodNumber;
                        hash: z.ZodObject<{
                            "@type": z.ZodLiteral<"HashValue">;
                            method: z.ZodLiteral<"SHA256">;
                            hex: z.ZodString;
                        }, z.core.$strip>;
                        md5: z.ZodString;
                        integrity: z.ZodString;
                    }, z.core.$strip>]>>>;
                }, z.core.$strip>]>>;
                "@type": z.ZodLiteral<"PlaylistInput">;
            }, z.core.$strip>;
        }, z.core.$strip>;
    }, z.core.$strip>, z.ZodObject<{
        status: z.ZodLiteral<204>;
    }, z.core.$strip> | z.ZodObject<{
        status: z.ZodLiteral<200 | 201>;
        body: z.ZodObject<{
            '@type': z.ZodLiteral<"CreatePlaylistResponse">;
            playlist_id: z.ZodUUID;
            create_timestamp: z.ZodISODateTime;
        }, z.core.$strip>;
    }, z.core.$strip> | z.ZodUnion<readonly [z.ZodObject<{
        status: z.ZodLiteral<204>;
    }, z.core.$strip> | z.ZodObject<{
        status: z.ZodLiteral<200 | 201>;
        body: z.ZodObject<{
            '@type': z.ZodLiteral<"CreatePlaylistResponse">;
            playlist_id: z.ZodUUID;
            create_timestamp: z.ZodISODateTime;
        }, z.core.$strip>;
    }, z.core.$strip>, z.ZodObject<{
        status: z.ZodLiteral<304>;
    }, z.core.$strip>]>, import("@orpc/contract").MergedErrorMap<Record<never, never>, Record<string, ErrorDefinition & {
        data: typeof ErrorResponseSchema;
    }>>, {
        routeErrors: {
            default: string;
            byName: Record<string, string>;
            request: {
                default: string;
                byName: {
                    RecipeDbBadRequestError: string;
                };
            };
            response: {
                default: string;
                byName: {
                    RecipeDbBadGatewayError: string;
                };
            };
        };
    } & Record<never, never>>;
    queryPlaylistByTemplate: import("@orpc/contract").ContractProcedureBuilderWithInputOutput<z.ZodObject<{
        headers: z.ZodOptional<z.ZodObject<{
            'if-match': z.ZodOptional<z.ZodString>;
            'if-none-match': z.ZodOptional<z.ZodString>;
            'if-modified-since': z.ZodOptional<z.ZodString>;
            'if-unmodified-since': z.ZodOptional<z.ZodString>;
        }, z.core.$strip>>;
        body: z.ZodObject<{
            '@type': z.ZodLiteral<"QueryPlaylistByTemplateRequest">;
            tenant_id: z.ZodUUID;
            playlist_template: z.ZodObject<{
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
        }, z.core.$strip>;
    }, z.core.$strip>, z.ZodObject<{
        status: z.ZodLiteral<204>;
    }, z.core.$strip> | z.ZodObject<{
        status: z.ZodLiteral<200 | 201>;
        body: z.ZodObject<{
            '@type': z.ZodLiteral<"QueryPlaylistByTemplateResponse">;
            playlist: z.ZodObject<{
                "@type": z.ZodLiteral<"Playlist">;
                playlist_id: z.ZodUUID;
                name: z.ZodString;
                tags: z.ZodArray<z.ZodString>;
                is_derived: z.ZodDefault<z.ZodBoolean>;
                entries: z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
                    "@type": z.ZodLiteral<"HTMLImageElement">;
                    asset_id: z.ZodUUID;
                    derived_asset_id: z.ZodOptional<z.ZodUUID>;
                    version: z.ZodNumber;
                    name: z.ZodString;
                    href: z.ZodURL;
                    expires: z.ZodOptional<z.ZodISODateTime>;
                    size: z.ZodNumber;
                    hash: z.ZodObject<{
                        "@type": z.ZodLiteral<"HashValue">;
                        method: z.ZodLiteral<"SHA256">;
                        hex: z.ZodString;
                    }, z.core.$strip>;
                    md5: z.ZodString;
                    integrity: z.ZodString;
                    duration: z.ZodNumber;
                    params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                }, z.core.$strip>, z.ZodObject<{
                    "@type": z.ZodLiteral<"HTMLVideoElement">;
                    asset_id: z.ZodUUID;
                    derived_asset_id: z.ZodOptional<z.ZodUUID>;
                    version: z.ZodNumber;
                    name: z.ZodString;
                    href: z.ZodURL;
                    expires: z.ZodOptional<z.ZodISODateTime>;
                    size: z.ZodNumber;
                    hash: z.ZodObject<{
                        "@type": z.ZodLiteral<"HashValue">;
                        method: z.ZodLiteral<"SHA256">;
                        hex: z.ZodString;
                    }, z.core.$strip>;
                    md5: z.ZodString;
                    integrity: z.ZodString;
                    duration: z.ZodNumber;
                    params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                }, z.core.$strip>, z.ZodObject<{
                    "@type": z.ZodLiteral<"CustomElement">;
                    asset_id: z.ZodUUID;
                    derived_asset_id: z.ZodOptional<z.ZodUUID>;
                    version: z.ZodNumber;
                    name: z.ZodString;
                    href: z.ZodURL;
                    expires: z.ZodOptional<z.ZodISODateTime>;
                    size: z.ZodNumber;
                    hash: z.ZodObject<{
                        "@type": z.ZodLiteral<"HashValue">;
                        method: z.ZodLiteral<"SHA256">;
                        hex: z.ZodString;
                    }, z.core.$strip>;
                    md5: z.ZodString;
                    integrity: z.ZodString;
                    duration: z.ZodNumber;
                    params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                    sources: z.ZodOptional<z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
                        "@type": z.ZodLiteral<"HTMLImageElement">;
                        hash: z.ZodObject<{
                            "@type": z.ZodLiteral<"HashValue">;
                            method: z.ZodLiteral<"SHA256">;
                            hex: z.ZodString;
                        }, z.core.$strip>;
                        asset_id: z.ZodUUID;
                        derived_asset_id: z.ZodOptional<z.ZodUUID>;
                        version: z.ZodNumber;
                        name: z.ZodString;
                        href: z.ZodURL;
                        expires: z.ZodOptional<z.ZodISODateTime>;
                        size: z.ZodNumber;
                        md5: z.ZodString;
                        integrity: z.ZodString;
                        params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                    }, z.core.$strip>, z.ZodObject<{
                        "@type": z.ZodLiteral<"HTMLVideoElement">;
                        hash: z.ZodObject<{
                            "@type": z.ZodLiteral<"HashValue">;
                            method: z.ZodLiteral<"SHA256">;
                            hex: z.ZodString;
                        }, z.core.$strip>;
                        asset_id: z.ZodUUID;
                        derived_asset_id: z.ZodOptional<z.ZodUUID>;
                        version: z.ZodNumber;
                        name: z.ZodString;
                        href: z.ZodURL;
                        expires: z.ZodOptional<z.ZodISODateTime>;
                        size: z.ZodNumber;
                        md5: z.ZodString;
                        integrity: z.ZodString;
                        params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                    }, z.core.$strip>, z.ZodObject<{
                        "@type": z.ZodLiteral<"HTMLScriptElement">;
                        asset_id: z.ZodUUID;
                        version: z.ZodNumber;
                        name: z.ZodString;
                        href: z.ZodURL;
                        expires: z.ZodOptional<z.ZodISODateTime>;
                        size: z.ZodNumber;
                        hash: z.ZodObject<{
                            "@type": z.ZodLiteral<"HashValue">;
                            method: z.ZodLiteral<"SHA256">;
                            hex: z.ZodString;
                        }, z.core.$strip>;
                        md5: z.ZodString;
                        integrity: z.ZodString;
                    }, z.core.$strip>]>>>;
                }, z.core.$strip>]>>;
            }, z.core.$strip>;
        }, z.core.$strip>;
    }, z.core.$strip> | z.ZodUnion<readonly [z.ZodObject<{
        status: z.ZodLiteral<204>;
    }, z.core.$strip> | z.ZodObject<{
        status: z.ZodLiteral<200 | 201>;
        body: z.ZodObject<{
            '@type': z.ZodLiteral<"QueryPlaylistByTemplateResponse">;
            playlist: z.ZodObject<{
                "@type": z.ZodLiteral<"Playlist">;
                playlist_id: z.ZodUUID;
                name: z.ZodString;
                tags: z.ZodArray<z.ZodString>;
                is_derived: z.ZodDefault<z.ZodBoolean>;
                entries: z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
                    "@type": z.ZodLiteral<"HTMLImageElement">;
                    asset_id: z.ZodUUID;
                    derived_asset_id: z.ZodOptional<z.ZodUUID>;
                    version: z.ZodNumber;
                    name: z.ZodString;
                    href: z.ZodURL;
                    expires: z.ZodOptional<z.ZodISODateTime>;
                    size: z.ZodNumber;
                    hash: z.ZodObject<{
                        "@type": z.ZodLiteral<"HashValue">;
                        method: z.ZodLiteral<"SHA256">;
                        hex: z.ZodString;
                    }, z.core.$strip>;
                    md5: z.ZodString;
                    integrity: z.ZodString;
                    duration: z.ZodNumber;
                    params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                }, z.core.$strip>, z.ZodObject<{
                    "@type": z.ZodLiteral<"HTMLVideoElement">;
                    asset_id: z.ZodUUID;
                    derived_asset_id: z.ZodOptional<z.ZodUUID>;
                    version: z.ZodNumber;
                    name: z.ZodString;
                    href: z.ZodURL;
                    expires: z.ZodOptional<z.ZodISODateTime>;
                    size: z.ZodNumber;
                    hash: z.ZodObject<{
                        "@type": z.ZodLiteral<"HashValue">;
                        method: z.ZodLiteral<"SHA256">;
                        hex: z.ZodString;
                    }, z.core.$strip>;
                    md5: z.ZodString;
                    integrity: z.ZodString;
                    duration: z.ZodNumber;
                    params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                }, z.core.$strip>, z.ZodObject<{
                    "@type": z.ZodLiteral<"CustomElement">;
                    asset_id: z.ZodUUID;
                    derived_asset_id: z.ZodOptional<z.ZodUUID>;
                    version: z.ZodNumber;
                    name: z.ZodString;
                    href: z.ZodURL;
                    expires: z.ZodOptional<z.ZodISODateTime>;
                    size: z.ZodNumber;
                    hash: z.ZodObject<{
                        "@type": z.ZodLiteral<"HashValue">;
                        method: z.ZodLiteral<"SHA256">;
                        hex: z.ZodString;
                    }, z.core.$strip>;
                    md5: z.ZodString;
                    integrity: z.ZodString;
                    duration: z.ZodNumber;
                    params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                    sources: z.ZodOptional<z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
                        "@type": z.ZodLiteral<"HTMLImageElement">;
                        hash: z.ZodObject<{
                            "@type": z.ZodLiteral<"HashValue">;
                            method: z.ZodLiteral<"SHA256">;
                            hex: z.ZodString;
                        }, z.core.$strip>;
                        asset_id: z.ZodUUID;
                        derived_asset_id: z.ZodOptional<z.ZodUUID>;
                        version: z.ZodNumber;
                        name: z.ZodString;
                        href: z.ZodURL;
                        expires: z.ZodOptional<z.ZodISODateTime>;
                        size: z.ZodNumber;
                        md5: z.ZodString;
                        integrity: z.ZodString;
                        params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                    }, z.core.$strip>, z.ZodObject<{
                        "@type": z.ZodLiteral<"HTMLVideoElement">;
                        hash: z.ZodObject<{
                            "@type": z.ZodLiteral<"HashValue">;
                            method: z.ZodLiteral<"SHA256">;
                            hex: z.ZodString;
                        }, z.core.$strip>;
                        asset_id: z.ZodUUID;
                        derived_asset_id: z.ZodOptional<z.ZodUUID>;
                        version: z.ZodNumber;
                        name: z.ZodString;
                        href: z.ZodURL;
                        expires: z.ZodOptional<z.ZodISODateTime>;
                        size: z.ZodNumber;
                        md5: z.ZodString;
                        integrity: z.ZodString;
                        params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                    }, z.core.$strip>, z.ZodObject<{
                        "@type": z.ZodLiteral<"HTMLScriptElement">;
                        asset_id: z.ZodUUID;
                        version: z.ZodNumber;
                        name: z.ZodString;
                        href: z.ZodURL;
                        expires: z.ZodOptional<z.ZodISODateTime>;
                        size: z.ZodNumber;
                        hash: z.ZodObject<{
                            "@type": z.ZodLiteral<"HashValue">;
                            method: z.ZodLiteral<"SHA256">;
                            hex: z.ZodString;
                        }, z.core.$strip>;
                        md5: z.ZodString;
                        integrity: z.ZodString;
                    }, z.core.$strip>]>>>;
                }, z.core.$strip>]>>;
            }, z.core.$strip>;
        }, z.core.$strip>;
    }, z.core.$strip>, z.ZodObject<{
        status: z.ZodLiteral<304>;
    }, z.core.$strip>]>, import("@orpc/contract").MergedErrorMap<Record<never, never>, Record<string, ErrorDefinition & {
        data: typeof ErrorResponseSchema;
    }>>, {
        routeErrors: {
            default: string;
            byName: Record<string, string>;
            request: {
                default: string;
                byName: {
                    RecipeDbBadRequestError: string;
                };
            };
            response: {
                default: string;
                byName: {
                    RecipeDbBadGatewayError: string;
                };
            };
        };
    } & Record<never, never>>;
};
export {};
//# sourceMappingURL=recipedb.d.ts.map