# [3008. 找出数组中的美丽下标 II (Find Beautiful Indices in the Given Array II)](https://leetcode.cn/problems/find-beautiful-indices-in-the-given-array-ii/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`双指针`、`字符串`、`二分查找`、`字符串匹配`、`哈希函数`、`滚动哈希`、`KMP 算法`、`Boyer–Moore 算法`、`扩展 KMP`
>
> [力扣中文题面](https://leetcode.cn/problems/find-beautiful-indices-in-the-given-array-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-beautiful-indices-in-the-given-array-ii/description/) · [源码文件](./3008%20Find%20Beautiful%20Indices%20in%20the%20Given%20Array%20II.js)

## 题目描述

<p>给你一个下标从 <strong>0</strong>&nbsp;开始的字符串&nbsp;<code>s</code>&nbsp;、字符串&nbsp;<code>a</code>&nbsp;、字符串&nbsp;<code>b</code>&nbsp;和一个整数&nbsp;<code>k</code>&nbsp;。</p>

<p>如果下标 <code>i</code>&nbsp;满足以下条件，则认为它是一个 <strong>美丽下标</strong>&nbsp;：</p>

<ul>
	<li><code>0 &lt;= i &lt;= s.length - a.length</code></li>
	<li><code>s[i..(i + a.length - 1)] == a</code></li>
	<li>存在下标&nbsp;<code>j</code>&nbsp;使得：
	<ul>
		<li><code>0 &lt;= j &lt;= s.length - b.length</code></li>
		<li><code>s[j..(j + b.length - 1)] == b</code></li>
		<li><code>|j - i| &lt;= k</code></li>
	</ul>
	</li>
</ul>

<p>以数组形式按<strong>&nbsp;从小到大排序&nbsp;</strong>返回美丽下标。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<strong>输入：</strong>s = "isawsquirrelnearmysquirrelhouseohmy", a = "my", b = "squirrel", k = 15
<strong>输出：</strong>[16,33]
<strong>解释：</strong>存在 2 个美丽下标：[16,33]。
- 下标 16 是美丽下标，因为 s[16..17] == "my" ，且存在下标 4 ，满足 s[4..11] == "squirrel" 且 |16 - 4| &lt;= 15 。
- 下标 33 是美丽下标，因为 s[33..34] == "my" ，且存在下标 18 ，满足 s[18..25] == "squirrel" 且 |33 - 18| &lt;= 15 。
因此返回 [16,33] 作为结果。</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<b>输入：</b>s = "abcd", a = "a", b = "a", k = 4
<b>输出：</b>[0]
<strong>解释：</strong>存在 1 个美丽下标：[0]。
- 下标 0 是美丽下标，因为 s[0..0] == "a" ，且存在下标 0 ，满足 s[0..0] == "a" 且 |0 - 0| &lt;= 4 。
因此返回 [0] 作为结果。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= k &lt;= s.length &lt;= 5 * 10<sup>5</sup></code></li>
	<li><code>1 &lt;= a.length, b.length &lt;= 5 * 10<sup>5</sup></code></li>
	<li><code>s</code>、<code>a</code>、和&nbsp;<code>b</code>&nbsp;只包含小写英文字母。</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 与 I 相同，但 $|a|$、 $|b|$ 可与 $|s|$ 同阶且达到 $5 \times 10^5$，朴素匹配与平方配对均不可用。
>
> KMP 对任意模式长度仍是线性的，出现下标依然有序，因而同一套「KMP + 双指针」在更大约束下仍然成立。
>
> 实现与 I 一致：分别对 $a$、 $b$ 求前缀函数并搜索，再在两份有序列表上推进。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> The problem is the same as part I, except $|a|$ and $|b|$ may be as large as $|s| \le 5 \times 10^5$. Naive matching and pairwise checks fail.
>
> KMP is linear for any pattern length, and the occurrence lists stay sorted, so the same KMP-plus-two-pointers scheme still works.
>
> The implementation matches part I: prefix functions, searches, then a scan of the two sorted lists.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 s、a、b 与 k (串长 ≤ 5×10^5)"]) --> A["构造前缀函数 pi 并运行 KMP，线性收集有序匹配位置 posA、posB"]
    A --> B["初始化 posB 指针 j=0，顺序枚举 posA 下标 i"]
    B --> C["推进 j 跳过所有满足 posB[j] 小于 i - k 的位置"]
    C --> D{"j 未越界且 posB[j] ≤ i + k?"}
    D -->|"是"| E["将美丽下标 i 加入 ans"]
    D -->|"否"| F{"posA 遍历完?"}
    E --> F
    F -->|"否"| B
    F -->|"是"| Z(["返回 ans"])
```

## 代码实现 / Implementation

> 源码：[3008 Find Beautiful Indices in the Given Array II.js](./3008%20Find%20Beautiful%20Indices%20in%20the%20Given%20Array%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-beautiful-indices-in-the-given-array-ii/description/
 */

/**
 * @param {string} s
 * @param {string} a
 * @param {string} b
 * @param {number} k
 * @return {number[]}
 */
var beautifulIndices = function(s, a, b, k) {
  const kmp = (text, pat) => {
    const m = pat.length;
    const pi = new Int32Array(m);
    for (let i = 1, j = 0; i < m; i++) {
      while (j > 0 && pat.charCodeAt(i) !== pat.charCodeAt(j)) j = pi[j - 1];
      if (pat.charCodeAt(i) === pat.charCodeAt(j)) j++;
      pi[i] = j;
    }
    const pos = [];
    for (let i = 0, j = 0; i < text.length; i++) {
      while (j > 0 && text.charCodeAt(i) !== pat.charCodeAt(j)) j = pi[j - 1];
      if (text.charCodeAt(i) === pat.charCodeAt(j)) j++;
      if (j === m) {
        pos.push(i - m + 1);
        j = pi[j - 1];
      }
    }
    return pos;
  };

  const posA = kmp(s, a);
  const posB = kmp(s, b);
  const res = [];
  let j = 0;
  for (const i of posA) {
    while (j < posB.length && posB[j] < i - k) j++;
    if (j < posB.length && posB[j] <= i + k) {
      res.push(i);
    }
  }
  return res;
};
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3008](https://leetcode.cn/problems/find-beautiful-indices-in-the-given-array-ii/description/) · [LeetCode #3008](https://leetcode.com/problems/find-beautiful-indices-in-the-given-array-ii/description/)。
