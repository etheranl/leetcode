# [3208. 交替组 II (Alternating Groups II)](https://leetcode.cn/problems/alternating-groups-ii/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`滑动窗口`
>
> [力扣中文题面](https://leetcode.cn/problems/alternating-groups-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/alternating-groups-ii/description/) | 源码：[JavaScript](./3208%20Alternating%20Groups%20II.js) · [Go](./3208%20Alternating%20Groups%20II.go) · [Rust](./3208%20Alternating%20Groups%20II.rs)

## 题目描述

<p>给你一个整数数组 <code>colors</code>&nbsp;和一个整数&nbsp;<code>k</code>&nbsp;，<code>colors</code>表示一个由红色和蓝色瓷砖组成的环，第 <code>i</code>&nbsp;块瓷砖的颜色为&nbsp;<code>colors[i]</code>&nbsp;：</p>

<ul>
	<li><code>colors[i] == 0</code>&nbsp;表示第&nbsp;<code>i</code>&nbsp;块瓷砖的颜色是 <strong>红色</strong>&nbsp;。</li>
	<li><code>colors[i] == 1</code>&nbsp;表示第 <code>i</code>&nbsp;块瓷砖的颜色是 <strong>蓝色</strong>&nbsp;。</li>
</ul>

<p>环中连续 <code>k</code>&nbsp;块瓷砖的颜色如果是 <strong>交替</strong>&nbsp;颜色（也就是说除了第一块和最后一块瓷砖以外，中间瓷砖的颜色与它<strong>&nbsp;左边</strong>&nbsp;和 <strong>右边</strong>&nbsp;的颜色都不同），那么它被称为一个 <strong>交替</strong>&nbsp;组。</p>

<p>请你返回 <strong>交替</strong>&nbsp;组的数目。</p>

<p><b>注意</b>&nbsp;，由于&nbsp;<code>colors</code>&nbsp;表示一个 <strong>环</strong>&nbsp;，<strong>第一块</strong>&nbsp;瓷砖和 <strong>最后一块</strong>&nbsp;瓷砖是相邻的。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>colors = [0,1,0,1,0], k = 3</span></p>

<p><span class="example-io"><b>输出：</b>3</span></p>

<p><strong>解释：</strong></p>

<p><img alt="" src="./images/screenshot-2024-05-28-183519.png" style="width: 150px; height: 150px; padding: 10px; background: #fff; border-radius: .5rem;" /></p>

<p>交替组包括：</p>

<p><strong class="example"><img alt="" src="./images/screenshot-2024-05-28-182448.png" style="width: 150px; height: 150px; padding: 10px; background: #fff; border-radius: .5rem;" /></strong><img alt="" src="./images/screenshot-2024-05-28-182844.png" style="width: 150px; height: 150px; padding: 10px; background: #fff; border-radius: .5rem;" /><strong class="example"><img alt="" src="./images/screenshot-2024-05-28-183057.png" style="width: 150px; height: 150px; padding: 10px; background: #fff; border-radius: .5rem;" /></strong></p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>colors = [0,1,0,0,1,0,1], k = 6</span></p>

<p><b>输出：</b>2</p>

<p><b>解释：</b></p>

<p><img alt="" src="./images/screenshot-2024-05-28-183907.png" style="width: 150px; height: 150px; padding: 10px; background: #fff; border-radius: .5rem;" /></p>

<p>交替组包括：</p>

<p><strong class="example"><img alt="" src="./images/screenshot-2024-05-28-184128.png" style="width: 150px; height: 150px; padding: 10px; background: #fff; border-radius: .5rem;" /></strong><img alt="" src="./images/screenshot-2024-05-28-184240.png" style="width: 150px; height: 150px; padding: 10px; background: #fff; border-radius: .5rem;" /></p>

<p><strong>示例 3：</strong></p>

<p><strong>输入：</strong>colors = [1,1,0,1], k = 4</p>

<p><strong>输出：</strong>0</p>

<p><strong>解释：</strong></p>

<p><img alt="" src="./images/screenshot-2024-05-28-184516.png" style="width: 150px; height: 150px; padding: 10px; background: #fff; border-radius: .5rem;" /></p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>3 &lt;= colors.length &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= colors[i] &lt;= 1</code></li>
	<li><code>3 &lt;= k &lt;= colors.length</code></li>
</ul>

## 解题思路（中文）

### 方法一：一次遍历

> **思考**
>
> 组长度变为给定的 $k$，且 $n\le 10^5$。若对每个起点再扫 $k$ 格，则时间达 $O(nk)$，无法接受。
>
> 与长度为 $3$ 时相同，交替性是一段连续性质：把环展开为 $2n$，维护当前交替段长度 $\textit{cnt}$，在 $i\ge n$ 且 $\textit{cnt}\ge k$ 时计数。每个右端点 $O(1)$ 判定，总时间线性。

我们可以将环展开成一个长度为 $2n$ 的数组，然后从左到右遍历这个数组，用一个变量 $\textit{cnt}$ 记录当前交替组的长度，如果遇到了相同的颜色，就将 $\textit{cnt}$ 重置为 $1$，否则将 $\textit{cnt}$ 加一。如果 $\textit{cnt} \ge k$，并且当前位置 $i$ 大于等于 $n$，那么就找到了一个交替组，答案加一。

遍历结束后，返回答案即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为数组 $\textit{colors}$ 的长度。

## Solution Explanation (English)

### Solution 1: Single Pass

> **Thinking**
>
> The group length is now a given $k$ and $n\le 10^5$. Checking $k$ cells at every start is $O(nk)$ and too slow.
>
> As in the length-$3$ case, alternation is a contiguous property: unroll the ring to $2n$, keep the current alternating run $\textit{cnt}$, and count when $i\ge n$ and $\textit{cnt}\ge k$. Each right end is $O(1)$, so the scan is linear.

We can unfold the ring into an array of length $2n$ and then traverse this array from left to right. We use a variable $\textit{cnt}$ to record the current length of the alternating group. If we encounter the same color, we reset $\textit{cnt}$ to $1$; otherwise, we increment $\textit{cnt}$. If $\textit{cnt} \ge k$ and the current position $i$ is greater than or equal to $n$, then we have found an alternating group, and we increment the answer by one.

After the traversal, we return the answer.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{colors}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入环状数组 colors 与组长 k"]) --> A["将环展开为 2n 线性遍历 (下标取模 n)"]
    A --> B{"相邻两格颜色相同?"}
    B -->|"是"| C["重置当前交替段长 cnt = 1"]
    B -->|"否"| D["延长当前交替段长 cnt += 1"]
    C --> E{"i ≥ n 且 cnt ≥ k?"}
    D --> E
    E -->|"是"| F["以 i 为右端的交替组有效, ans += 1"]
    E -->|"否"| B
    F --> Z(["遍历结束返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3208 Alternating Groups II.js](./3208%20Alternating%20Groups%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/alternating-groups-ii/description/
 */

/**
 * @param {number[]} colors
 * @param {number} k
 * @return {number}
 */
function numberOfAlternatingGroups(colors, k) {
    const n = colors.length;
    let [ans, cnt] = [
        0,
        0
    ];
    for(let i = 0; i < n << 1; ++i){
        if (i && colors[i % n] === colors[(i - 1) % n]) {
            cnt = 1;
        } else {
            ++cnt;
        }
        ans += i >= n && cnt >= k ? 1 : 0;
    }
    return ans;
}
```

### Go

> 源码：[3208 Alternating Groups II.go](./3208%20Alternating%20Groups%20II.go)

```go
// @desc see:https://leetcode.com/problems/alternating-groups-ii/description/

func numberOfAlternatingGroups(colors []int, k int) (ans int) {
	n := len(colors)
	cnt := 0
	for i := 0; i < n<<1; i++ {
		if i > 0 && colors[i%n] == colors[(i-1)%n] {
			cnt = 1
		} else {
			cnt++
		}
		if i >= n && cnt >= k {
			ans++
		}
	}
	return
}
```

### Rust

> 源码：[3208 Alternating Groups II.rs](./3208%20Alternating%20Groups%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/alternating-groups-ii/description/

impl Solution {
    pub fn number_of_alternating_groups(colors: Vec<i32>, k: i32) -> i32 {
        let k = k.cast_unsigned();
        let right = &colors[colors.len() - (k as usize - 1)..];
        let mut prev = 0;
        let mut length = 0;
        let mut result = 0;

        right.iter().chain(&colors).for_each(|&color| {
            if color == prev {
                length = 1;
            } else {
                length += 1;
                prev = color;
            }

            result += i32::from(length >= k);
        });

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3208](https://leetcode.cn/problems/alternating-groups-ii/description/) · [LeetCode #3208](https://leetcode.com/problems/alternating-groups-ii/description/)。
