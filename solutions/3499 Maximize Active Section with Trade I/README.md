# [3499. 操作后最大活跃区段数 I (Maximize Active Section with Trade I)](https://leetcode.cn/problems/maximize-active-section-with-trade-i/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`字符串`、`枚举`
>
> [力扣中文题面](https://leetcode.cn/problems/maximize-active-section-with-trade-i/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximize-active-section-with-trade-i/description/) | 源码：[JavaScript](./3499%20Maximize%20Active%20Section%20with%20Trade%20I.js) · [Go](./3499%20Maximize%20Active%20Section%20with%20Trade%20I.go) · [Rust](./3499%20Maximize%20Active%20Section%20with%20Trade%20I.rs)

## 题目描述

<p>给你一个长度为 <code>n</code> 的二进制字符串 <code>s</code>，其中：</p>

<ul>
	<li><code>'1'</code> 表示一个 <strong>活跃</strong> 区段。</li>
	<li><code>'0'</code> 表示一个 <strong>非活跃</strong> 区段。</li>
</ul>

<p>你可以执行 <strong>最多一次操作</strong>&nbsp;来最大化 <code>s</code> 中的活跃区段数量。在一次操作中，你可以：</p>

<ul>
	<li>将一个被 <code>'0'</code> 包围的连续 <code>'1'</code> 区块转换为全 <code>'0'</code>。</li>
	<li>然后，将一个被 <code>'1'</code> 包围的连续 <code>'0'</code> 区块转换为全 <code>'1'</code>。</li>
</ul>

<p>返回在执行最优操作后，<code>s</code> 中的 <strong>最大</strong> 活跃区段数。</p>

<p><strong>注意：</strong>处理时需要在 <code>s</code> 的两侧加上 <code>'1'</code> ，即 <code>t = '1' + s + '1'</code>。这些加上的 <code>'1'</code> 不会影响最终的计数。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "01"</span></p>

<p><strong>输出：</strong> <span class="example-io">1</span></p>

<p><strong>解释：</strong></p>

<p>因为没有被 <code>'0'</code> 包围的 <code>'1'</code> 区块，因此无法进行有效操作。最大活跃区段数为 1。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "0100"</span></p>

<p><strong>输出：</strong> <span class="example-io">4</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>字符串 <code>"0100"</code> → 两端加上 <code>'1'</code>&nbsp;后得到&nbsp;<code>"101001"</code>&nbsp;。</li>
	<li>选择 <code>"0100"</code>，<code>"10<u><strong>1</strong></u>001"</code> → <code>"1<u><strong>0000</strong></u>1"</code> → <code>"1<u><strong>1111</strong></u>1"</code>&nbsp;。</li>
	<li>最终的字符串去掉两端的 <code>'1'</code>&nbsp;后为 <code>"1111"</code>&nbsp;。最大活跃区段数为 4。</li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "1000100"</span></p>

<p><strong>输出：</strong> <span class="example-io">7</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>字符串 <code>"1000100"</code> → 两端加上 <code>'1'</code>&nbsp;后得到 <code>"110001001"</code>&nbsp;。</li>
	<li>选择 <code>"000100"</code>，<code>"11000<u><strong>1</strong></u>001"</code> → <code>"11<u><strong>000000</strong></u>1"</code> → <code>"11<u><strong>111111</strong></u>1"</code>。</li>
	<li>最终的字符串去掉两端的 <code>'1'</code>&nbsp;后为 <code>"1111111"</code>。最大活跃区段数为 7。</li>
</ul>
</div>

<p><strong class="example">示例 4：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "01010"</span></p>

<p><strong>输出：</strong> <span class="example-io">4</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>字符串 <code>"01010"</code> → 两端加上 <code>'1'</code>&nbsp;后得到 <code>"1010101"</code>。</li>
	<li>选择 <code>"010"</code>，<code>"10<u><strong>1</strong></u>0101"</code> → <code>"1<u><strong>000</strong></u>101"</code> → <code>"1<u><strong>111</strong></u>101"</code>。</li>
	<li>最终的字符串去掉两端的 <code>'1'</code>&nbsp;后为 <code>"11110"</code>。最大活跃区段数为 4。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n == s.length &lt;= 10<sup>5</sup></code></li>
	<li><code>s[i]</code> 仅包含 <code>'0'</code> 或 <code>'1'</code></li>
</ul>

## 解题思路（中文）

### 方法一：贪心 + 双指针

> **思考**
>
> 一次交易把一段 $1$ 两侧的 $0$ 段一起翻成 $1$，收益是这两段 $0$ 的长度之和，再加原本所有 $1$。 $n\le 10^5$，按段扫描。
>
> 不相邻的两段 $0$ 无法被同一次交易合并，因此只需相邻的 $0$ 段对。
>
> 双指针切出 runs： $1$ 的长度直接累加；相邻两段 $0$ 用 $\textit{pre}+\textit{cur}$ 更新 $mx$。答案为 $1$ 的总数加 $mx$。

题目实际上等价于求字符串 $s$ 中，字符 `'1'` 的数量，再加上相邻两个连续的字符 `'0'` 串中 `'0'` 的最大数量。

因此，我们可以使用双指针来遍历字符串 $s$，用一个变量 $mx$ 来记录相邻两个连续的字符 `'0'` 串中 `'0'` 的最大数量。我们还需要一个变量 $\textit{pre}$ 来记录上一个连续的字符 `'0'` 串的数量。

每一次，我们统计当前连续相同字符的数量 $\textit{cnt}$，如果当前字符为 `'1'`，则将 $\textit{cnt}$ 加入到答案中；如果当前字符为 `'0'`，则将 $mx$ 更新为 $mx = \max(mx, \textit{pre} + \textit{cnt})$，并将 $\textit{pre}$ 更新为 $\textit{cnt}$。最后，我们将答案加上 $mx$ 即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1: Greedy + Two Pointers

> **Thinking**
>
> One trade flips the $0$-runs on both sides of a $1$-run to $1$. The gain is the sum of those two $0$-runs, plus every original $1$. $n\le 10^5$, so we scan runs.
>
> Non-adjacent $0$-runs cannot be merged by a single trade, so only neighboring $0$-pairs matter.
>
> Two pointers cut runs: $1$-runs add to the base answer; neighboring $0$-runs update $mx$ by $\textit{pre}+\textit{cur}$. The answer is the number of $1$s plus $mx$.

The problem is essentially equivalent to finding the number of `'1'` characters in the string $s$, plus the maximum number of `'0'` characters in two adjacent consecutive `'0'` segments.

Thus, we can use two pointers to traverse the string $s$. Use a variable $mx$ to record the maximum number of `'0'` characters in two adjacent consecutive `'0'` segments. We also need a variable $\textit{pre}$ to record the number of `'0'` characters in the previous consecutive `'0'` segment.

Each time, we count the number of consecutive identical characters $\textit{cnt}$. If the current character is `'1'`, add $\textit{cnt}$ to the answer. If the current character is `'0'`, update $mx$ as $mx = \max(mx, \textit{pre} + \textit{cnt})$, and update $\textit{pre}$ to $\textit{cnt}$. Finally, add $mx$ to the answer.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the string $s$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二进制串 s"]) --> A["双指针切分连续相同字符段，记上段 0 长 pre"]
    A --> B{"当前段字符?"}
    B -->|"字符 1"| C["将段长直接累加到基础活跃数 ans"]
    B -->|"字符 0"| D["用相邻两段 0 之和 pre+cur 更新最大增量 mx，刷新 pre=cur"]
    C --> A
    D --> A
    A -->|"扫描完成"| Z(["返回 ans + mx"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3499 Maximize Active Section with Trade I.js](./3499%20Maximize%20Active%20Section%20with%20Trade%20I.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximize-active-section-with-trade-i/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
function maxActiveSectionsAfterTrade(s) {
    let n = s.length;
    let [ans, mx] = [
        0,
        0
    ];
    let pre = Number.MIN_SAFE_INTEGER;
    for(let i = 0; i < n;){
        let j = i + 1;
        while(j < n && s[j] === s[i]){
            j++;
        }
        let cur = j - i;
        if (s[i] === '1') {
            ans += cur;
        } else {
            mx = Math.max(mx, pre + cur);
            pre = cur;
        }
        i = j;
    }
    ans += mx;
    return ans;
}
```

### Go

> 源码：[3499 Maximize Active Section with Trade I.go](./3499%20Maximize%20Active%20Section%20with%20Trade%20I.go)

```go
// @desc see:https://leetcode.com/problems/maximize-active-section-with-trade-i/description/

func maxActiveSectionsAfterTrade(s string) (ans int) {
	n := len(s)
	pre, mx := math.MinInt, 0

	for i := 0; i < n; {
		j := i + 1
		for j < n && s[j] == s[i] {
			j++
		}
		cur := j - i
		if s[i] == '1' {
			ans += cur
		} else {
			mx = max(mx, pre+cur)
			pre = cur
		}
		i = j
	}

	ans += mx
	return
}
```

### Rust

> 源码：[3499 Maximize Active Section with Trade I.rs](./3499%20Maximize%20Active%20Section%20with%20Trade%20I.rs)

```rust
// @desc see:https://leetcode.com/problems/maximize-active-section-with-trade-i/description/

impl Solution {
    pub fn max_active_sections_after_trade(s: String) -> i32 {
        let (ones_count, _, max_gain) = s.as_bytes().chunk_by(|left, right| left == right).fold(
            (0, i32::MIN, 0),
            |(ones_count, previous_zeros, max_gain), block| {
                let block_length = block.len() as i32;
                if block[0] == b'1' {
                    (ones_count + block_length, previous_zeros, max_gain)
                } else {
                    (
                        ones_count,
                        block_length,
                        max_gain.max(previous_zeros + block_length),
                    )
                }
            },
        );
        ones_count + max_gain
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3499](https://leetcode.cn/problems/maximize-active-section-with-trade-i/description/) · [LeetCode #3499](https://leetcode.com/problems/maximize-active-section-with-trade-i/description/)。
