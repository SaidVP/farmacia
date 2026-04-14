"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ReturnSchema = exports.Return = exports.ReturnStatus = void 0;
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
var ReturnStatus;
(function (ReturnStatus) {
    ReturnStatus["PENDING"] = "pending";
    ReturnStatus["APPROVED"] = "approved";
    ReturnStatus["REJECTED"] = "rejected";
    ReturnStatus["COMPLETED"] = "completed";
})(ReturnStatus || (exports.ReturnStatus = ReturnStatus = {}));
let ReturnItem = class ReturnItem {
    product;
    productName;
    quantity;
    unitPrice;
};
__decorate([
    (0, mongoose_1.Prop)({ type: mongoose_2.Types.ObjectId, ref: 'Product', required: true }),
    __metadata("design:type", mongoose_2.Types.ObjectId)
], ReturnItem.prototype, "product", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", String)
], ReturnItem.prototype, "productName", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", Number)
], ReturnItem.prototype, "quantity", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", Number)
], ReturnItem.prototype, "unitPrice", void 0);
ReturnItem = __decorate([
    (0, mongoose_1.Schema)({ _id: false })
], ReturnItem);
const ReturnItemSchema = mongoose_1.SchemaFactory.createForClass(ReturnItem);
let Return = class Return {
    sale;
    client;
    items;
    reason;
    status;
    refundAmount;
    processedBy;
    notes;
};
exports.Return = Return;
__decorate([
    (0, mongoose_1.Prop)({ type: mongoose_2.Types.ObjectId, ref: 'Sale', required: true }),
    __metadata("design:type", mongoose_2.Types.ObjectId)
], Return.prototype, "sale", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: mongoose_2.Types.ObjectId, ref: 'User' }),
    __metadata("design:type", mongoose_2.Types.ObjectId)
], Return.prototype, "client", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: [ReturnItemSchema], required: true }),
    __metadata("design:type", Array)
], Return.prototype, "items", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", String)
], Return.prototype, "reason", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: String, enum: ReturnStatus, default: ReturnStatus.PENDING }),
    __metadata("design:type", String)
], Return.prototype, "status", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: 0 }),
    __metadata("design:type", Number)
], Return.prototype, "refundAmount", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: mongoose_2.Types.ObjectId, ref: 'User' }),
    __metadata("design:type", mongoose_2.Types.ObjectId)
], Return.prototype, "processedBy", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", String)
], Return.prototype, "notes", void 0);
exports.Return = Return = __decorate([
    (0, mongoose_1.Schema)({ timestamps: true })
], Return);
exports.ReturnSchema = mongoose_1.SchemaFactory.createForClass(Return);
//# sourceMappingURL=return.schema.js.map