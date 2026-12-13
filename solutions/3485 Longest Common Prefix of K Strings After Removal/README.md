# [3485. 删除元素后 K 个字符串的最长公共前缀 (Longest Common Prefix of K Strings After Removal)](https://leetcode.cn/problems/longest-common-prefix-of-k-strings-after-removal/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`字典树`、`数组`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/longest-common-prefix-of-k-strings-after-removal/description/) · [LeetCode 英文题面](https://leetcode.com/problems/longest-common-prefix-of-k-strings-after-removal/description/) · [源码文件](./3485%20Longest%20Common%20Prefix%20of%20K%20Strings%20After%20Removal.js)

## 题目描述

<p>给你一个字符串数组 <code>words</code> 和一个整数 <code>k</code>。</p>

<p>对于范围 <code>[0, words.length - 1]</code> 中的每个下标&nbsp;<code>i</code>，在移除第&nbsp;<code>i</code>&nbsp;个元素后的剩余数组中，找到任意&nbsp;<code>k</code> 个字符串（<code>k</code>&nbsp;个下标 <strong>互不相同</strong>）的 <strong>最长公共前缀</strong> 的 <strong>长度</strong>。</p>

<p>返回一个数组 <code>answer</code>，其中 <code>answer[i]</code> 是 <code>i</code>&nbsp;个元素的答案。如果移除第&nbsp;<code>i</code>&nbsp;个元素后，数组中的字符串少于 <code>k</code> 个，<code>answer[i]</code> 为 0。</p>

<p>一个字符串的 <strong>前缀</strong> 是一个从字符串的开头开始并延伸到字符串内任何位置的子字符串。</p>
一个 <strong>子字符串</strong> 是字符串中一段连续的字符序列。

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">words = ["jump","run","run","jump","run"], k = 2</span></p>

<p><strong>输出：</strong> <span class="example-io">[3,4,4,3,4]</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>移除下标&nbsp;0 处的元素&nbsp;<code>"jump"</code>&nbsp;：
	<ul>
		<li><code>words</code> 变为： <code>["run", "run", "jump", "run"]</code>。 <code>"run"</code> 出现了 3 次。选择任意两个得到的最长公共前缀是 <code>"run"</code> （长度为 3）。</li>
	</ul>
	</li>
	<li>移除下标&nbsp;1 处的元素&nbsp;<code>"run"</code>&nbsp;：
	<ul>
		<li><code>words</code> 变为： <code>["jump", "run", "jump", "run"]</code>。 <code>"jump"</code> 出现了 2 次。选择这两个得到的最长公共前缀是 <code>"jump"</code> （长度为 4）。</li>
	</ul>
	</li>
	<li>移除下标&nbsp;2 处的元素&nbsp;<code>"run"</code>&nbsp;：
	<ul>
		<li><code>words</code> 变为： <code>["jump", "run", "jump", "run"]</code>。 <code>"jump"</code> 出现了 2 次。选择这两个得到的最长公共前缀是 <code>"jump"</code> （长度为 4）。</li>
	</ul>
	</li>
	<li>移除下标&nbsp;3 处的元素&nbsp;<code>"jump"</code>&nbsp;：
	<ul>
		<li><code>words</code> 变为： <code>["jump", "run", "run", "run"]</code>。 <code>"run"</code> 出现了 3 次。选择任意两个得到的最长公共前缀是 <code>"run"</code> （长度为 3）。</li>
	</ul>
	</li>
	<li>移除下标&nbsp;4 处的元素&nbsp;<code>"run"</code>&nbsp;：
	<ul>
		<li><code>words</code> 变为： <code>["jump", "run", "run", "jump"]</code>。 <code>"jump"</code> 出现了 2 次。选择这两个得到的最长公共前缀是 <code>"jump"</code> （长度为 4）。</li>
	</ul>
	</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">words = ["dog","racer","car"], k = 2</span></p>

<p><strong>输出：</strong> <span class="example-io">[0,0,0]</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>移除任何元素的结果都是 0。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= k &lt;= words.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= words[i].length &lt;= 10<sup>4</sup></code></li>
	<li><code>words[i]</code> 由小写英文字母组成。</li>
	<li><code>words[i].length</code> 的总和小于等于 <code>10<sup>5</sup></code>。</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 对每个被删掉的单词，问剩下字符串中任意 $k$ 个的最长公共前缀。总长 $\le 10^5$，不能每次重算。
>
> Trie 上结点计数 $\ge k$ 的最大深度就是全局答案。删掉一个词只会让「计数恰好为 $k$」的祖先变得不足 $k$，这些深度是脆弱的。
>
> 用线段树按深度维护「仍有多少结点计数 $\ge k$」。删词时把脆弱深度减一，查询最大仍合法深度，再恢复。若 $n-1<k$ 则全 $0$。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> For each deleted word we want the LCP of any $k$ remaining strings. The total length is $\le 10^5$, so each query cannot rebuild the trie.
>
> The maximum depth of a trie node with count $\ge k$ is the global answer. Deleting a word only hurts ancestors whose count is exactly $k$.
>
> A segment tree keyed by depth stores how many nodes still have count $\ge k$. We decrement the fragile depths of the deleted word, query the max surviving depth, and roll back. If $n-1<k$, every answer is $0$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 words 与 k"]) --> A{"n - 1 小于 k?"}
    A -->|"是"| B(["全返回 0"])
    A -->|"否"| C["建 Trie 统计结点计数，并用线段树按深度维护计数 ≥ k 的结点数"]
    C --> D["枚举待删词，将路径上计数恰由 k 降为 k-1 的深度从线段树减一"]
    D --> E["查询线段树最大有效深度记入答案"]
    E --> F["恢复该词路径计数及线段树，处理下一个词"]
    F --> D
    D -->|"完成"| Z(["返回答案数组"])
```

## 代码实现 / Implementation

> 源码：[3485 Longest Common Prefix of K Strings After Removal.js](./3485%20Longest%20Common%20Prefix%20of%20K%20Strings%20After%20Removal.js)

```javascript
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
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3485](https://leetcode.cn/problems/longest-common-prefix-of-k-strings-after-removal/description/) · [LeetCode #3485](https://leetcode.com/problems/longest-common-prefix-of-k-strings-after-removal/description/)。
