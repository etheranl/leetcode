/**
 * @desc see:https://leetcode.com/problems/longest-common-prefix-of-k-strings-after-removal/description/
 */

/**
 * @param {string[]} words
 * @param {number} k
 * @return {number[]}
 */
var longestCommonPrefix = function(words, k) {
    const n = words.length;
    const ans = new Array(n).fill(0);
    if (n - 1 < k) return ans;

    let totalLen = 0;
    for (const w of words) totalLen += w.length;

    const next = new Int32Array((totalLen + 1) * 26);
    const cnt = new Int32Array(totalLen + 1);
    const dep = new Int32Array(totalLen + 1);
    const parent = new Int32Array(totalLen + 1);
    let nodeCount = 0;

    for (const w of words) {
        let cur = 0;
        for (let i = 0; i < w.length; i++) {
            const c = w.charCodeAt(i) - 97;
            const slot = cur * 26 + c;
            let nxt = next[slot];
            if (nxt === 0) {
                nxt = ++nodeCount;
                next[slot] = nxt;
                dep[nxt] = dep[cur] + 1;
                parent[nxt] = cur;
            }
            cur = nxt;
            cnt[cur]++;
        }
    }

    let maxDepth = 0;
    let topCount = 0;
    let topNode = 0;
    for (let i = 1; i <= nodeCount; i++) {
        if (cnt[i] >= k) {
            if (dep[i] > maxDepth) {
                maxDepth = dep[i];
                topCount = 1;
                topNode = i;
            } else if (dep[i] === maxDepth) {
                topCount++;
            }
        }
    }

    if (maxDepth === 0) return ans;
    if (topCount >= 2 || cnt[topNode] > k) {
        ans.fill(maxDepth);
        return ans;
    }

    for (let cur = topNode; cur !== 0; cur = parent[cur]) {
        cnt[cur]--;
    }

    let secondMaxDepth = 0;
    for (let i = 1; i <= nodeCount; i++) {
        if (cnt[i] >= k && dep[i] > secondMaxDepth) {
            secondMaxDepth = dep[i];
        }
    }

    for (let i = 0; i < n; i++) {
        const w = words[i];
        if (w.length < maxDepth) {
            ans[i] = maxDepth;
            continue;
        }
        let cur = 0;
        for (let j = 0; j < maxDepth; j++) {
            cur = next[cur * 26 + (w.charCodeAt(j) - 97)];
        }
        ans[i] = cur === topNode ? secondMaxDepth : maxDepth;
    }
    return ans;
};
