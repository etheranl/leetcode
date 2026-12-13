# [2565. 最少得分子序列 (Subsequence With the Minimum Score)](https://leetcode.cn/problems/subsequence-with-the-minimum-score/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`双指针`、`字符串`、`二分查找`
>
> [力扣中文题面](https://leetcode.cn/problems/subsequence-with-the-minimum-score/description/) · [LeetCode 英文题面](https://leetcode.com/problems/subsequence-with-the-minimum-score/description/) | 源码：[JavaScript](./2565%20Subsequence%20With%20the%20Minimum%20Score.js) · [Go](./2565%20Subsequence%20With%20the%20Minimum%20Score.go) · [Rust](./2565%20Subsequence%20With%20the%20Minimum%20Score.rs)

## 题目描述

<p>给你两个字符串&nbsp;<code>s</code> 和&nbsp;<code>t</code>&nbsp;。</p>

<p>你可以从字符串 <code>t</code>&nbsp;中删除任意数目的字符。</p>

<p>如果没有从字符串&nbsp;<code>t</code>&nbsp;中删除字符，那么得分为&nbsp;<code>0</code>&nbsp;，否则：</p>

<ul>
	<li>令&nbsp;<code>left</code>&nbsp;为删除字符中的最小下标。</li>
	<li>令&nbsp;<code>right</code>&nbsp;为删除字符中的最大下标。</li>
</ul>

<p>字符串的得分为&nbsp;<code>right - left + 1</code>&nbsp;。</p>

<p>请你返回使<em>&nbsp;</em><code>t</code><em> </em>成为<em>&nbsp;</em><code>s</code>&nbsp;子序列的最小得分。</p>

<p>一个字符串的 <strong>子序列</strong>&nbsp;是从原字符串中删除一些字符后（也可以一个也不删除），剩余字符不改变顺序得到的字符串。（比方说&nbsp;<code>"ace"</code> 是&nbsp;<code>"<strong><em>a</em></strong>b<strong><em>c</em></strong>d<strong><em>e</em></strong>"</code>&nbsp;的子序列，但是&nbsp;<code>"aec"</code>&nbsp;不是）。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>s = "abacaba", t = "bzaa"
<b>输出：</b>1
<b>解释：</b>这个例子中，我们删除下标 1 处的字符 "z" （下标从 0 开始）。
字符串 t 变为 "baa" ，它是字符串 "abacaba" 的子序列，得分为 1 - 1 + 1 = 1 。
1 是能得到的最小得分。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>s = "cde", t = "xyz"
<b>输出：</b>3
<b>解释：</b>这个例子中，我们将下标为 0， 1 和 2 处的字符 "x" ，"y" 和 "z" 删除（下标从 0 开始）。
字符串变成 "" ，它是字符串 "cde" 的子序列，得分为 2 - 0 + 1 = 3 。
3 是能得到的最小得分。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length, t.length &lt;= 10<sup>5</sup></code></li>
	<li><code>s</code> 和&nbsp;<code>t</code>&nbsp;都只包含小写英文字母。</li>
</ul>

<p>&nbsp;</p>

## 解题思路（中文）

### 方法一：前后缀预处理 + 二分查找

> **思考**
>
> 从 $t$ 中删一段 $[L,R]$（可为空或整串），使剩下的左右两段能作为 $s$ 的不相交子序列拼起来，最小化删除长度。枚举删段再匹配是平方级以上。
>
> 删除长度越大越容易成功，故对长度 $x$ 二分。 $f[j]$ 为贪心匹配 $t[0..j]$ 时用到的 $s$ 最左下标， $g[j]$ 为匹配 $t[j..]$ 时用到的 $s$ 最右下标。删掉 $[k,k+x)$ 后若 $f[k-1]<g[k+x]$，两段在 $s$ 上不重叠。

根据题目我们知道，删除字符的下标范围是 `[left, right]`，最优的做法一定是删除 `[left, right]` 范围内的所有字符。也就是说，我们要删除字符串 $t$ 中的一个子串，使得字符串 $t$ 的剩余前缀可以匹配字符串 $s$ 的前缀，字符串 $t$ 的剩余后缀可以匹配字符串 $s$ 的后缀，且字符串 $s$ 的前后缀不相交。注意，这里的匹配指的是子序列匹配。

因此，我们可以先预处理得到数组 $f$ 和 $g$，其中 $f[i]$ 表示字符串 $t$ 的前缀 $t[0,..i]$ 中，最少与字符串前 $[0,..f[i]]$ 个字符匹配；同理 $g[i]$ 表示字符串 $t$ 的后缀 $t[i,..n-1]$ 中，最多与字符串后 $[g[i],..n-1]$ 个字符匹配。

而删除字符的长度具备单调性，如果删除长度为 $x$ 的字符串后，满足条件，那么删除长度为 $x+1$ 的字符串也一定满足条件。因此，我们可以使用二分查找的方法，找到最小的满足条件的长度。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 为字符串 $t$ 的长度。

## Solution Explanation (English)

### Solution 1: Prefix and Suffix Preprocessing + Binary Search

> **Thinking**
>
> Delete one segment of $t$ (possibly empty or the whole string) so the leftover prefix and suffix are disjoint subsequences of $s$, and minimize the deleted length. Trying every segment is more than quadratic.
>
> Larger deletions only help, so binary-search the length $x$. $f[j]$ is the leftmost $s$ index used when matching $t[0..j]$; $g[j]$ is the rightmost index used for $t[j..]$. After deleting $[k,k+x)$, the two pieces are compatible iff $f[k-1]<g[k+x]$.

According to the problem, we know that the range of the index to delete characters is `[left, right]`. The optimal approach is to delete all characters within the range `[left, right]`. In other words, we need to delete a substring from string $t$, so that the remaining prefix of string $t$ can match the prefix of string $s$, and the remaining suffix of string $t$ can match the suffix of string $s$, and the prefix and suffix of string $s$ do not overlap. Note that the match here refers to subsequence matching.

Therefore, we can preprocess to get arrays $f$ and $g$, where $f[i]$ represents the minimum number of characters in the prefix $t[0,..i]$ of string $t$ that match the first $[0,..f[i]]$ characters of string $s$; similarly, $g[i]$ represents the maximum number of characters in the suffix $t[i,..n-1]$ of string $t$ that match the last $[g[i],..n-1]$ characters of string $s$.

The length of the deleted characters has monotonicity. If the condition is satisfied after deleting a string of length $x$, then the condition is definitely satisfied after deleting a string of length $x+1$. Therefore, we can use the method of binary search to find the smallest length that satisfies the condition.

The time complexity is $O(n \log n)$, and the space complexity is $O(n)$, where $n$ is the length of string $t$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s 与 t"]) --> A["倒序贪心匹配记录 t 后缀最右下标数组 g"]
    A --> B["初始化最小删除长度 ans = 首个匹配后缀起点"]
    B --> C["正序扫描 s 推进前缀匹配长度 left"]
    C --> D["右移指针 right 直至满足 g[right] 大于当前下标"]
    D --> E["以删除区间长度 right - left 更新最小值 ans"]
    E --> Z(["返回最少得分子序列删除长度 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2565 Subsequence With the Minimum Score.js](./2565%20Subsequence%20With%20the%20Minimum%20Score.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/subsequence-with-the-minimum-score/description/
 */

/**
 * @param {string} s
 * @param {string} t
 * @return {number}
 */
var minimumScore = function(s, t) {
  const m = s.length;
  const n = t.length;
  const g = new Int32Array(n + 1).fill(-1);
  g[n] = m;
  let right = n;
  for (let i = m - 1; i >= 0 && right > 0; i--) {
    if (s.charCodeAt(i) === t.charCodeAt(right - 1)) {
      right--;
      g[right] = i;
    }
  }
  let ans = right;
  if (ans === 0) return 0;

  let left = 0;
  let j = right;
  for (let i = 0; i < m && left < n; i++) {
    if (s.charCodeAt(i) === t.charCodeAt(left)) {
      while (j < n && g[j] <= i) j++;
      const score = j - left - 1;
      if (score < ans) ans = score;
      left++;
    }
  }
  return Math.max(0, ans);
};
```

### Go

> 源码：[2565 Subsequence With the Minimum Score.go](./2565%20Subsequence%20With%20the%20Minimum%20Score.go)

```go
// @desc see:https://leetcode.com/problems/subsequence-with-the-minimum-score/description/

func minimumScore(s string, t string) int {
	m, n := len(s), len(t)
	f := make([]int, n)
	g := make([]int, n)
	for i := range f {
		f[i] = 1 << 30
		g[i] = -1
	}
	for i, j := 0, 0; i < m && j < n; i++ {
		if s[i] == t[j] {
			f[j] = i
			j++
		}
	}
	for i, j := m-1, n-1; i >= 0 && j >= 0; i-- {
		if s[i] == t[j] {
			g[j] = i
			j--
		}
	}
	return sort.Search(n+1, func(x int) bool {
		for k := 0; k < n; k++ {
			i, j := k-1, k+x
			l, r := -1, m+1
			if i >= 0 {
				l = f[i]
			}
			if j < n {
				r = g[j]
			}
			if l < r {
				return true
			}
		}
		return false
	})
}
```

### Rust

> 源码：[2565 Subsequence With the Minimum Score.rs](./2565%20Subsequence%20With%20the%20Minimum%20Score.rs)

```rust
// @desc see:https://leetcode.com/problems/subsequence-with-the-minimum-score/description/

impl Solution {
    pub fn minimum_score(s: String, t: String) -> i32 {
        0
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [tan-wei/leetcode-rust](https://github.com/tan-wei/leetcode-rust)。
- 题目来源：[力扣中文 #2565](https://leetcode.cn/problems/subsequence-with-the-minimum-score/description/) · [LeetCode #2565](https://leetcode.com/problems/subsequence-with-the-minimum-score/description/)。
