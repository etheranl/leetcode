# [3518. 最小回文排列 II (Smallest Palindromic Rearrangement II)](https://leetcode.cn/problems/smallest-palindromic-rearrangement-ii/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`哈希表`、`数学`、`字符串`、`组合数学`、`计数`
>
> [力扣中文题面](https://leetcode.cn/problems/smallest-palindromic-rearrangement-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/smallest-palindromic-rearrangement-ii/description/) · [源码文件](./3518%20Smallest%20Palindromic%20Rearrangement%20II.js)

## 题目描述

<p data-end="332" data-start="99">给你一个&nbsp;<strong>回文&nbsp;</strong>字符串 <code>s</code> 和一个整数 <code>k</code>。</p>

<p>返回 <code>s</code> 的按字典序排列的&nbsp;<strong>第 k 小&nbsp;</strong>回文排列。如果不存在&nbsp;<code>k</code> 个不同的回文排列，则返回空字符串。</p>

<p><strong>注意：</strong> 产生相同回文字符串的不同重排视为相同，仅计为一次。</p>

<p>如果一个字符串从前往后和从后往前读都相同，那么这个字符串是一个&nbsp;<strong>回文 </strong>字符串。</p>

<p><strong>排列&nbsp;</strong>是字符串中所有字符的重排。</p>

<p>如果字符串 <code>a</code> 按字典序小于字符串 <code>b</code>，则表示在第一个不同的位置，<code>a</code> 中的字符比 <code>b</code> 中的对应字符在字母表中更靠前。<br />
如果在前 <code>min(a.length, b.length)</code> 个字符中没有区别，则较短的字符串按字典序更小。</p>

<p>&nbsp;</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "abba", k = 2</span></p>

<p><strong>输出：</strong> <span class="example-io">"baab"</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li><code>"abba"</code> 的两个不同的回文排列是 <code>"abba"</code> 和 <code>"baab"</code>。</li>
	<li>按字典序，<code>"abba"</code> 位于 <code>"baab"</code> 之前。由于 <code>k = 2</code>，输出为 <code>"baab"</code>。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "aa", k = 2</span></p>

<p><strong>输出：</strong> <span class="example-io">""</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>仅有一个回文排列：<code>"aa"</code>。</li>
	<li>由于 <code>k = 2</code> 超过了可能的排列数，输出为空字符串。</li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "bacab", k = 1</span></p>

<p><strong>输出：</strong> <span class="example-io">"abcba"</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li><code>"bacab"</code> 的两个不同的回文排列是 <code>"abcba"</code> 和 <code>"bacab"</code>。</li>
	<li>按字典序，<code>"abcba"</code> 位于 <code>"bacab"</code> 之前。由于 <code>k = 1</code>，输出为 <code>"abcba"</code>。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 10<sup>4</sup></code></li>
	<li><code>s</code> 由小写英文字母组成。</li>
	<li>保证 <code>s</code> 是回文字符串。</li>
	<li><code>1 &lt;= k &lt;= 10<sup>6</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 上一题只求最小回文；此处要第 $k$ 个不同回文， $|s| \le 10^4$ 且 $k \le 10^6$，不能列出全部前半排列。
>
> 前半多重集的排列数可用组合数计算，超过 $k$ 时截断以免溢出。从左到右试填字母：若将该字母放在当前位置后后缀排列数不少于剩余名次，则选定；否则累减名次并换下一个字母。最后镜像并插入中心字符。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> The previous problem asked only for the smallest palindrome. Here we need the $k$-th distinct one, with $|s| \le 10^4$ and $k \le 10^6$, so listing every first-half permutation is impossible.
>
> The number of permutations of the remaining half-multiset is a product of binomial coefficients, capped above $k$. Try letters from left to right: keep a letter if the suffix still contains at least the remaining rank, otherwise subtract that count and try the next. Mirror the half and insert the middle character.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入回文串 s 与名次 k"]) --> A["统计前半多重集频次与中心字符"]
    A --> B["从左到右逐位试填最小可用字母"]
    B --> C["用组合数计算剩余后缀排列数并截断"]
    C --> D{"排列数 ≥ 剩余名次 k?"}
    D -->|"是"| E["确定当前字母并推进下一位"]
    D -->|"否"| F["k 减去排列数并尝试下个字母"]
    F --> C
    E --> Z(["镜像拼接返回第 k 小回文串"])
```

## 代码实现 / Implementation

> 源码：[3518 Smallest Palindromic Rearrangement II.js](./3518%20Smallest%20Palindromic%20Rearrangement%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/smallest-palindromic-rearrangement-ii/description/
 */

/**
 * @param {string} s
 * @param {number} k
 * @return {string}
 */
var smallestPalindrome = function (s, k) {
    const limit = 1000001;

    const countPermutations = counts => {
        let remaining = 0;
        for (const c of counts) {
            remaining += c;
        }
        let perms = 1;
        for (const count of counts) {
            if (count === 0) {
                continue;
            }
            const selected = Math.min(count, remaining - count);
            let combos = 1;
            for (let step = 1; step <= selected; ++step) {
                combos = Math.floor((combos * (remaining - step + 1)) / step);
                if (combos >= limit) {
                    combos = limit;
                    break;
                }
            }
            perms *= combos;
            if (perms >= limit) {
                return limit;
            }
            remaining -= count;
        }
        return perms;
    };

    const freq = new Array(26).fill(0);
    const n = s.length;
    for (let i = 0; i < n; ++i) {
        ++freq[s.charCodeAt(i) - 'a'.charCodeAt(0)];
    }
    let odd = 0;
    let mid = 26;
    for (let i = 0; i < 26; ++i) {
        if (freq[i] & 1) {
            ++odd;
            mid = i;
        }
    }
    if (odd > 1) {
        return '';
    }
    const half = new Array(26);
    let halfLen = 0;
    for (let i = 0; i < 26; ++i) {
        half[i] = Math.floor(freq[i] / 2);
        halfLen += half[i];
    }
    if (k > countPermutations(half)) {
        return '';
    }
    const pal = new Array(n);
    let rank = k;
    let pos = 0;
    for (let t = 0; t < halfLen; ++t) {
        for (let i = 0; i < 26; ++i) {
            if (half[i] === 0) {
                continue;
            }
            --half[i];
            const suffix = countPermutations(half);
            if (suffix >= rank) {
                pal[pos++] = String.fromCharCode('a'.charCodeAt(0) + i);
                break;
            }
            rank -= suffix;
            ++half[i];
        }
    }
    if (mid < 26) {
        pal[halfLen] = String.fromCharCode('a'.charCodeAt(0) + mid);
    }
    for (let i = 0; i < halfLen; ++i) {
        pal[n - 1 - i] = pal[i];
    }
    return pal.join('');
};
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3518](https://leetcode.cn/problems/smallest-palindromic-rearrangement-ii/description/) · [LeetCode #3518](https://leetcode.com/problems/smallest-palindromic-rearrangement-ii/description/)。
