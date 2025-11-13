"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const lineValidator_1 = require("../src/validators/lineValidator");
describe('Line validator', () => {
    test('valid and invalid tokens', () => {
        expect(() => (0, lineValidator_1.validateLineTokens)(['t1', '1', '2', '3', '4', '5', '6'])).not.toThrow();
        expect(() => (0, lineValidator_1.validateLineTokens)(['bad', '1', '2', 'x'])).toThrow();
        expect(() => (0, lineValidator_1.validateLineTokens)(['short'])).toThrow();
    });
});
//# sourceMappingURL=validators.test.js.map