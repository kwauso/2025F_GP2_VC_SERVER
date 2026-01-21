"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PresentationExchange = void 0;
const zod_1 = require("zod");
const presentation_definition_types_1 = require("./presentation-definition.types");
const presentationExchangeSchema = zod_1.z.object({
    presentation_definition: presentation_definition_types_1.PresentationDefinition.schema.optional(),
    presentation_definition_uri: zod_1.z.string().url().optional(),
});
const PresentationExchange = (value) => presentationExchangeSchema.parse(value);
exports.PresentationExchange = PresentationExchange;
exports.PresentationExchange.schema = presentationExchangeSchema;
//# sourceMappingURL=presentation-exchange.types.js.map