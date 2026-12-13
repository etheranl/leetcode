/**
 * @desc see:https://leetcode.com/problems/design-order-management-system/description/
 */

class OrderManagementSystem {
    orderTypeMap;
    priceMap;
    t;
    constructor(){
        this.orderTypeMap = new Map();
        this.priceMap = new Map();
        this.t = new Map();
    }
    key(orderType, price) {
        return `${orderType}#${price}`;
    }
    addOrder(orderId, orderType, price) {
        this.orderTypeMap.set(orderId, orderType);
        this.priceMap.set(orderId, price);
        const k = this.key(orderType, price);
        if (!this.t.has(k)) {
            this.t.set(k, []);
        }
        this.t.get(k).push(orderId);
    }
    modifyOrder(orderId, newPrice) {
        const orderType = this.orderTypeMap.get(orderId);
        const oldPrice = this.priceMap.get(orderId);
        this.priceMap.set(orderId, newPrice);
        const oldKey = this.key(orderType, oldPrice);
        const oldList = this.t.get(oldKey);
        const idx = oldList.indexOf(orderId);
        if (idx !== -1) {
            oldList.splice(idx, 1);
        }
        const newKey = this.key(orderType, newPrice);
        if (!this.t.has(newKey)) {
            this.t.set(newKey, []);
        }
        this.t.get(newKey).push(orderId);
    }
    cancelOrder(orderId) {
        const orderType = this.orderTypeMap.get(orderId);
        const price = this.priceMap.get(orderId);
        this.orderTypeMap.delete(orderId);
        this.priceMap.delete(orderId);
        const k = this.key(orderType, price);
        const list = this.t.get(k);
        const idx = list.indexOf(orderId);
        if (idx !== -1) {
            list.splice(idx, 1);
        }
    }
    getOrdersAtPrice(orderType, price) {
        return this.t.get(this.key(orderType, price)) ?? [];
    }
}
