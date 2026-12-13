# [564. 寻找最近的回文数 (Find the Closest Palindrome)](https://leetcode.cn/problems/find-the-closest-palindrome/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数学`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/find-the-closest-palindrome/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-the-closest-palindrome/description/) · [源码文件](./564%20Find%20the%20Closest%20Palindrome.js)

## 题目描述

<p>给定一个表示整数的字符串&nbsp;<code>n</code> ，返回与它最近的回文整数（不包括自身）。如果不止一个，返回较小的那个。</p>

<p>“最近的”定义为两个整数<strong>差的绝对值</strong>最小。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre>
<strong>输入:</strong> n = "123"
<strong>输出:</strong> "121"
</pre>

<p><strong>示例 2:</strong></p>

<pre>
<strong>输入:</strong> n = "1"
<strong>输出:</strong> "0"
<strong>解释:</strong> 0 和 2是最近的回文，但我们返回最小的，也就是 0。
</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= n.length &lt;= 18</code></li>
	<li><code>n</code>&nbsp;只由数字组成</li>
	<li><code>n</code>&nbsp;不含前导 0</li>
	<li><code>n</code>&nbsp;代表在&nbsp;<code>[1, 10<sup>18</sup>&nbsp;- 1]</code> 范围内的整数</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 要找与 $n$ 数值最接近且不等于 $n$ 的回文数。在附近枚举整数再判断回文，范围漫无边界。
>
> 最近回文只可能来自「镜像前半」及其 $\pm 1$，再加上位数变化的 $99\ldots9$ 与 $100\ldots001$。对前半加减一后按长度镜像，丢掉 $n$ 本身，再按距离、再按数值选取。候选只有常数个。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Find the closest palindrome, not equal to $n$. Scanning nearby integers has no clear bound.
>
> The nearest palindromes come from mirroring the prefix and that prefix $\pm 1$, plus the length-change sentinels $99\ldots9$ and $100\ldots001$. Mirror each candidate, drop $n$ itself, and pick by distance then by value. Only a constant number of candidates exist.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数字符串 n"]) --> A["加入边界候选 10^len+1 与 10^(len-1)-1"]
    A --> B["截取前半部分 prefix"]
    B --> C["对 prefix - 1, prefix, prefix + 1 按奇偶长度镜像"]
    C --> D["过滤掉原数值 n 本身"]
    D --> E["按与 n 差值最小、同距取较小值筛选"]
    E --> Z(["返回最近回文数字符串"])
```

## 代码实现 / Implementation

> 源码：[564 Find the Closest Palindrome.js](./564%20Find%20the%20Closest%20Palindrome.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-the-closest-palindrome/description/
 */

/**
 * @param {string} n
 * @return {string}
 */
var nearestPalindromic = function (n) {
  const len = n.length, num = BigInt(n);
  const candidates = new Set([10n ** BigInt(len) + 1n, 10n ** BigInt(len - 1) - 1n]);
  const prefix = BigInt(n.slice(0, (len + 1) >> 1));
  for (const delta of [-1n, 0n, 1n]) {
    const half = String(prefix + delta);
    candidates.add(BigInt(half + half.split('').reverse().join('').slice(len % 2)));
  }
  candidates.delete(num);
  const distance = (x) => (x > num ? x - num : num - x);
  let best = null;
  for (const candidate of candidates) {
    if (candidate < 0n) continue;
    if (best === null || distance(candidate) < distance(best) || (distance(candidate) === distance(best) && candidate < best)) best = candidate;
  }
  return String(best);
};
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #564](https://leetcode.cn/problems/find-the-closest-palindrome/description/) · [LeetCode #564](https://leetcode.com/problems/find-the-closest-palindrome/description/)。
