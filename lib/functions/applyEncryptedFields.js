"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose = __importStar(require("mongoose"));
const decryptText_1 = __importDefault(require("../internal/decryptText"));
const encryptText_1 = __importDefault(require("../internal/encryptText"));
const { Types } = mongoose.Schema;
const JSON_TAG = '__json__::';
const applyEncryptedFields = (props) => {
    var _a;
    const { schema, encryptedFields, fields, options, jsonSerialize, json_serialize, } = props;
    const resolvedFields = encryptedFields !== null && encryptedFields !== void 0 ? encryptedFields : fields;
    if (!(resolvedFields === null || resolvedFields === void 0 ? void 0 : resolvedFields.length)) {
        throw new Error('applyEncryptedFields requires `encryptedFields` (or deprecated `fields`).');
    }
    const serializeJson = (_a = jsonSerialize !== null && jsonSerialize !== void 0 ? jsonSerialize : json_serialize) !== null && _a !== void 0 ? _a : true;
    const { encrypt = encryptText_1.default, decrypt = decryptText_1.default } = options !== null && options !== void 0 ? options : {};
    const encryptedFieldsPatch = {};
    resolvedFields.forEach((field) => {
        const path = schema.path(field);
        if (!path) {
            console.warn(`Field "${field}" is not defined in the schema. Skipping encryption.`);
            return;
        }
        const originalOptions = path.options || {};
        if (!serializeJson && path.instance !== 'String') {
            console.warn(`Skipping non-string field "${field}" (jsonSerialize is false).`);
            return;
        }
        encryptedFieldsPatch[field] = Object.assign(Object.assign({}, originalOptions), { type: Types.String, set: (value) => {
                if (value == null)
                    return value;
                const isString = typeof value === 'string';
                if (serializeJson && !isString) {
                    return encrypt(JSON_TAG + JSON.stringify(value));
                }
                return encrypt(String(value));
            }, get: (value) => {
                if (value == null)
                    return value;
                const decrypted = decrypt(value);
                if (serializeJson && decrypted.startsWith(JSON_TAG)) {
                    const stripped = decrypted.slice(JSON_TAG.length);
                    try {
                        return JSON.parse(stripped);
                    }
                    catch (err) {
                        console.warn('Failed to parse JSON-tagged decrypted value:', err);
                        return decrypted;
                    }
                }
                return decrypted;
            } });
    });
    schema.add(encryptedFieldsPatch);
    const toJson = schema.get('toJSON');
    const toObject = schema.get('toObject');
    schema.set('toJSON', Object.assign(Object.assign({}, toJson), { getters: true }));
    schema.set('toObject', Object.assign(Object.assign({}, toObject), { getters: true }));
};
exports.default = applyEncryptedFields;
