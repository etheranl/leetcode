# [3637. 三段式数组 I (Trionic Array I)](https://leetcode.cn/problems/trionic-array-i/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`
>
> [力扣中文题面](https://leetcode.cn/problems/trionic-array-i/description/) · [LeetCode 英文题面](https://leetcode.com/problems/trionic-array-i/description/) | 源码：[JavaScript](./3637%20Trionic%20Array%20I.js) · [Go](./3637%20Trionic%20Array%20I.go) · [Rust](./3637%20Trionic%20Array%20I.rs)

## 题目描述

<p data-end="128" data-start="0">给你一个长度为 <code data-end="51" data-start="48">n</code> 的整数数组 <code data-end="37" data-start="31">nums</code>。</p>

<p data-end="128" data-start="0">如果存在索引 <code data-end="117" data-start="100">0 &lt; p &lt; q &lt; n − 1</code>，使得数组满足以下条件，则称其为 <strong data-end="76" data-start="65">三段式数组（trionic）</strong>：</p>

<ul>
	<li data-end="170" data-start="132"><code data-end="144" data-start="132">nums[0...p]</code>&nbsp;<strong>严格</strong> 递增，</li>
	<li data-end="211" data-start="173"><code data-end="185" data-start="173">nums[p...q]</code>&nbsp;<strong>严格</strong> 递减，</li>
	<li data-end="252" data-start="214"><code data-end="228" data-start="214">nums[q...n − 1]</code>&nbsp;<strong>严格</strong> 递增。</li>
</ul>

<p data-end="315" data-is-last-node="" data-is-only-node="" data-start="254">如果 <code data-end="277" data-start="271">nums</code> 是三段式数组，返回 <code data-end="267" data-start="261">true</code>；否则，返回 <code data-end="314" data-start="307">false</code>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">nums = [1,3,5,4,2,6]</span></p>

<p><strong>输出:</strong> <span class="example-io">true</span></p>

<p><strong>解释:</strong></p>

<p>选择 <code data-end="91" data-start="84">p = 2</code>, <code data-end="100" data-start="93">q = 4</code>：</p>

<ul>
	<li><code data-end="130" data-start="108">nums[0...2] = [1, 3, 5]</code> 严格递增&nbsp;(<code data-end="166" data-start="155">1 &lt; 3 &lt; 5</code>)。</li>
	<li><code data-end="197" data-start="175">nums[2...4] = [5, 4, 2]</code> 严格递减&nbsp;(<code data-end="233" data-start="222">5 &gt; 4 &gt; 2</code>)。</li>
	<li><code data-end="262" data-start="242">nums[4...5] = [2, 6]</code> 严格递增&nbsp;(<code data-end="294" data-start="287">2 &lt; 6</code>)。</li>
</ul>
</div>

<p><strong class="example">示例 2:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">nums = [2,1,3]</span></p>

<p><strong>输出:</strong> <span class="example-io">false</span></p>

<p><strong>解释:</strong></p>

<p>无法选出能使数组满足三段式要求的&nbsp;<code>p</code> 和 <code>q</code> 。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li data-end="41" data-start="26"><code data-end="39" data-start="26">3 &lt;= n &lt;= 100</code></li>
	<li data-end="70" data-start="44"><code data-end="70" data-start="44">-1000 &lt;= nums[i] &lt;= 1000</code></li>
</ul>

## 解题思路（中文）

### 方法一：一次遍历

> **思考**
>
> 三段式要求严格升、严格降、再严格升，三段均非空。分段检查比枚举两个峰谷更直接。
>
> 指针 $p$ 走完第一段上升，若停在起点则失败。 $q$ 接着走下降，若未移动或已到末尾则缺少中段或末段。
>
> 最后继续上升，必须恰好走到 $n-1$。一次遍历同时验证三段的存在性与严格性。

我们首先定义一个指针 $p$，初始时 $p = 0$，表示当前指向数组的第一个元素。我们将 $p$ 向右移动，直到找到第一个不满足严格递增的元素，即 $\textit{nums}[p] \geq \textit{nums}[p + 1]$。如果此时 $p = 0$，说明数组的前半部分没有严格递增的部分，因此直接返回 $\textit{false}$。

接下来，我们定义另一个指针 $q$，初始时 $q = p$，表示当前指向数组的第二个部分的第一个元素。我们将 $q$ 向右移动，直到找到第一个不满足严格递减的元素，即 $\textit{nums}[q] \leq \textit{nums}[q + 1]$。如果此时 $q = p$ 或者 $q = n - 1$，说明数组的第二部分没有严格递减的部分或者没有第三部分，因此直接返回 $\textit{false}$。

如果以上条件都满足，说明数组是三段式的，返回 $\textit{true}$。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是数组的长度。

## Solution Explanation (English)

### Solution 1: Single Pass

> **Thinking**
>
> A trionic array is a nonempty strict rise, a nonempty strict fall, and another nonempty strict rise. Walking the three segments is simpler than enumerating two turning points.
>
> Pointer $p$ consumes the first ascent; stopping at the start fails. $q$ then consumes the descent; no movement or finishing at the end means a missing middle or last segment.
>
> The final ascent must end exactly at $n-1$. One pass checks existence and strictness of all three parts.

We first define a pointer $p$, initially $p = 0$, pointing to the first element of the array. We move $p$ to the right until we find the first element that doesn't satisfy strict increasing order, i.e., $\textit{nums}[p] \geq \textit{nums}[p + 1]$. If $p = 0$ at this point, it means the first part of the array doesn't have a strictly increasing section, so we return $\textit{false}$ directly.

Next, we define another pointer $q$, initially $q = p$, pointing to the first element of the second part of the array. We move $q$ to the right until we find the first element that doesn't satisfy strict decreasing order, i.e., $\textit{nums}[q] \leq \textit{nums}[q + 1]$. If $q = p$ or $q = n - 1$ at this point, it means the second part of the array doesn't have a strictly decreasing section or there's no third part, so we return $\textit{false}$ directly.

If all the above conditions are satisfied, it means the array is trionic, and we return $\textit{true}$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["指针 p 从 0 向右走完第一段严格递增"]
    A --> B{"p == 0 未能递增?"}
    B -->|"是"| Z(["返回 false"])
    B -->|"否"| C["指针 q 从 p 向右走完第二段严格递减"]
    C --> D{"q == p 或 q == n - 1?"}
    D -->|"是"| Z
    D -->|"否"| E["继续推进 q 走完第三段严格递增"]
    E --> F(["检查 q 是否恰好到达 n - 1 并返回"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3637 Trionic Array I.js](./3637%20Trionic%20Array%20I.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/trionic-array-i/description/
 */

/**
 * @param {number[]} nums
 * @return {boolean}
 */
function isTrionic(nums) {
    const n = nums.length;
    let p = 0;
    while(p < n - 2 && nums[p] < nums[p + 1]){
        p++;
    }
    if (p === 0) {
        return false;
    }
    let q = p;
    while(q < n - 1 && nums[q] > nums[q + 1]){
        q++;
    }
    if (q === p || q === n - 1) {
        return false;
    }
    while(q < n - 1 && nums[q] < nums[q + 1]){
        q++;
    }
    return q === n - 1;
}
```

### Go

> 源码：[3637 Trionic Array I.go](./3637%20Trionic%20Array%20I.go)

```go
// @desc see:https://leetcode.com/problems/trionic-array-i/description/

func isTrionic(nums []int) bool {
	n := len(nums)
	p := 0
	for p < n-2 && nums[p] < nums[p+1] {
		p++
	}
	if p == 0 {
		return false
	}
	q := p
	for q < n-1 && nums[q] > nums[q+1] {
		q++
	}
	if q == p || q == n-1 {
		return false
	}
	for q < n-1 && nums[q] < nums[q+1] {
		q++
	}
	return q == n-1
}
```

### Rust

> 源码：[3637 Trionic Array I.rs](./3637%20Trionic%20Array%20I.rs)

```rust
// @desc see:https://leetcode.com/problems/trionic-array-i/description/

impl Solution {
    pub fn is_trionic(nums: Vec<i32>) -> bool {
        let n = nums.len();
        let mut p = 0usize;

        while p + 2 < n && nums[p] < nums[p + 1] {
            p += 1;
        }
        if p == 0 {
            return false;
        }

        let mut q = p;
        while q + 1 < n && nums[q] > nums[q + 1] {
            q += 1;
        }
        if q == p || q + 1 == n {
            return false;
        }

        while q + 1 < n && nums[q] < nums[q + 1] {
            q += 1;
        }

        q + 1 == n
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3637](https://leetcode.cn/problems/trionic-array-i/description/) · [LeetCode #3637](https://leetcode.com/problems/trionic-array-i/description/)。
