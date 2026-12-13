# [3922. 使二进制字符串连贯的最少翻转次数 (Minimum Flips to Make Binary String Coherent)](https://leetcode.cn/problems/minimum-flips-to-make-binary-string-coherent/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-flips-to-make-binary-string-coherent/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-flips-to-make-binary-string-coherent/description/) | 源码：[JavaScript](./3922%20Minimum%20Flips%20to%20Make%20Binary%20String%20Coherent.js) · [Go](./3922%20Minimum%20Flips%20to%20Make%20Binary%20String%20Coherent.go) · [Rust](./3922%20Minimum%20Flips%20to%20Make%20Binary%20String%20Coherent.rs)

## 题目描述

<p>给你一个二进制字符串 <code>s</code>。</p>

<p>如果一个字符串&nbsp;<strong>不&nbsp;</strong>包含 <code>"011"</code> 或 <code>"110"</code> 作为&nbsp;<strong><span data-keyword="subsequence-string">子序列</span></strong>，则认为该字符串是&nbsp;<strong>连贯的&nbsp;</strong>。</p>

<p>在一次操作中，你可以&nbsp;<strong>翻转&nbsp;</strong> <code>s</code> 中的任意字符（<code>'0'</code> 变为 <code>'1'</code>，或 <code>'1'</code> 变为 <code>'0'</code>）。</p>

<p>返回一个整数，表示使 <code>s</code> 连贯所需的&nbsp;<strong>最少&nbsp;</strong>操作次数。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "1010"</span></p>

<p><strong>输出：</strong> <span class="example-io">1</span></p>

<p><strong>解释：</strong></p>

<p>翻转 <code>s[0]</code> 得到 <code>"0010"</code>，它不包含 <code>"011"</code> 或 <code>"110"</code> 子序列。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "0110"</span></p>

<p><strong>输出：</strong> <span class="example-io">1</span></p>

<p><strong>解释：</strong></p>

<p>翻转 <code>s[1]</code> 得到 <code>"0010"</code>，移除了所有禁止的子序列 <code>"011"</code> 和 <code>"110"</code>。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "1000"</span></p>

<p><strong>输出：</strong> <span class="example-io">0</span></p>

<p><strong>解释：</strong></p>

<p>该字符串已经不包含 <code>"011"</code> 或 <code>"110"</code> 子序列，因此不需要翻转。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 10<sup>5</sup></code></li>
	<li><code>s[i]</code> 是 <code>'0'</code> 或 <code>'1'</code>。</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> $n\le 10^5$，不能枚举翻转集合。禁止子序列 `011` 与 `110`，意味着串中不能同时「先出现 $0$ 再出现两个 $1$」或「先出现两个 $1$ 再出现 $0$」的跨位置组合。
>
> 连贯串的形态因此非常受限：大致只能是全 $0$、全 $1$，或「若干 $1$ 后接若干 $0$」、以及避免两段 $1$ 被 $0$ 隔开的少数模式。最少翻转等于把原串改成某一种合法形态的汉明距离最小值。
>
> 仓库中该题尚无实现代码，思考止于「合法串形态有限、答案为到这些形态的最小修改次数」。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> $n\le 10^5$, so we cannot enumerate flip sets. Forbidding the subsequences `011` and `110` means the string cannot realize “a $0$ followed later by two $1$s” or “two $1$s followed later by a $0$”.
>
> Coherent strings are therefore highly restricted: all zeros, all ones, ones followed by zeros, and a few patterns that never split ones around a zero. The minimum number of flips is the smallest Hamming distance to one of those shapes.
>
> This directory has no implemented solution yet; the walkthrough stops at that classification.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二进制串 s"]) --> A["统计 0 的个数 cnt0 与 1 的个数 cnt1"]
    A --> B["计算首尾字符为 1 的个数 ends"]
    B --> C["全变 1 的翻转代价为 cnt0"]
    C --> D["仅留首尾 1 其余 1 变 0 代价为 cnt1 减 ends"]
    D --> Z(["取两者较小值作为最少翻转次数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3922 Minimum Flips to Make Binary String Coherent.js](./3922%20Minimum%20Flips%20to%20Make%20Binary%20String%20Coherent.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-flips-to-make-binary-string-coherent/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
var minFlips = function(s) {
  const n = s.length;
  let cnt0 = 0;
  for (let i = 0; i < n; i++) {
    if (s.charCodeAt(i) === 48) cnt0++;
  }
  const cnt1 = n - cnt0;
  const ends = (s.charCodeAt(0) === 49 ? 1 : 0) + (s.charCodeAt(n - 1) === 49 ? 1 : 0);
  return Math.min(cnt0, Math.max(cnt1 - 1, 0), Math.max(cnt1 - ends, 0));
};
```

### Go

> 源码：[3922 Minimum Flips to Make Binary String Coherent.go](./3922%20Minimum%20Flips%20to%20Make%20Binary%20String%20Coherent.go)

```go
// @desc see:https://leetcode.com/problems/minimum-flips-to-make-binary-string-coherent/description/

func minFlips(s string) int {
	n := len(s)
	cnt0 := 0
	for i := 0; i < n; i++ {
		if s[i] == '0' {
			cnt0++
		}
	}
	cnt1 := n - cnt0
	ends := 0
	if s[0] == '1' {
		ends++
	}
	if s[n-1] == '1' {
		ends++
	}
	ans := cnt0
	v1 := cnt1 - 1
	if v1 < 0 {
		v1 = 0
	}
	if v1 < ans {
		ans = v1
	}
	v2 := cnt1 - ends
	if v2 < 0 {
		v2 = 0
	}
	if v2 < ans {
		ans = v2
	}
	return ans
}
```

### Rust

> 源码：[3922 Minimum Flips to Make Binary String Coherent.rs](./3922%20Minimum%20Flips%20to%20Make%20Binary%20String%20Coherent.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-flips-to-make-binary-string-coherent/description/

impl Solution {
    pub fn min_flips(s: String) -> i32 {
        let bytes = s.as_bytes();
        let n = bytes.len();
        if n == 0 {
            return 0;
        }
        let cnt0 = bytes.iter().filter(|&&b| b == b'0').count() as i32;
        let cnt1 = n as i32 - cnt0;
        let ends = i32::from(bytes[0] == b'1') + i32::from(bytes[n - 1] == b'1');
        cnt0.min((cnt1 - 1).max(0)).min((cnt1 - ends).max(0))
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- 题目来源：[力扣中文 #3922](https://leetcode.cn/problems/minimum-flips-to-make-binary-string-coherent/description/) · [LeetCode #3922](https://leetcode.com/problems/minimum-flips-to-make-binary-string-coherent/description/)。
