/**
 * @desc see:https://leetcode.com/problems/convert-callback-based-function-to-promise-based-function/description/
 */

function promisify(fn) {
    return async function(...args) {
        return new Promise((resolve, reject)=>{
            fn((data, error)=>{
                if (error) {
                    reject(error);
                } else {
                    resolve(data);
                }
            }, ...args);
        });
    };
}
