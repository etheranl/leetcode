/**
 * @desc see:https://leetcode.com/problems/sender-with-largest-word-count/description/
 */

/**
 * @param {string[]} messages
 * @param {string[]} senders
 * @return {string}
 */
function largestWordCount(messages, senders) {
    const cnt = {};
    for(let i = 0; i < messages.length; ++i){
        const v = messages[i].split(' ').length;
        cnt[senders[i]] = (cnt[senders[i]] || 0) + v;
    }
    let ans = senders[0];
    for(const k in cnt){
        if (cnt[ans] < cnt[k] || cnt[ans] === cnt[k] && ans < k) {
            ans = k;
        }
    }
    return ans;
}
