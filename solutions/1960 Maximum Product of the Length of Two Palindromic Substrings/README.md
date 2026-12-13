# [1960. 两个回文子字符串长度的最大乘积 (Maximum Product of the Length of Two Palindromic Substrings)](https://leetcode.cn/problems/maximum-product-of-the-length-of-two-palindromic-substrings/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`双指针`、`字符串`、`Manacher 算法`、`哈希函数`、`滚动哈希`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-product-of-the-length-of-two-palindromic-substrings/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-product-of-the-length-of-two-palindromic-substrings/description/) | 源码：[JavaScript](./1960%20Maximum%20Product%20of%20the%20Length%20of%20Two%20Palindromic%20Substrings.js) · [Go](./1960%20Maximum%20Product%20of%20the%20Length%20of%20Two%20Palindromic%20Substrings.go) · [Rust](./1960%20Maximum%20Product%20of%20the%20Length%20of%20Two%20Palindromic%20Substrings.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong>&nbsp;开始的字符串&nbsp;<code>s</code>&nbsp;，你需要找到两个 <strong>不重叠</strong><strong>的回文&nbsp;</strong>子字符串，它们的长度都必须为 <strong>奇数</strong>&nbsp;，使得它们长度的乘积最大。</p>

<p>更正式地，你想要选择四个整数&nbsp;<code>i</code>&nbsp;，<code>j</code>&nbsp;，<code>k</code>&nbsp;，<code>l</code>&nbsp;，使得&nbsp;<code>0 &lt;= i &lt;= j &lt; k &lt;= l &lt; s.length</code>&nbsp;，且子字符串&nbsp;<code>s[i...j]</code> 和&nbsp;<code>s[k...l]</code>&nbsp;都是回文串且长度为奇数。<code>s[i...j]</code>&nbsp;表示下标从 <code>i</code>&nbsp;到 <code>j</code>&nbsp;且 <strong>包含</strong>&nbsp;两端下标的子字符串。</p>

<p>请你返回两个不重叠回文子字符串长度的 <strong>最大</strong>&nbsp;乘积。</p>

<p><strong>回文字符串</strong>&nbsp;指的是一个从前往后读和从后往前读一模一样的字符串。<strong>子字符串</strong>&nbsp;指的是一个字符串中一段连续字符。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>s = "ababbb"
<b>输出：</b>9
<b>解释：</b>子字符串 "aba" 和 "bbb" 为奇数长度的回文串。乘积为 3 * 3 = 9 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>s = "zaaaxbbby"
<b>输出：</b>9
<b>解释：</b>子字符串 "aaa" 和 "bbb" 为奇数长度的回文串。乘积为 3 * 3 = 9 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= s.length &lt;= 10<sup>5</sup></code></li>
	<li><code>s</code>&nbsp;只包含小写英文字母。</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 两个不相交的奇回文子串长度乘积最大。枚举分割点后再对两侧跑马拉车以外的平方算法会超时。
>
> 先用马拉车得到每个中心的最长奇回文半径，再推到「以 $i$ 为右端／左端的最长回文」。前缀取最大得到分割点左侧最长，后缀同理。
>
> 分割点枚举时左右最大值相乘即可。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> We want the maximum product of lengths of two disjoint odd palindromic substrings. Re-running a quadratic palindrome search on each split is too slow.
>
> Manacher yields the odd radius at every center. From those radii we derive the longest palindrome ending at or starting at each index, then prefix/suffix maxima for each split.
>
> The answer is the max product of the left prefix max and the right suffix max over all cuts.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s"]) --> A["Manacher 算法计算每个中心的最长奇回文半径 hlen[i]"]
    A --> B["由 hlen 扫描推导以 i 结尾的最长奇回文数组 leftMax[i]"]
    B --> C["同理推导以 i 开头的最长奇回文数组 rightMax[i]"]
    C --> D["对 leftMax 取前缀最大，rightMax 取后缀最大"]
    D --> E["枚举分割点 i，计算 max(leftMax[i] × rightMax[i+1])"]
    E --> Z(["返回两不相交奇回文长度的最大乘积"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1960 Maximum Product of the Length of Two Palindromic Substrings.js](./1960%20Maximum%20Product%20of%20the%20Length%20of%20Two%20Palindromic%20Substrings.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-product-of-the-length-of-two-palindromic-substrings/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
function maxProduct(s) {
    const n = s.length;
    const hlen = Array(n).fill(0);
    let center = 0;
    let right = 0;
    for(let i = 0; i < n; ++i){
        if (i < right) {
            hlen[i] = Math.min(right - i, hlen[2 * center - i]);
        }
        while(i - 1 - hlen[i] >= 0 && i + 1 + hlen[i] < n && s[i - 1 - hlen[i]] === s[i + 1 + hlen[i]]){
            ++hlen[i];
        }
        if (right < i + hlen[i]) {
            center = i;
            right = i + hlen[i];
        }
    }
    const prefix = Array(n).fill(0);
    const suffix = Array(n).fill(0);
    for(let i = 0; i < n; ++i){
        prefix[i + hlen[i]] = Math.max(prefix[i + hlen[i]], 2 * hlen[i] + 1);
        suffix[i - hlen[i]] = Math.max(suffix[i - hlen[i]], 2 * hlen[i] + 1);
    }
    for(let i = 1; i < n; ++i){
        prefix[n - i - 1] = Math.max(prefix[n - i - 1], prefix[n - i] - 2);
        suffix[i] = Math.max(suffix[i], suffix[i - 1] - 2);
    }
    for(let i = 1; i < n; ++i){
        prefix[i] = Math.max(prefix[i - 1], prefix[i]);
        suffix[n - i - 1] = Math.max(suffix[n - i - 1], suffix[n - i]);
    }
    let ans = 0;
    for(let i = 1; i < n; ++i){
        ans = Math.max(ans, prefix[i - 1] * suffix[i]);
    }
    return ans;
}
```

### Go

> 源码：[1960 Maximum Product of the Length of Two Palindromic Substrings.go](./1960%20Maximum%20Product%20of%20the%20Length%20of%20Two%20Palindromic%20Substrings.go)

```go
// @desc see:https://leetcode.com/problems/maximum-product-of-the-length-of-two-palindromic-substrings/description/

func maxProduct(s string) int64 {
	n := len(s)
	hlen := make([]int, n)
	center, right := 0, 0

	for i := 0; i < n; i++ {
		if i < right {
			mirror := 2*center - i
			if mirror >= 0 && mirror < n {
				hlen[i] = min(right-i, hlen[mirror])
			}
		}
		for i-1-hlen[i] >= 0 && i+1+hlen[i] < n && s[i-1-hlen[i]] == s[i+1+hlen[i]] {
			hlen[i]++
		}
		if i+hlen[i] > right {
			center = i
			right = i + hlen[i]
		}
	}

	prefix := make([]int, n)
	suffix := make([]int, n)

	for i := 0; i < n; i++ {
		r := i + hlen[i]
		if r < n {
			prefix[r] = max(prefix[r], 2*hlen[i]+1)
		}
		l := i - hlen[i]
		if l >= 0 {
			suffix[l] = max(suffix[l], 2*hlen[i]+1)
		}
	}

	for i := 1; i < n; i++ {
		if n-i-1 >= 0 {
			prefix[n-i-1] = max(prefix[n-i-1], prefix[n-i]-2)
		}
		suffix[i] = max(suffix[i], suffix[i-1]-2)
	}

	for i := 1; i < n; i++ {
		prefix[i] = max(prefix[i-1], prefix[i])
		suffix[n-i-1] = max(suffix[n-i], suffix[n-i-1])
	}

	var res int64
	for i := 1; i < n; i++ {
		prod := int64(prefix[i-1]) * int64(suffix[i])
		if prod > res {
			res = prod
		}
	}

	return res
}
```

### Rust

> 源码：[1960 Maximum Product of the Length of Two Palindromic Substrings.rs](./1960%20Maximum%20Product%20of%20the%20Length%20of%20Two%20Palindromic%20Substrings.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-product-of-the-length-of-two-palindromic-substrings/description/

impl Solution {
    pub fn max_product(s: String) -> i64 {
        0
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [tan-wei/leetcode-rust](https://github.com/tan-wei/leetcode-rust)。
- 题目来源：[力扣中文 #1960](https://leetcode.cn/problems/maximum-product-of-the-length-of-two-palindromic-substrings/description/) · [LeetCode #1960](https://leetcode.com/problems/maximum-product-of-the-length-of-two-palindromic-substrings/description/)。
