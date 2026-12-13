/**
 * @desc see:https://leetcode.com/problems/elevator-requests-i/description/
 */

/**
 * @param {number} n
 * @param {number[]} requests
 * @return {number}
 */
function elevatorRequests(n, requests) {
    let ans = requests[0];
    for(let i = 1; i < requests.length; ++i){
        ans += Math.abs(requests[i] - requests[i - 1]);
    }
    return ans;
}
