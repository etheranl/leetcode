# [3206. 交替组 I (Alternating Groups I)](https://leetcode.cn/problems/alternating-groups-i/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`滑动窗口`
>
> [力扣中文题面](https://leetcode.cn/problems/alternating-groups-i/description/) · [LeetCode 英文题面](https://leetcode.com/problems/alternating-groups-i/description/) | 源码：[JavaScript](./3206%20Alternating%20Groups%20I.js) · [Go](./3206%20Alternating%20Groups%20I.go) · [Rust](./3206%20Alternating%20Groups%20I.rs)

## 题目描述

<p>给你一个整数数组 <code>colors</code>&nbsp;，它表示一个由红色和蓝色瓷砖组成的环，第 <code>i</code>&nbsp;块瓷砖的颜色为&nbsp;<code>colors[i]</code>&nbsp;：</p>

<ul>
	<li><code>colors[i] == 0</code>&nbsp;表示第&nbsp;<code>i</code>&nbsp;块瓷砖的颜色是 <strong>红色</strong>&nbsp;。</li>
	<li><code>colors[i] == 1</code>&nbsp;表示第 <code>i</code>&nbsp;块瓷砖的颜色是 <strong>蓝色</strong>&nbsp;。</li>
</ul>

<p>环中连续 3 块瓷砖的颜色如果是 <strong>交替</strong>&nbsp;颜色（也就是说中间瓷砖的颜色与它<strong>&nbsp;左边</strong>&nbsp;和 <strong>右边</strong>&nbsp;的颜色都不同），那么它被称为一个 <strong>交替</strong>&nbsp;组。</p>

<p>请你返回 <strong>交替</strong>&nbsp;组的数目。</p>

<p><b>注意</b>&nbsp;，由于&nbsp;<code>colors</code>&nbsp;表示一个 <strong>环</strong>&nbsp;，<strong>第一块</strong>&nbsp;瓷砖和 <strong>最后一块</strong>&nbsp;瓷砖是相邻的。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>colors = [1,1,1]</span></p>

<p><span class="example-io"><b>输出：</b>0</span></p>

<p><strong>解释：</strong></p>

<p><img alt="" src="./images/image_2024-05-16_23-53-171.png" style="width: 150px; height: 150px; padding: 10px; background: #fff; border-radius: .5rem;" /></p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>colors = [0,1,0,0,1]</span></p>

<p><b>输出：</b>3</p>

<p><b>解释：</b></p>

<p><img alt="" src="./images/image_2024-05-16_23-47-491.png" style="width: 150px; height: 150px; padding: 10px; background: #fff; border-radius: .5rem;" /></p>

<p>交替组包括：</p>

<p><strong class="example"><img alt="" src="./images/image_2024-05-16_23-50-441.png" style="width: 150px; height: 150px; padding: 10px; background: #fff; border-radius: .5rem;" /></strong><img alt="" src="./images/image_2024-05-16_23-48-211.png" style="width: 150px; height: 150px; padding: 10px; background: #fff; border-radius: .5rem;" /><strong class="example"><img alt="" src="./images/image_2024-05-16_23-49-351.png" style="width: 150px; height: 150px; padding: 10px; background: #fff; border-radius: .5rem;" /></strong></p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>3 &lt;= colors.length &lt;= 100</code></li>
	<li><code>0 &lt;= colors[i] &lt;= 1</code></li>
</ul>

## 解题思路（中文）

### 方法一：一次遍历

> **思考**
>
> $n\le 100$ 且组长度固定为 $3$，枚举每个起点再检查三格是否交替即可。环上越界需要取模，写法略繁。
>
> 将环展开为长度 $2n$ 的线性扫描后，用 $\textit{cnt}$ 记录当前交替段长度，相邻同色则重置。仅当 $i\ge n$ 且 $\textit{cnt}\ge 3$ 时计入，从而每个原位置作为组的右端点恰好统计一次，额外空间 $O(1)$。

我们令 $k = 3$，表示交替组的长度为 $3$。

为了方便处理，我们可以将环展开成一个长度为 $2n$ 的数组，然后从左到右遍历这个数组，用一个变量 $\textit{cnt}$ 记录当前交替组的长度，如果遇到了相同的颜色，就将 $\textit{cnt}$ 重置为 $1$，否则将 $\textit{cnt}$ 加一。如果 $\textit{cnt} \ge k$，并且当前位置 $i$ 大于等于 $n$，那么就找到了一个交替组，答案加一。

遍历结束后，返回答案即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为数组 $\textit{colors}$ 的长度。

## Solution Explanation (English)

### Solution 1: Single Pass

> **Thinking**
>
> $n\le 100$ and the group length is fixed at $3$, so we could test every start for an alternating triple. The circular wrap needs modular indices and is a bit clumsy.
>
> Unrolling the ring to a $2n$ scan, $\textit{cnt}$ tracks the current alternating run and resets on equal neighbors. Count only when $i\ge n$ and $\textit{cnt}\ge 3$, so each original index is counted once as a group's right end, in $O(1)$ extra space.

We set $k = 3$, indicating that the length of the alternating group is $3$.

For convenience, we can unfold the ring into an array of length $2n$ and then traverse this array from left to right. We use a variable $\textit{cnt}$ to record the current length of the alternating group. If we encounter the same color, we reset $\textit{cnt}$ to $1$; otherwise, we increment $\textit{cnt}$. If $\textit{cnt} \ge k$ and the current position $i$ is greater than or equal to $n$, then we have found an alternating group, and we increment the answer by one.

After the traversal, we return the answer.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{colors}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入环状颜色数组 colors"]) --> A["设组长 k = 3, 展开环为 2n 线性扫描"]
    A --> B{"i 大于 0 且相邻同色?"}
    B -->|"是"| C["重置交替长度 cnt = 1"]
    B -->|"否"| D["累加交替长度 cnt += 1"]
    C --> E{"i ≥ n 且 cnt ≥ 3?"}
    D --> E
    E -->|"是"| F["合法交替组计数 ans += 1"]
    E -->|"否"| B
    F --> Z(["遍历结束返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3206 Alternating Groups I.js](./3206%20Alternating%20Groups%20I.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/alternating-groups-i/description/
 */

/**
 * @param {number[]} colors
 * @return {number}
 */
function numberOfAlternatingGroups(colors) {
    const k = 3;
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

> 源码：[3206 Alternating Groups I.go](./3206%20Alternating%20Groups%20I.go)

```go
// @desc see:https://leetcode.com/problems/alternating-groups-i/description/

func numberOfAlternatingGroups(colors []int) (ans int) {
	k := 3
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

> 源码：[3206 Alternating Groups I.rs](./3206%20Alternating%20Groups%20I.rs)

```rust
// @desc see:https://leetcode.com/problems/alternating-groups-i/description/

impl Solution {
    pub fn number_of_alternating_groups(colors: Vec<i32>) -> i32 {
        assert!(colors.len() > 2);

        let mut state = (colors[colors.len() - 2] << 1) | colors[colors.len() - 1];
        let mut result = 0;

        for color in colors {
            state = (state << 1) | color;
            result += i32::from(matches!(state & 0b_111, 0b_010 | 0b_101));
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3206](https://leetcode.cn/problems/alternating-groups-i/description/) · [LeetCode #3206](https://leetcode.com/problems/alternating-groups-i/description/)。
