/**
 * @desc see:https://leetcode.com/problems/event-emitter/description/
 */

class EventEmitter {
    d = new Map();
    subscribe(eventName, callback) {
        this.d.set(eventName, (this.d.get(eventName) || new Set()).add(callback));
        return {
            unsubscribe: ()=>{
                this.d.get(eventName)?.delete(callback);
            }
        };
    }
    emit(eventName, args = []) {
        const callbacks = this.d.get(eventName);
        if (!callbacks) {
            return [];
        }
        return [
            ...callbacks
        ].map((callback)=>callback(...args));
    }
}
