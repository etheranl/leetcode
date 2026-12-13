/**
 * @desc see:https://leetcode.com/problems/delay-the-resolution-of-each-promise/description/
 */

function delayAll(functions, ms) {
    return functions.map((fn)=>{
        return async function() {
            await new Promise((resolve)=>setTimeout(resolve, ms));
            return fn();
        };
    });
}
