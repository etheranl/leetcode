/**
 * @desc see:https://leetcode.com/problems/promise-pool/description/
 */

function promisePool(functions, n) {
    const wrappers = functions.map((fn)=>async ()=>{
            await fn();
            const nxt = waiting.shift();
            nxt && await nxt();
        });
    const running = wrappers.slice(0, n);
    const waiting = wrappers.slice(n);
    return Promise.all(running.map((fn)=>fn()));
}
