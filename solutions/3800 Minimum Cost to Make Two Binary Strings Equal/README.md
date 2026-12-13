# [3800. 使二进制字符串相等的最小成本 (Minimum Cost to Make Two Binary Strings Equal)](https://leetcode.cn/problems/minimum-cost-to-make-two-binary-strings-equal/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-cost-to-make-two-binary-strings-equal/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-cost-to-make-two-binary-strings-equal/description/) | 源码：[JavaScript](./3800%20Minimum%20Cost%20to%20Make%20Two%20Binary%20Strings%20Equal.js) · [Go](./3800%20Minimum%20Cost%20to%20Make%20Two%20Binary%20Strings%20Equal.go) · [Rust](./3800%20Minimum%20Cost%20to%20Make%20Two%20Binary%20Strings%20Equal.rs)

## 题目描述

<p>给你两个长度为 <code>n</code> 的二进制字符串 <code>s</code> 和 <code>t</code>，以及三个&nbsp;<strong>正整数</strong> <code>flipCost</code>、<code>swapCost</code> 和 <code>crossCost</code>。</p>

<p>你可以对字符串 <code>s</code> 和 <code>t</code> 应用以下操作任意次（顺序不限）：</p>

<ul>
	<li>选择任意下标&nbsp;<code>i</code>，翻转 <code>s[i]</code> 或 <code>t[i]</code>（将 <code>'0'</code> 变为 <code>'1'</code> 或将 <code>'1'</code> 变为 <code>'0'</code>）。此操作的成本为 <code>flipCost</code>。</li>
	<li>选择两个&nbsp;<strong>不同</strong>&nbsp;下标&nbsp;<code>i</code> 和 <code>j</code>，交换 <code>s[i]</code> 和 <code>s[j]</code> 或 <code>t[i]</code> 和 <code>t[j]</code>。此操作的成本为 <code>swapCost</code>。</li>
	<li>选择一个下标&nbsp;<code>i</code>，交换 <code>s[i]</code> 和 <code>t[i]</code>。此操作的成本为 <code>crossCost</code>。</li>
</ul>

<p>返回使字符串 <code>s</code> 和 <code>t</code> 相等所需的&nbsp;<strong>最小总成本</strong>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">s = "01000", t = "10111", flipCost = 10, swapCost = 2, crossCost = 2</span></p>

<p><strong>输出:</strong> <span class="example-io">16</span></p>

<p><strong>解释:</strong></p>

<p>我们可以执行以下操作：</p>

<ul>
	<li>交换 <code>s[0]</code> 和 <code>s[1]</code>（<code>swapCost = 2</code>）。操作后，<code>s = "10000"</code>，<code>t = "10111"</code>。</li>
	<li>交换 <code>s[2]</code> 和 <code>t[2]</code>（<code>crossCost = 2</code>）。操作后，<code>s = "10100"</code>，<code>t = "10011"</code>。</li>
	<li>交换 <code>s[2]</code> 和 <code>s[3]</code>（<code>swapCost = 2</code>）。操作后，<code>s = "10010"</code>，<code>t = "10011"</code>。</li>
	<li>翻转 <code>s[4]</code>（<code>flipCost = 10</code>）。操作后，<code>s = t = "10011"</code>。</li>
</ul>

<p>总成本为 <code>2 + 2 + 2 + 10 = 16</code>。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">s = "001", t = "110", flipCost = 2, swapCost = 100, crossCost = 100</span></p>

<p><strong>输出:</strong> <span class="example-io">6</span></p>

<p><strong>解释:</strong></p>

<p>翻转 <code>s</code> 的所有位即可使两个字符串相等，总成本为 <code>3 * flipCost = 3 * 2 = 6</code>。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">s = "1010", t = "1010", flipCost = 5, swapCost = 5, crossCost = 5</span></p>

<p><strong>输出:</strong> <span class="example-io">0</span></p>

<p><strong>解释:</strong></p>

<p>字符串已经相等，因此不需要任何操作。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == s.length == t.length</code></li>
	<li><code>1 &lt;= n &lt;= 10<sup>5</sup></code>​​​​​​​</li>
	<li><code>1 &lt;= flipCost, swapCost, crossCost &lt;= 10<sup>9</sup></code></li>
	<li><code>s</code> 和 <code>t</code> 仅由字符 <code>'0'</code> 和 <code>'1'</code> 组成。</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 使 $s$ 与 $t$ 相等，只需处理对应位不同的位置。 $n \le 10^5$，若按操作序列搜索，状态空间无法承受。
>
> 对应位相同则无需改动。不同位只有两类： $s[i]=\texttt{0}$ 而 $t[i]=\texttt{1}$，或相反。记二者数量为 $d_0,d_1$。
>
> 翻转可单独修正任一类；同串交换可把一类错位与另一类配对；跨串交换可改变两类数量之差。最优方案因此只在「全部翻转」「尽量配对再翻转余量」「先用跨串平衡再配对」之间取最小。
>
> 为此先统计两类错位个数，再按上述三种代价公式比较即可，无需模拟每一次操作。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Only positions where $s$ and $t$ differ need work. With $n \le 10^5$, searching operation sequences is infeasible.
>
> Matching bits can stay as they are. Mismatches fall into two types: $s[i]=\texttt{0}$ and $t[i]=\texttt{1}$, or the reverse. Let their counts be $d_0$ and $d_1$.
>
> A flip fixes any mismatch; an in-string swap pairs one type with the other; a cross swap changes the gap between the two counts. The optimum is therefore the cheapest among all-flips, pairing then flipping the leftover, and balancing with cross swaps before pairing.
>
> We count the two mismatch types and compare those three closed-form costs, without simulating individual operations.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入等长二进制串 s, t 与三种操作代价"]) --> A["扫描统计两类错位个数 d0(0→1) 与 d1(1→0)"]
    A --> B["计算策略一：全部单点翻转代价"]
    B --> C["计算策略二：先同串配对交换再翻转余量代价"]
    C --> D["计算策略三：先跨串平衡差值再配对交换代价"]
    D --> Z(["返回三种方案代价最小值"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3800 Minimum Cost to Make Two Binary Strings Equal.js](./3800%20Minimum%20Cost%20to%20Make%20Two%20Binary%20Strings%20Equal.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-cost-to-make-two-binary-strings-equal/description/
 */

/**
 * @param {string} s
 * @param {string} t
 * @param {number} flipCost
 * @param {number} swapCost
 * @param {number} crossCost
 * @return {number}
 */
function minimumCost(s, t, flipCost, swapCost, crossCost) {
    const diff = [
        0,
        0
    ];
    const n = s.length;
    for(let i = 0; i < n; i++){
        if (s[i] !== t[i]) {
            diff[s.charCodeAt(i) - 48]++;
        }
    }
    let ans = (diff[0] + diff[1]) * flipCost;
    const mx = Math.max(diff[0], diff[1]);
    const mn = Math.min(diff[0], diff[1]);
    ans = Math.min(ans, mn * swapCost + (mx - mn) * flipCost);
    const avg = mx + mn >> 1;
    ans = Math.min(ans, (avg - mn) * crossCost + avg * swapCost + (mx + mn - avg * 2) * flipCost);
    return ans;
}
```

### Go

> 源码：[3800 Minimum Cost to Make Two Binary Strings Equal.go](./3800%20Minimum%20Cost%20to%20Make%20Two%20Binary%20Strings%20Equal.go)

```go
// @desc see:https://leetcode.com/problems/minimum-cost-to-make-two-binary-strings-equal/description/

func minimumCost(s string, t string, flipCost int, swapCost int, crossCost int) int64 {
	var diff [2]int64
	n := len(s)
	for i := 0; i < n; i++ {
		if s[i] != t[i] {
			diff[s[i]-'0']++
		}
	}

	ans := (diff[0] + diff[1]) * int64(flipCost)

	mx := max(diff[0], diff[1])
	mn := min(diff[0], diff[1])
	ans = min(ans, mn*int64(swapCost)+(mx-mn)*int64(flipCost))

	avg := (mx + mn) / 2
	ans = min(ans, (avg-mn)*int64(crossCost)+avg*int64(swapCost)+(mx+mn-avg*2)*int64(flipCost))

	return ans
}
```

### Rust

> 源码：[3800 Minimum Cost to Make Two Binary Strings Equal.rs](./3800%20Minimum%20Cost%20to%20Make%20Two%20Binary%20Strings%20Equal.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-cost-to-make-two-binary-strings-equal/description/

impl Solution {
    pub fn minimum_cost(s: String, t: String, flip_cost: i32, swap_cost: i32, cross_cost: i32) -> i64 {
        let mut diff = [0i64; 2];
        for (a, b) in s.bytes().zip(t.bytes()) {
            if a != b {
                diff[(a - b'0') as usize] += 1;
            }
        }
        let (fc, sc, cc) = (flip_cost as i64, swap_cost as i64, cross_cost as i64);
        let mut ans = (diff[0] + diff[1]) * fc;
        let mx = diff[0].max(diff[1]);
        let mn = diff[0].min(diff[1]);
        ans = ans.min(mn * sc + (mx - mn) * fc);
        let avg = (mx + mn) / 2;
        ans = ans.min((avg - mn) * cc + avg * sc + (mx + mn - avg * 2) * fc);
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3800](https://leetcode.cn/problems/minimum-cost-to-make-two-binary-strings-equal/description/) · [LeetCode #3800](https://leetcode.com/problems/minimum-cost-to-make-two-binary-strings-equal/description/)。
