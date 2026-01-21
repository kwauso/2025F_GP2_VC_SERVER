"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PresentationDefinition = exports.presentationDefinitionSchema = void 0;
const zod_1 = require("zod");
const inputDescriptorConstraintsFieldSchema = zod_1.z.object({
    id: zod_1.z.string().optional(),
    path: zod_1.z.array(zod_1.z.string()),
    purpose: zod_1.z.string().optional(),
    name: zod_1.z.string().optional(),
    filter: zod_1.z.record(zod_1.z.string(), zod_1.z.unknown()).optional(),
    optional: zod_1.z.boolean().optional(),
});
const inputDescriptorConstraintsSchema = zod_1.z.object({
    fields: zod_1.z.array(inputDescriptorConstraintsFieldSchema).optional(),
    limit_disclosure: zod_1.z.enum(['required', 'preferred']).optional(),
});
// https://identity.foundation/presentation-exchange/spec/v2.0.0/#input-descriptor
const inputDescriptorSchema = zod_1.z.object({
    id: zod_1.z.string(),
    name: zod_1.z.string().optional(),
    purpose: zod_1.z.string().optional(),
    format: zod_1.z.record(zod_1.z.string(), zod_1.z.unknown()).optional(),
    constraints: inputDescriptorConstraintsSchema,
    group: zod_1.z.array(zod_1.z.string()).optional(),
});
const submissionRequirementSchema = zod_1.z.object({
    rule: zod_1.z.union([zod_1.z.literal('all'), zod_1.z.literal('pick')]),
    mix: zod_1.z.number().optional(),
    max: zod_1.z.number().optional(),
    from: zod_1.z.string().optional(),
    from_nested: zod_1.z.lazy(() => zod_1.z.array(submissionRequirementSchema).optional()),
});
// https://identity.foundation/presentation-exchange/spec/v2.0.0/#presentation-definition
exports.presentationDefinitionSchema = zod_1.z.object({
    id: zod_1.z.string(),
    name: zod_1.z.string().optional(),
    purpose: zod_1.z.string().optional(),
    input_descriptors: zod_1.z.array(inputDescriptorSchema).optional(),
    submission_requirements: zod_1.z.array(submissionRequirementSchema).optional(),
});
const PresentationDefinition = (value) => exports.presentationDefinitionSchema.parse(value);
exports.PresentationDefinition = PresentationDefinition;
exports.PresentationDefinition.schema = exports.presentationDefinitionSchema;
//# sourceMappingURL=presentation-definition.types.js.map