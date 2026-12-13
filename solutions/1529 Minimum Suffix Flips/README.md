# [1529. 最少的后缀翻转次数 (Minimum Suffix Flips)](https://leetcode.cn/problems/minimum-suffix-flips/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-suffix-flips/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-suffix-flips/description/) | 源码：[JavaScript](./1529%20Minimum%20Suffix%20Flips.js) · [Go](./1529%20Minimum%20Suffix%20Flips.go) · [Rust](./1529%20Minimum%20Suffix%20Flips.rs)

## 题目描述

<p>给你一个长度为 <code>n</code> 、下标从 <strong>0</strong> 开始的二进制字符串 <code>target</code> 。你自己有另一个长度为 <code>n</code> 的二进制字符串 <code>s</code> ，最初每一位上都是 0 。你想要让 <code>s</code> 和 <code>target</code> 相等。</p>

<p>在一步操作，你可以选择下标 <code>i</code>（<code>0 &lt;= i &lt; n</code>）并翻转在 <strong>闭区间</strong> <code>[i, n - 1]</code> 内的所有位。翻转意味着 <code>'0'</code> 变为 <code>'1'</code> ，而 <code>'1'</code> 变为 <code>'0'</code> 。</p>

<div class="original__bRMd">
<div>
<p>返回使<em> </em><code>s</code><em> </em>与<em> </em><code>target</code> 相等需要的最少翻转次数。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>target = "10111"
<strong>输出：</strong>3
<strong>解释：</strong>最初，s = "00000" 。
选择下标 i = 2: "00<em><strong>000</strong></em>" -&gt; "00<em><strong>111</strong></em>"
选择下标 i = 0: "<em><strong>00111</strong></em>" -&gt; "<em><strong>11000</strong></em>"
选择下标 i = 1: "1<em><strong>1000</strong></em>" -&gt; "1<em><strong>0111</strong></em>"
要达成目标，需要至少 3 次翻转。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>target = "101"
<strong>输出：</strong>3
<strong>解释：</strong>最初，s = "000" 。
选择下标 i = 0: "<em><strong>000</strong></em>" -&gt; "<em><strong>111</strong></em>"
选择下标 i = 1: "1<em><strong>11</strong></em>" -&gt; "1<em><strong>00</strong></em>"
选择下标 i = 2: "10<em><strong>0</strong></em>" -&gt; "10<em><strong>1</strong></em>"
要达成目标，需要至少 3 次翻转。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>target = "00000"
<strong>输出：</strong>0
<strong>解释：</strong>由于 s 已经等于目标，所以不需要任何操作
</pre>
</div>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == target.length</code></li>
	<li><code>1 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>target[i]</code> 为 <code>'0'</code> 或 <code>'1'</code></li>
</ul>

## 解题思路（中文）

### 方法一：贪心

> **思考**
>
> 操作是翻转某个后缀，要把全 $0$ 变成 $\textit{target}$。 $n\le 10^5$，不能对每个后缀模拟。当前缀已经与 $\textit{target}$ 一致时，下一次翻转只应发生在下一个与当前状态不同的位置。
>
> 从左到右扫描：翻转次数的奇偶决定该位当前值。若与 $\textit{target}[i]$ 不同，必须在 $i$ 处再翻一次后缀。这样每次翻转都修正在此之前无法改写的最左错误位，次数最少。

我们从左到右遍历字符串 $\textit{target}$，用变量 $\textit{ans}$ 记录翻转次数。 当遍历到下标 $i$ 时，如果当前的翻转次数 $\textit{ans}$ 的奇偶性与 $\textit{target}[i]$ 不同，则需要在下标 $i$ 处进行一次翻转操作，将 $\textit{ans}$ 加 $1$。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是字符串的长度。

## Solution Explanation (English)

### Solution 1: Greedy

> **Thinking**
>
> An operation flips a suffix; we must turn zeros into $\textit{target}$. $n\le 10^5$, so we cannot simulate every suffix. Once a prefix already matches, the next flip should start at the first later mismatch.
>
> Scan left to right: the parity of the flip count is the current bit. If it differs from $\textit{target}[i]$, we must flip the suffix at $i$. Each flip repairs the leftmost bit that earlier operations cannot change, so the count is minimal.

We traverse the string $\textit{target}$ from left to right, using a variable $\textit{ans}$ to record the number of flips. When we reach index $i$, if the parity of the current flip count $\textit{ans}$ is different from $\textit{target}[i]$, we need to perform a flip operation at index $i$ and increment $\textit{ans}$ by $1$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the string.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入目标串 target"]) --> A["初始化翻转次数 ans = 0"]
    A --> B["从左到右遍历每位字符 c"]
    B --> C{"当前有效位 ans % 2 ≠ int(c)?"}
    C -->|"是"| D["在此位翻转后缀，ans++"]
    C -->|"否"| E["无需翻转，继续下一位"]
    D --> E
    E --> B
    B --> Z(["遍历结束返回最少翻转次数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1529 Minimum Suffix Flips.js](./1529%20Minimum%20Suffix%20Flips.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-suffix-flips/description/
 */

/**
 * @param {string} target
 * @return {number}
 */
function minFlips(target) {
    let ans = 0;
    for (const c of target){
        if (ans % 2 !== +c) {
            ++ans;
        }
    }
    return ans;
}
```

### Go

> 源码：[1529 Minimum Suffix Flips.go](./1529%20Minimum%20Suffix%20Flips.go)

```go
// @desc see:https://leetcode.com/problems/minimum-suffix-flips/description/

func minFlips(target string) int {
	ans := 0
	for _, c := range target {
		v := int(c - '0')
		if ((ans & 1) ^ v) != 0 {
			ans++
		}
	}
	return ans
}
```

### Rust

> 源码：[1529 Minimum Suffix Flips.rs](./1529%20Minimum%20Suffix%20Flips.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-suffix-flips/description/

impl Solution {
    pub fn min_flips(target: String) -> i32 {
        let mut ans = 0;
        for c in target.chars() {
            let bit = (c as u8 - b'0') as i32;
            if ans % 2 != bit {
                ans += 1;
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1529](https://leetcode.cn/problems/minimum-suffix-flips/description/) · [LeetCode #1529](https://leetcode.com/problems/minimum-suffix-flips/description/)。
