# [2564. 子字符串异或查询 (Substring XOR Queries)](https://leetcode.cn/problems/substring-xor-queries/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`位运算`、`数组`、`哈希表`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/substring-xor-queries/description/) · [LeetCode 英文题面](https://leetcode.com/problems/substring-xor-queries/description/) · [源码文件](./2564%20Substring%20XOR%20Queries.js)

## 题目描述

<p>给你一个 <strong>二进制字符串</strong>&nbsp;<code>s</code>&nbsp;和一个整数数组&nbsp;<code>queries</code>&nbsp;，其中&nbsp;<code>queries[i] = [first<sub>i</sub>, second<sub>i</sub>]</code>&nbsp;。</p>

<p>对于第&nbsp;<code>i</code>&nbsp;个查询，找到 <code>s</code>&nbsp;的 <strong>最短子字符串</strong>&nbsp;，它对应的 <strong>十进制</strong>值&nbsp;<code>val</code>&nbsp;与&nbsp;<code>first<sub>i</sub></code>&nbsp;<b>按位异或</b>&nbsp;得到&nbsp;<code>second<sub>i</sub></code>&nbsp;，换言之，<code>val ^ first<sub>i</sub> == second<sub>i</sub></code>&nbsp;。</p>

<p>第&nbsp;<code>i</code>&nbsp;个查询的答案是子字符串&nbsp;<code>[left<sub>i</sub>, right<sub>i</sub>]</code> 的两个端点（下标从&nbsp;<strong>0</strong>&nbsp;开始），如果不存在这样的子字符串，则答案为&nbsp;<code>[-1, -1]</code>&nbsp;。如果有多个答案，请你选择&nbsp;<code>left<sub>i</sub></code>&nbsp;最小的一个。</p>

<p>请你返回一个数组&nbsp;<code>ans</code>&nbsp;，其中&nbsp;<code>ans[i] = [left<sub>i</sub>, right<sub>i</sub>]</code>&nbsp;是第&nbsp;<code>i</code>&nbsp;个查询的答案。</p>

<p><strong>子字符串</strong>&nbsp;是一个字符串中一段连续非空的字符序列。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>s = "101101", queries = [[0,5],[1,2]]
<b>输出：</b>[[0,2],[2,3]]
<b>解释：</b>第一个查询，端点为 <code>[0,2]</code> 的子字符串为 <strong>"101"</strong>，对应十进制数字 <strong><code>5</code></strong><code>，且</code> <strong><code>5 ^ 0 = 5</code></strong>，所以第一个查询的答案为 <code>[0,2]。第二个查询中，</code>端点为 <code>[2,3] 的子字符串为 </code><strong>"11"</strong>，对应十进制数字 <strong>3</strong>，且 <strong>3<code> ^ 1 = 2</code></strong><code>。所以第二个查询的答案为</code> <code>[2,3]</code>。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>s = "0101", queries = [[12,8]]
<b>输出：</b>[[-1,-1]]
<b>解释：</b>这个例子中，没有符合查询的答案，所以返回 <code>[-1,-1]。</code>
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<b>输入：</b>s = "1", queries = [[4,5]]
<b>输出：</b>[[0,0]]
<b>解释：</b>这个例子中，端点为 <code>[0,0]</code> 的子字符串对应的十进制值为 <strong><code>1</code></strong><code>，且</code> <strong><code>1 ^ 4 = 5</code></strong><code>。所以答案为</code> <code>[0,0]。</code>
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 10<sup>4</sup></code></li>
	<li><code>s[i]</code>&nbsp;要么是&nbsp;<code>'0'</code>&nbsp;，要么是&nbsp;<code>'1'</code>&nbsp;。</li>
	<li><code>1 &lt;= queries.length &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= first<sub>i</sub>, second<sub>i</sub> &lt;= 10<sup>9</sup></code></li>
</ul>

<p>&nbsp;</p>

## 解题思路（中文）

### 方法一：预处理 + 枚举

> **思考**
>
> 每次查询要找二进制串中值为 $\textit{first}\oplus \textit{second}$ 的最短（同长则最左）子串。查询达 $10^5$，值是 $32$ 位整数，现场扫描每个查询过慢。
>
> 任意 $32$ 位子串已覆盖全部可能取值。从每个起点向右至多延伸 $32$ 位，首次出现的值记入哈希表。遇到前导零的全零串立即停止，以免更长的等价表示覆盖更短者。查询时直接查表。

我们可以先预处理出所有长度为 $1$ 到 $32$ 的子串对应的十进制值，找到每个值对应的最小下标以及对应的右端点下标，存放在哈希表 $d$ 中。

然后枚举每个查询，对于每个查询 $[\textit{first}, \textit{second}]$，我们只需要在哈希表 $d$ 中查找是否存在键为 $\textit{first} \oplus \textit{second}$ 的键值对，如果存在，把对应的最小下标和右端点下标加入答案数组即可，否则加入 $[-1, -1]$。

时间复杂度 $O(n \log M + m)$，空间复杂度 $O(n \log M)$。其中 $n$ 和 $m$ 分别为字符串 $s$ 和查询数组 $\textit{queries}$ 的长度，而 $M$ 可以取整数的最大值 $2^{31} - 1$。

## Solution Explanation (English)

### Solution 1: Preprocessing + Enumeration

> **Thinking**
>
> Each query wants the shortest (then leftmost) substring whose value is $\textit{first}\oplus \textit{second}$. There are $10^5$ queries and values are $32$-bit, so scanning the string per query is too slow.
>
> Every $32$-bit integer appears as some substring of length at most $32$. From each start, extend at most $32$ bits and record the first occurrence of each value. Stop at a leading-zero zero so a longer spelling cannot hide a shorter one. Queries become hash lookups.

We can first preprocess all substrings of length $1$ to $32$ into their corresponding decimal values, find the minimum index and the corresponding right endpoint index for each value, and store them in the hash table $d$.

Then we enumerate each query. For each query $[\textit{first}, \textit{second}]$, we only need to check in the hash table $d$ whether there exists a key-value pair with the key as $\textit{first} \oplus \textit{second}$. If it exists, add the corresponding minimum index and right endpoint index to the answer array. Otherwise, add $[-1, -1]$.

The time complexity is $O(n \log M + m)$, and the space complexity is $O(n \log M)$, where $n$ and $m$ are the lengths of the string $s$ and the query array $\textit{queries}$ respectively, and $M$ can take the maximum value of an integer $2^{31} - 1$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二进制串 s 与查询 queries"]) --> A["枚举串 s 每个起点 i，向右延伸至多 30 位"]
    A --> B["计算二进制值 x，首次出现则存入哈希表 [i, j]"]
    B --> C{"起点字符是否为 0?"}
    C -->|"是"| D["仅记录单零区间后立刻中止内层延伸"]
    C -->|"否"| A
    D --> E["遍历查询计算 val = first XOR second"]
    E --> Z(["查哈希表返回 [L, R]，无记录则填 [-1, -1]"])
```

## 代码实现 / Implementation

> 源码：[2564 Substring XOR Queries.js](./2564%20Substring%20XOR%20Queries.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/substring-xor-queries/description/
 */

/**
 * @param {string} s
 * @param {number[][]} queries
 * @return {number[][]}
 */
var substringXorQueries = function(s, queries) {
  const firstPos = new Map();
  const n = s.length;
  for (let i = 0; i < n; i++) {
    let x = 0;
    const end = Math.min(n, i + 30);
    for (let j = i; j < end; j++) {
      x = (x << 1) | (s.charCodeAt(j) - 48);
      if (!firstPos.has(x)) {
        firstPos.set(x, [i, j]);
      }
      if (x === 0) break;
    }
  }
  const ans = new Array(queries.length);
  for (let i = 0; i < queries.length; i++) {
    const p = firstPos.get(queries[i][0] ^ queries[i][1]);
    ans[i] = p ? [p[0], p[1]] : [-1, -1];
  }
  return ans;
};
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2564](https://leetcode.cn/problems/substring-xor-queries/description/) · [LeetCode #2564](https://leetcode.com/problems/substring-xor-queries/description/)。
