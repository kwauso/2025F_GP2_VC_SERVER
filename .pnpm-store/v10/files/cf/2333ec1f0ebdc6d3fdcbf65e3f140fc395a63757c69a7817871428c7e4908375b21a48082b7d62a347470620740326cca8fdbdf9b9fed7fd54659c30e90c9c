"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PresentationSubmission = void 0;
const zod_1 = require("zod");
// https://identity.foundation/presentation-exchange/spec/v2.0.0/#presentation-submission
const descriptorMapSchema = zod_1.z.object({
    id: zod_1.z.string(),
    format: zod_1.z.string(),
    path: zod_1.z.string(),
    path_nested: zod_1.z.lazy(() => descriptorMapSchema.optional()),
});
// https://identity.foundation/presentation-exchange/spec/v2.0.0/#presentation-submission
const presentationSubmissionSchema = zod_1.z.object({
    id: zod_1.z.string(),
    definition_id: zod_1.z.string(),
    descriptor_map: zod_1.z.array(descriptorMapSchema),
});
const PresentationSubmission = (value) => presentationSubmissionSchema.parse(value);
exports.PresentationSubmission = PresentationSubmission;
exports.PresentationSubmission.schema = presentationSubmissionSchema;
//# sourceMappingURL=presentation-submission.types.js.map