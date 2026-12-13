# [1888. 使二进制字符串字符交替的最少反转次数 (Minimum Number of Flips to Make the Binary String Alternating)](https://leetcode.cn/problems/minimum-number-of-flips-to-make-the-binary-string-alternating/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`字符串`、`动态规划`、`滑动窗口`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-number-of-flips-to-make-the-binary-string-alternating/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-number-of-flips-to-make-the-binary-string-alternating/description/) | 源码：[JavaScript](./1888%20Minimum%20Number%20of%20Flips%20to%20Make%20the%20Binary%20String%20Alternating.js) · [Go](./1888%20Minimum%20Number%20of%20Flips%20to%20Make%20the%20Binary%20String%20Alternating.go) · [Rust](./1888%20Minimum%20Number%20of%20Flips%20to%20Make%20the%20Binary%20String%20Alternating.rs)

## 题目描述

<p>给你一个二进制字符串 <code>s</code> 。你可以按任意顺序执行以下两种操作任意次：</p>

<ul>
	<li><strong>类型 1 ：删除</strong> 字符串 <code>s</code> 的第一个字符并将它 <strong>添加</strong> 到字符串结尾。</li>
	<li><strong>类型 2 ：选择 </strong>字符串 <code>s</code> 中任意一个字符并将该字符 <strong>反转 </strong>，也就是如果值为 <code>'0'</code> ，则反转得到 <code>'1'</code> ，反之亦然。</li>
</ul>

<p>请你返回使 <code>s</code> 变成 <strong>交替</strong> 字符串的前提下， <strong>类型 2 </strong>的 <strong>最少</strong> 操作次数 。</p>

<p>我们称一个字符串是 <strong>交替</strong> 的，需要满足任意相邻字符都不同。</p>

<ul>
	<li>比方说，字符串 <code>"010"</code> 和 <code>"1010"</code> 都是交替的，但是字符串 <code>"0100"</code> 不是。</li>
</ul>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre><b>输入：</b>s = "111000"
<b>输出：</b>2
<b>解释：</b>执行第一种操作两次，得到 s = "100011" 。
然后对第三个和第六个字符执行第二种操作，得到 s = "10<strong>1</strong>01<strong>0</strong>" 。
</pre>

<p><strong>示例 2：</strong></p>

<pre><b>输入：</b>s = "010"
<b>输出：</b>0
<strong>解释：</strong>字符串已经是交替的。
</pre>

<p><strong>示例 3：</strong></p>

<pre><b>输入：</b>s = "1110"
<b>输出：</b>1
<b>解释：</b>对第二个字符执行第二种操作，得到 s = "1<strong>0</strong>10" 。
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 10<sup>5</sup></code></li>
	<li><code>s[i]</code> 要么是 <code>'0'</code> ，要么是 <code>'1'</code> 。</li>
</ul>

## 解题思路（中文）

### 方法一：滑动窗口

> **思考**
>
> 可把串看成环（类型 1 把首字符移到末尾），再翻转若干位变成交替串。枚举所有旋转再逐位比较为 $O(n^2)$， $n\le 10^5$ 不可行。
>
> 目标只有 $0101\ldots$ 与 $1010\ldots$ 两种，且二者代价互补。把 $s+s$ 上长为 $n$ 的窗口看作一次旋转，滑动时增减两端与目标的差异，取 $\min(\textit{cnt},n-\textit{cnt})$ 的最小值。

我们注意到，操作 $1$ 的作用实际上是让字符串成为一个环，而操作 $2$ 是使得环中的一段长度为 $n$ 的子串变成交替二进制串。

因此，我们只需要枚举每个长度为 $n$ 的子串，计算将其变成交替二进制串的代价，取最小值即可。

我们可以预先计算出字符串 $s$ 与两种交替二进制串的差异数量，记为 $\textit{cnt}$，则将 $s$ 变成第一种交替二进制串的代价为 $\textit{cnt}$，将 $s$ 变成第二种交替二进制串的代价为 $n - \textit{cnt}$。我们初始化 $\textit{ans} = \min(\textit{cnt}, n - \textit{cnt})$。

接下来，我们枚举每个长度为 $n$ 的子串，更新 $\textit{cnt}$ 的值。对于每个位置 $i$，我们将 $s[i]$ 从第一种交替二进制串的差异数量中减去，并将 $s[i]$ 加入到第二种交替二进制串的差异数量中。更新 $\textit{ans} = \min(\textit{ans}, \textit{cnt}, n - \textit{cnt})$。

最后返回 $\textit{ans}$ 即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是字符串的长度。

## Solution Explanation (English)

### Solution 1: Sliding Window

> **Thinking**
>
> Type 1 makes the string circular; type 2 flips bits to an alternating pattern. Comparing every rotation bit by bit is $O(n^2)$ and too slow for $n\le 10^5$.
>
> Only two targets exist, and their costs sum to $n$. A window of length $n$ on the circular string is one rotation; slide it while updating the mismatch count and keep $\min(\textit{cnt},n-\textit{cnt})$.

We notice that operation $1$ effectively turns the string into a cycle, and operation $2$ makes a substring of length $n$ within the cycle into an alternating binary string.

Therefore, we only need to enumerate each substring of length $n$, calculate the cost to make it an alternating binary string, and take the minimum.

We can pre-calculate the number of differences between string $s$ and the two types of alternating binary strings, denoted as $\textit{cnt}$. The cost to make $s$ into the first type of alternating binary string is $\textit{cnt}$, and the cost to make $s$ into the second type is $n - \textit{cnt}$. We initialize $\textit{ans} = \min(\textit{cnt}, n - \textit{cnt})$.

Next, we enumerate each substring of length $n$ and update the value of $\textit{cnt}$. For each position $i$, we subtract the difference of $s[i]$ from the first type of alternating binary string, and add the difference of $s[i]$ to the second type. We update $\textit{ans} = \min(\textit{ans}, \textit{cnt}, n - \textit{cnt})$.

Finally, return $\textit{ans}$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the string.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["统计原串与 '0101...' 错位数 cnt, ans = min(cnt, n-cnt)"]) --> A["在倍增串 s+s 上滑动长为 n 的窗口 i = 0..n-1"]
    A --> B["减去左端移出位 s[i] 的错配贡献"]
    B --> C["加上右端移入位 s[i+n] 的错配贡献"]
    C --> D["更新 ans = min(ans, cnt, n - cnt)"]
    D --> A
    A -->|"滑动完成"| Z(["返回最少反转次数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1888 Minimum Number of Flips to Make the Binary String Alternating.js](./1888%20Minimum%20Number%20of%20Flips%20to%20Make%20the%20Binary%20String%20Alternating.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-number-of-flips-to-make-the-binary-string-alternating/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
var minFlips = function (s) {
    const n = s.length;
    const target = '01';
    let cnt = 0;
    for (let i = 0; i < n; ++i) {
        if (s[i] !== target[i & 1]) {
            ++cnt;
        }
    }
    let ans = Math.min(cnt, n - cnt);
    for (let i = 0; i < n; ++i) {
        if (s[i] !== target[i & 1]) {
            --cnt;
        }
        if (s[i] !== target[(i + n) & 1]) {
            ++cnt;
        }
        ans = Math.min(ans, cnt, n - cnt);
    }
    return ans;
};
```

### Go

> 源码：[1888 Minimum Number of Flips to Make the Binary String Alternating.go](./1888%20Minimum%20Number%20of%20Flips%20to%20Make%20the%20Binary%20String%20Alternating.go)

```go
// @desc see:https://leetcode.com/problems/minimum-number-of-flips-to-make-the-binary-string-alternating/description/

func minFlips(s string) int {
	n := len(s)
	target := "01"
	cnt := 0
	for i := range s {
		if s[i] != target[i&1] {
			cnt++
		}
	}
	ans := min(cnt, n-cnt)
	for i := range s {
		if s[i] != target[i&1] {
			cnt--
		}
		if s[i] != target[(i+n)&1] {
			cnt++
		}
		ans = min(ans, min(cnt, n-cnt))
	}
	return ans
}
```

### Rust

> 源码：[1888 Minimum Number of Flips to Make the Binary String Alternating.rs](./1888%20Minimum%20Number%20of%20Flips%20to%20Make%20the%20Binary%20String%20Alternating.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-number-of-flips-to-make-the-binary-string-alternating/description/

impl Solution {
    pub fn min_flips(s: String) -> i32 {
        let n: usize = s.len();
        let bytes = s.as_bytes();
        let target = b"01";
        let mut cnt: i32 = 0;

        for i in 0..n {
            if bytes[i] != target[i & 1] {
                cnt += 1;
            }
        }

        let mut ans = cnt.min(n as i32 - cnt);

        for i in 0..n {
            if bytes[i] != target[i & 1] {
                cnt -= 1;
            }
            if bytes[i] != target[(i + n) & 1] {
                cnt += 1;
            }
            ans = ans.min(cnt).min(n as i32 - cnt);
        }

        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1888](https://leetcode.cn/problems/minimum-number-of-flips-to-make-the-binary-string-alternating/description/) · [LeetCode #1888](https://leetcode.com/problems/minimum-number-of-flips-to-make-the-binary-string-alternating/description/)。
