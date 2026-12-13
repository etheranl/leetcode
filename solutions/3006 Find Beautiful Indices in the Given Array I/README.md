# [3006. 找出数组中的美丽下标 I (Find Beautiful Indices in the Given Array I)](https://leetcode.cn/problems/find-beautiful-indices-in-the-given-array-i/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`双指针`、`字符串`、`二分查找`、`字符串匹配`、`哈希函数`、`滚动哈希`、`KMP 算法`、`Boyer–Moore 算法`、`扩展 KMP`
>
> [力扣中文题面](https://leetcode.cn/problems/find-beautiful-indices-in-the-given-array-i/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-beautiful-indices-in-the-given-array-i/description/) · [源码文件](./3006%20Find%20Beautiful%20Indices%20in%20the%20Given%20Array%20I.js)

## 题目描述

<p>给你一个下标从 <strong>0</strong> 开始的字符串 <code>s</code> 、字符串 <code>a</code> 、字符串 <code>b</code> 和一个整数 <code>k</code> 。</p>

<p>如果下标 <code>i</code> 满足以下条件，则认为它是一个 <strong>美丽下标</strong>：</p>

<ul>
	<li><code>0 &lt;= i &lt;= s.length - a.length</code></li>
	<li><code>s[i..(i + a.length - 1)] == a</code></li>
	<li>存在下标 <code>j</code> 使得：
	<ul>
		<li><code>0 &lt;= j &lt;= s.length - b.length</code></li>
		<li><code>s[j..(j + b.length - 1)] == b</code></li>
		<li><code>|j - i| &lt;= k</code></li>
	</ul>
	</li>
</ul>

<p>以数组形式按<strong> 从小到大排序 </strong>返回美丽下标。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<strong>输入：</strong>s = "isawsquirrelnearmysquirrelhouseohmy", a = "my", b = "squirrel", k = 15
<strong>输出：</strong>[16,33]
<strong>解释：</strong>存在 2 个美丽下标：[16,33]。
- 下标 16 是美丽下标，因为 s[16..17] == "my" ，且存在下标 4 ，满足 s[4..11] == "squirrel" 且 |16 - 4| &lt;= 15 。
- 下标 33 是美丽下标，因为 s[33..34] == "my" ，且存在下标 18 ，满足 s[18..25] == "squirrel" 且 |33 - 18| &lt;= 15 。
因此返回 [16,33] 作为结果。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<strong>输入：</strong>s = "abcd", a = "a", b = "a", k = 4
<strong>输出：</strong>[0]
<strong>解释：</strong>存在 1 个美丽下标：[0]。
- 下标 0 是美丽下标，因为 s[0..0] == "a" ，且存在下标 0 ，满足 s[0..0] == "a" 且 |0 - 0| &lt;= 4 。
因此返回 [0] 作为结果。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= k &lt;= s.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= a.length, b.length &lt;= 10</code></li>
	<li><code>s</code>、<code>a</code>、和 <code>b</code> 只包含小写英文字母。</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> $|s| \le 10^5$，而 $|a|,|b| \le 10$，朴素在每个位置比较模式可行，但随后对出现位置两两判定 $|i-j| \le k$ 会达到平方级。
>
> 模式匹配可用 KMP 在线性时间内列出 $a$、 $b$ 的全部出现下标。两组下标均单调，对每个 $i$ 只需在 $b$ 的列表上推进指针，寻找距离不超过 $k$ 的最近 $j$。
>
> 代码先求前缀函数再搜索，随后用双指针扫描两份出现列表。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> $|s| \le 10^5$ and $|a|,|b| \le 10$, so finding occurrences is cheap, but pairing every $i$ with every $j$ is quadratic.
>
> KMP lists all starts of $a$ and $b$ in linear time. Both lists are sorted, so each $i$ only needs a advancing pointer on the $b$ list to find some $j$ with $|i-j| \le k$.
>
> The code builds prefix functions, searches, then walks the two occurrence lists with two pointers.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 s、a、b 与 k"]) --> A["用 KMP 分别求模式 a 与 b 在 s 中的有序起始下标表 posA、posB"]
    A --> B["双指针遍历 posA 中的每个下标 i"]
    B --> C["右移指针 j 直到 posB[j] ≥ posA[i] - k"]
    C --> D{"存在 j 使 abs(posA[i] - posB[j]) ≤ k?"}
    D -->|"是"| E["将 i 加入结果列表 ans"]
    D -->|"否"| F{"posA 遍历完?"}
    E --> F
    F -->|"否"| B
    F -->|"是"| Z(["返回 ans"])
```

## 代码实现 / Implementation

> 源码：[3006 Find Beautiful Indices in the Given Array I.js](./3006%20Find%20Beautiful%20Indices%20in%20the%20Given%20Array%20I.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-beautiful-indices-in-the-given-array-i/description/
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
- 题目来源：[力扣中文 #3006](https://leetcode.cn/problems/find-beautiful-indices-in-the-given-array-i/description/) · [LeetCode #3006](https://leetcode.com/problems/find-beautiful-indices-in-the-given-array-i/description/)。
