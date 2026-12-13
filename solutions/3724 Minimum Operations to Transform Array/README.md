# [3724. 转换数组的最少操作次数 (Minimum Operations to Transform Array)](https://leetcode.cn/problems/minimum-operations-to-transform-array/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-operations-to-transform-array/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-operations-to-transform-array/description/) | 源码：[JavaScript](./3724%20Minimum%20Operations%20to%20Transform%20Array.js) · [Go](./3724%20Minimum%20Operations%20to%20Transform%20Array.go) · [Rust](./3724%20Minimum%20Operations%20to%20Transform%20Array.rs)

## 题目描述

<p>给你两个整数数组，第一个数组&nbsp;<code>nums1</code>&nbsp;长度为 <code>n</code>，以及第二个数组&nbsp;<code>nums2</code>&nbsp;长度为 <code>n + 1</code>。</p>

<p>你的目标是使用 <strong>最少&nbsp;</strong>的操作次数将 <code>nums1</code> 转换为 <code>nums2</code>。</p>

<p>你可以执行以下操作 <strong>任意&nbsp;</strong>次，每次选择一个下标&nbsp;<code>i</code>：</p>

<ul>
	<li>将 <code>nums1[i]</code> <strong>增加</strong>&nbsp;1。</li>
	<li>将 <code>nums1[i]</code> <strong>减少</strong>&nbsp;1。</li>
	<li>将 <code>nums1[i]</code> <strong>追加&nbsp;</strong>到数组的 <strong>末尾</strong>&nbsp;。</li>
</ul>

<p>返回将 <code>nums1</code> 转换为 <code>nums2</code> 所需的 <strong>最少&nbsp;</strong>操作次数。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">nums1 = [2,8], nums2 = [1,7,3]</span></p>

<p><strong>输出:</strong> <span class="example-io">4</span></p>

<p><strong>解释:</strong></p>

<table style="border: 1px solid black;">
	<thead>
		<tr>
			<th align="center" style="border: 1px solid black;">步骤</th>
			<th align="center" style="border: 1px solid black;"><code>i</code></th>
			<th align="center" style="border: 1px solid black;">操作</th>
			<th align="center" style="border: 1px solid black;"><code>nums1[i]</code></th>
			<th align="center" style="border: 1px solid black;">更新后的 <code>nums1</code></th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td align="center" style="border: 1px solid black;">1</td>
			<td align="center" style="border: 1px solid black;">0</td>
			<td align="center" style="border: 1px solid black;">追加</td>
			<td align="center" style="border: 1px solid black;">-</td>
			<td align="center" style="border: 1px solid black;">[2, 8, 2]</td>
		</tr>
		<tr>
			<td align="center" style="border: 1px solid black;">2</td>
			<td align="center" style="border: 1px solid black;">0</td>
			<td align="center" style="border: 1px solid black;">减少</td>
			<td align="center" style="border: 1px solid black;">减少到 1</td>
			<td align="center" style="border: 1px solid black;">[1, 8, 2]</td>
		</tr>
		<tr>
			<td align="center" style="border: 1px solid black;">3</td>
			<td align="center" style="border: 1px solid black;">1</td>
			<td align="center" style="border: 1px solid black;">减少</td>
			<td align="center" style="border: 1px solid black;">减少到 7</td>
			<td align="center" style="border: 1px solid black;">[1, 7, 2]</td>
		</tr>
		<tr>
			<td align="center" style="border: 1px solid black;">4</td>
			<td align="center" style="border: 1px solid black;">2</td>
			<td align="center" style="border: 1px solid black;">增加</td>
			<td align="center" style="border: 1px solid black;">增加到 3</td>
			<td align="center" style="border: 1px solid black;">[1, 7, 3]</td>
		</tr>
	</tbody>
</table>

<p>因此，经过 4 次操作后，<code>nums1</code> 转换为 <code>nums2</code>。</p>
</div>

<p><strong class="example">示例 2:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">nums1 = [1,3,6], nums2 = [2,4,5,3]</span></p>

<p><strong>输出:</strong> <span class="example-io">4</span></p>

<p><strong>解释:</strong></p>

<table style="border: 1px solid black;">
	<thead>
		<tr>
			<th align="center" style="border: 1px solid black;">步骤</th>
			<th align="center" style="border: 1px solid black;"><code>i</code></th>
			<th align="center" style="border: 1px solid black;">操作</th>
			<th align="center" style="border: 1px solid black;"><code>nums1[i]</code></th>
			<th align="center" style="border: 1px solid black;">更新后的 <code>nums1</code></th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td align="center" style="border: 1px solid black;">1</td>
			<td align="center" style="border: 1px solid black;">1</td>
			<td align="center" style="border: 1px solid black;">追加</td>
			<td align="center" style="border: 1px solid black;">-</td>
			<td align="center" style="border: 1px solid black;">[1, 3, 6, 3]</td>
		</tr>
		<tr>
			<td align="center" style="border: 1px solid black;">2</td>
			<td align="center" style="border: 1px solid black;">0</td>
			<td align="center" style="border: 1px solid black;">增加</td>
			<td align="center" style="border: 1px solid black;">增加到 2</td>
			<td align="center" style="border: 1px solid black;">[2, 3, 6, 3]</td>
		</tr>
		<tr>
			<td align="center" style="border: 1px solid black;">3</td>
			<td align="center" style="border: 1px solid black;">1</td>
			<td align="center" style="border: 1px solid black;">增加</td>
			<td align="center" style="border: 1px solid black;">增加到 4</td>
			<td align="center" style="border: 1px solid black;">[2, 4, 6, 3]</td>
		</tr>
		<tr>
			<td align="center" style="border: 1px solid black;">4</td>
			<td align="center" style="border: 1px solid black;">2</td>
			<td align="center" style="border: 1px solid black;">减少</td>
			<td align="center" style="border: 1px solid black;">减少到 5</td>
			<td align="center" style="border: 1px solid black;">[2, 4, 5, 3]</td>
		</tr>
	</tbody>
</table>

<p>因此，经过 4 次操作后，<code>nums1</code> 转换为 <code>nums2</code>。</p>
</div>

<p><strong class="example">示例 3:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">nums1 = [2], nums2 = [3,4]</span></p>

<p><strong>输出:</strong> <span class="example-io">3</span></p>

<p><strong>解释:</strong></p>

<table style="border: 1px solid black;">
	<thead>
		<tr>
			<th align="center" style="border: 1px solid black;">步骤</th>
			<th align="center" style="border: 1px solid black;"><code>i</code></th>
			<th align="center" style="border: 1px solid black;">操作</th>
			<th align="center" style="border: 1px solid black;"><code>nums1[i]</code></th>
			<th align="center" style="border: 1px solid black;">更新后的 <code>nums1</code></th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td align="center" style="border: 1px solid black;">1</td>
			<td align="center" style="border: 1px solid black;">0</td>
			<td align="center" style="border: 1px solid black;">增加</td>
			<td align="center" style="border: 1px solid black;">增加到 3</td>
			<td align="center" style="border: 1px solid black;">[3]</td>
		</tr>
		<tr>
			<td align="center" style="border: 1px solid black;">2</td>
			<td align="center" style="border: 1px solid black;">0</td>
			<td align="center" style="border: 1px solid black;">追加</td>
			<td align="center" style="border: 1px solid black;">-</td>
			<td align="center" style="border: 1px solid black;">[3, 3]</td>
		</tr>
		<tr>
			<td align="center" style="border: 1px solid black;">3</td>
			<td align="center" style="border: 1px solid black;">1</td>
			<td align="center" style="border: 1px solid black;">增加</td>
			<td align="center" style="border: 1px solid black;">增加到 4</td>
			<td align="center" style="border: 1px solid black;">[3, 4]</td>
		</tr>
	</tbody>
</table>

<p>因此，经过 3 次操作后，<code>nums1</code> 转换为 <code>nums2</code>。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= n == nums1.length &lt;= 10<sup>5</sup></code></li>
	<li><code>nums2.length == n + 1</code></li>
	<li><code>1 &lt;= nums1[i], nums2[i] &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：贪心

> **思考**
>
> 前 $n$ 个位置必须改到 $\textit{nums2}$ 的对应值，代价是绝对差之和；最后一个值只能通过「追加」产生，至少再花 $1$ 次。若某对 $(\textit{nums1}[i],\textit{nums2}[i])$ 的区间已经覆盖 $\textit{nums2}[n]$，追加时不必改值；否则还要把某一端改到它，取最近距离。

我们定义一个答案变量 $\textit{ans}$ 来记录最少操作次数，初始值为 $1$，表示将最后一个元素追加到数组末尾所需的操作次数。

然后我们遍历数组的前 $n$ 个元素，对于每一对对应的元素 $(\textit{nums1}[i], \textit{nums2}[i])$，我们计算它们之间的差值，并将其加入到 $\textit{ans}$ 中。

在遍历过程中，我们还需要检查 $\min(\textit{nums1}[i], \textit{nums2}[i]) \leq \textit{nums2}[n] \leq \max(\textit{nums1}[i], \textit{nums2}[i])$ 是否成立。如果成立，说明我们可以通过调整 $\textit{nums1}[i]$ 来直接达到 $\textit{nums2}[n]$，否则我们需要记录一个最小的差值 $d$，表示将某个元素调整到 $\textit{nums2}[n]$ 所需的最小操作次数。

最后，如果在遍历结束后没有找到满足条件的元素，我们需要将 $d$ 加入到 $\textit{ans}$ 中，表示我们需要额外的操作来调整某个元素到 $\textit{nums2}[n]$。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是数组的长度。

## Solution Explanation (English)

### Solution 1: Greedy

> **Thinking**
>
> The first $n$ positions must become the matching $\textit{nums2}$ values at a cost of absolute differences; the last value can only be created by an append, which costs at least $1$. If some pair $(\textit{nums1}[i],\textit{nums2}[i])$ already covers $\textit{nums2}[n]$, the append needs no extra change; otherwise we also move the nearer endpoint onto that last value.

We define an answer variable $\textit{ans}$ to record the minimum number of operations, with an initial value of $1$, representing the operation needed to append the last element to the end of the array.

Then we iterate through the first $n$ elements of the array. For each pair of corresponding elements $(\textit{nums1}[i], \textit{nums2}[i])$, we calculate their difference and add it to $\textit{ans}$.

During the iteration, we also need to check whether $\min(\textit{nums1}[i], \textit{nums2}[i]) \leq \textit{nums2}[n] \leq \max(\textit{nums1}[i], \textit{nums2}[i])$ holds. If it does, it means we can directly adjust $\textit{nums1}[i]$ to reach $\textit{nums2}[n]$. Otherwise, we need to record a minimum difference $d$, which represents the minimum number of operations required to adjust some element to $\textit{nums2}[n]$.

Finally, if no element satisfying the condition is found after the iteration, we need to add $d$ to $\textit{ans}$, indicating that we need extra operations to adjust some element to $\textit{nums2}[n]$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums1 与长为 n+1 的 nums2"]) --> A["初始化 ans=1（追加末位），最小额外距 d=INF"]
    A --> B{"遍历前 n 个位置 i?"}
    B -->|"是"| C["ans 累加 abs(nums1[i] - nums2[i])"]
    C --> D["算 nums2[n] 到区间 [min, max] 的距离更新 d"]
    D --> B
    B -->|"否"| E["ans 加上最小额外调整代价 d"]
    E --> Z(["返回最少操作次数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3724 Minimum Operations to Transform Array.js](./3724%20Minimum%20Operations%20to%20Transform%20Array.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-operations-to-transform-array/description/
 */

/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @return {number}
 */
function minOperations(nums1, nums2) {
    let ans = 1;
    const n = nums1.length;
    let ok = false;
    let d = 1 << 30;
    for(let i = 0; i < n; ++i){
        const x = Math.max(nums1[i], nums2[i]);
        const y = Math.min(nums1[i], nums2[i]);
        ans += x - y;
        d = Math.min(d, Math.abs(x - nums2[n]), Math.abs(y - nums2[n]));
        if (nums2[n] >= y && nums2[n] <= x) {
            ok = true;
        }
    }
    if (!ok) {
        ans += d;
    }
    return ans;
}
```

### Go

> 源码：[3724 Minimum Operations to Transform Array.go](./3724%20Minimum%20Operations%20to%20Transform%20Array.go)

```go
// @desc see:https://leetcode.com/problems/minimum-operations-to-transform-array/description/

func minOperations(nums1 []int, nums2 []int) int64 {
	var ans int64 = 1
	n := len(nums1)
	ok := false
	d := 1 << 30
	for i := 0; i < n; i++ {
		x := max(nums1[i], nums2[i])
		y := min(nums1[i], nums2[i])
		ans += int64(x - y)
		d = min(d, min(abs(x-nums2[n]), abs(y-nums2[n])))
		if nums2[n] >= y && nums2[n] <= x {
			ok = true
		}
	}
	if !ok {
		ans += int64(d)
	}
	return ans
}

func abs(x int) int {
	if x < 0 {
		return -x
	}
	return x
}
```

### Rust

> 源码：[3724 Minimum Operations to Transform Array.rs](./3724%20Minimum%20Operations%20to%20Transform%20Array.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-operations-to-transform-array/description/

impl Solution {
    pub fn min_operations(nums1: Vec<i32>, nums2: Vec<i32>) -> i64 {
        let mut ans = 1i64;
        let n = nums1.len();
        let last = nums2[n] as i64;
        let mut ok = false;
        let mut d = i64::MAX;

        for i in 0..n {
            let x = nums1[i].max(nums2[i]) as i64;
            let y = nums1[i].min(nums2[i]) as i64;
            ans += x - y;
            d = d.min((x - last).abs().min((y - last).abs()));
            if last >= y && last <= x {
                ok = true;
            }
        }
        if !ok {
            ans += d;
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3724](https://leetcode.cn/problems/minimum-operations-to-transform-array/description/) · [LeetCode #3724](https://leetcode.com/problems/minimum-operations-to-transform-array/description/)。
