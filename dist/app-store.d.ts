import * as z from 'zod';
export declare const appStoreContracts: {
    startGoogleLogin: import("@orpc/contract").ContractProcedureBuilderWithInputOutput<z.ZodType<unknown, unknown, z.core.$ZodTypeInternals<unknown, unknown>>, z.ZodObject<{
        status: z.ZodLiteral<204>;
    }, z.core.$strip>, Record<never, never>, Record<never, never>> | import("@orpc/contract").ContractProcedureBuilderWithInputOutput<z.ZodType<unknown, unknown, z.core.$ZodTypeInternals<unknown, unknown>>, z.ZodObject<{
        status: z.ZodLiteral<302>;
        body: z.ZodType<unknown, unknown, z.core.$ZodTypeInternals<unknown, unknown>>;
    }, z.core.$strip>, Record<never, never>, Record<never, never>>;
    logout: import("@orpc/contract").ContractProcedureBuilderWithInputOutput<z.ZodType<unknown, unknown, z.core.$ZodTypeInternals<unknown, unknown>>, z.ZodObject<{
        status: z.ZodLiteral<204>;
    }, z.core.$strip>, Record<never, never>, Record<never, never>> | import("@orpc/contract").ContractProcedureBuilderWithInputOutput<z.ZodType<unknown, unknown, z.core.$ZodTypeInternals<unknown, unknown>>, z.ZodObject<{
        status: z.ZodLiteral<204>;
        body: z.ZodType<unknown, unknown, z.core.$ZodTypeInternals<unknown, unknown>>;
    }, z.core.$strip>, Record<never, never>, Record<never, never>>;
    me: import("@orpc/contract").ContractProcedureBuilderWithInputOutput<z.ZodType<unknown, unknown, z.core.$ZodTypeInternals<unknown, unknown>>, z.ZodObject<{
        status: z.ZodLiteral<204>;
    }, z.core.$strip>, Record<never, never>, Record<never, never>> | import("@orpc/contract").ContractProcedureBuilderWithInputOutput<z.ZodType<unknown, unknown, z.core.$ZodTypeInternals<unknown, unknown>>, z.ZodObject<{
        status: z.ZodLiteral<200>;
        body: z.ZodType<unknown, unknown, z.core.$ZodTypeInternals<unknown, unknown>>;
    }, z.core.$strip>, Record<never, never>, Record<never, never>>;
    listProducts: import("@orpc/contract").ContractProcedureBuilderWithInputOutput<z.ZodType<unknown, unknown, z.core.$ZodTypeInternals<unknown, unknown>>, z.ZodObject<{
        status: z.ZodLiteral<204>;
    }, z.core.$strip>, Record<never, never>, Record<never, never>> | import("@orpc/contract").ContractProcedureBuilderWithInputOutput<z.ZodType<unknown, unknown, z.core.$ZodTypeInternals<unknown, unknown>>, z.ZodObject<{
        status: z.ZodLiteral<200>;
        body: z.ZodType<unknown, unknown, z.core.$ZodTypeInternals<unknown, unknown>>;
    }, z.core.$strip>, Record<never, never>, Record<never, never>>;
    listAdminProducts: import("@orpc/contract").ContractProcedureBuilderWithInputOutput<z.ZodType<unknown, unknown, z.core.$ZodTypeInternals<unknown, unknown>>, z.ZodObject<{
        status: z.ZodLiteral<204>;
    }, z.core.$strip>, Record<never, never>, Record<never, never>> | import("@orpc/contract").ContractProcedureBuilderWithInputOutput<z.ZodType<unknown, unknown, z.core.$ZodTypeInternals<unknown, unknown>>, z.ZodObject<{
        status: z.ZodLiteral<200>;
        body: z.ZodType<unknown, unknown, z.core.$ZodTypeInternals<unknown, unknown>>;
    }, z.core.$strip>, Record<never, never>, Record<never, never>>;
    createProduct: import("@orpc/contract").ContractProcedureBuilderWithInputOutput<z.ZodType<unknown, unknown, z.core.$ZodTypeInternals<unknown, unknown>>, z.ZodObject<{
        status: z.ZodLiteral<204>;
    }, z.core.$strip>, Record<never, never>, Record<never, never>> | import("@orpc/contract").ContractProcedureBuilderWithInputOutput<z.ZodType<unknown, unknown, z.core.$ZodTypeInternals<unknown, unknown>>, z.ZodObject<{
        status: z.ZodLiteral<201>;
        body: z.ZodType<unknown, unknown, z.core.$ZodTypeInternals<unknown, unknown>>;
    }, z.core.$strip>, Record<never, never>, Record<never, never>>;
    updateProduct: import("@orpc/contract").ContractProcedureBuilderWithInputOutput<z.ZodType<unknown, unknown, z.core.$ZodTypeInternals<unknown, unknown>>, z.ZodObject<{
        status: z.ZodLiteral<204>;
    }, z.core.$strip>, Record<never, never>, Record<never, never>> | import("@orpc/contract").ContractProcedureBuilderWithInputOutput<z.ZodType<unknown, unknown, z.core.$ZodTypeInternals<unknown, unknown>>, z.ZodObject<{
        status: z.ZodLiteral<200>;
        body: z.ZodType<unknown, unknown, z.core.$ZodTypeInternals<unknown, unknown>>;
    }, z.core.$strip>, Record<never, never>, Record<never, never>>;
    disableProduct: import("@orpc/contract").ContractProcedureBuilderWithInputOutput<z.ZodType<unknown, unknown, z.core.$ZodTypeInternals<unknown, unknown>>, z.ZodObject<{
        status: z.ZodLiteral<204>;
    }, z.core.$strip>, Record<never, never>, Record<never, never>> | import("@orpc/contract").ContractProcedureBuilderWithInputOutput<z.ZodType<unknown, unknown, z.core.$ZodTypeInternals<unknown, unknown>>, z.ZodObject<{
        status: z.ZodLiteral<204>;
        body: z.ZodType<unknown, unknown, z.core.$ZodTypeInternals<unknown, unknown>>;
    }, z.core.$strip>, Record<never, never>, Record<never, never>>;
    deleteProduct: import("@orpc/contract").ContractProcedureBuilderWithInputOutput<z.ZodType<unknown, unknown, z.core.$ZodTypeInternals<unknown, unknown>>, z.ZodObject<{
        status: z.ZodLiteral<204>;
    }, z.core.$strip>, Record<never, never>, Record<never, never>> | import("@orpc/contract").ContractProcedureBuilderWithInputOutput<z.ZodType<unknown, unknown, z.core.$ZodTypeInternals<unknown, unknown>>, z.ZodObject<{
        status: z.ZodLiteral<204>;
        body: z.ZodType<unknown, unknown, z.core.$ZodTypeInternals<unknown, unknown>>;
    }, z.core.$strip>, Record<never, never>, Record<never, never>>;
    checkout: import("@orpc/contract").ContractProcedureBuilderWithInputOutput<z.ZodType<unknown, unknown, z.core.$ZodTypeInternals<unknown, unknown>>, z.ZodObject<{
        status: z.ZodLiteral<204>;
    }, z.core.$strip>, Record<never, never>, Record<never, never>> | import("@orpc/contract").ContractProcedureBuilderWithInputOutput<z.ZodType<unknown, unknown, z.core.$ZodTypeInternals<unknown, unknown>>, z.ZodObject<{
        status: z.ZodLiteral<201>;
        body: z.ZodType<unknown, unknown, z.core.$ZodTypeInternals<unknown, unknown>>;
    }, z.core.$strip>, Record<never, never>, Record<never, never>>;
    redeemTicket: import("@orpc/contract").ContractProcedureBuilderWithInputOutput<z.ZodType<unknown, unknown, z.core.$ZodTypeInternals<unknown, unknown>>, z.ZodObject<{
        status: z.ZodLiteral<204>;
    }, z.core.$strip>, Record<never, never>, Record<never, never>> | import("@orpc/contract").ContractProcedureBuilderWithInputOutput<z.ZodType<unknown, unknown, z.core.$ZodTypeInternals<unknown, unknown>>, z.ZodObject<{
        status: z.ZodLiteral<200>;
        body: z.ZodType<unknown, unknown, z.core.$ZodTypeInternals<unknown, unknown>>;
    }, z.core.$strip>, Record<never, never>, Record<never, never>>;
};
//# sourceMappingURL=app-store.d.ts.map