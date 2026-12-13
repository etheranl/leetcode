# [2113. 查询删除和添加元素后的数组 (Elements in Array After Removing and Replacing Elements) 🔒](https://leetcode.cn/problems/elements-in-array-after-removing-and-replacing-elements/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`
>
> [力扣中文题面](https://leetcode.cn/problems/elements-in-array-after-removing-and-replacing-elements/description/) · [LeetCode 英文题面](https://leetcode.com/problems/elements-in-array-after-removing-and-replacing-elements/description/) | 源码：[JavaScript](./2113%20Elements%20in%20Array%20After%20Removing%20and%20Replacing%20Elements.js) · [Go](./2113%20Elements%20in%20Array%20After%20Removing%20and%20Replacing%20Elements.go) · [Rust](./2113%20Elements%20in%20Array%20After%20Removing%20and%20Replacing%20Elements.rs)

## 题目描述

<p>给你一个&nbsp;<strong>下标从 0 开始</strong>&nbsp;的数组&nbsp;<code>nums</code>。一开始，在第 <code>0</code> 分钟，数组没有变化。此后每过一分钟，数组的 <strong>最左边</strong> 的元素将被移除，直到数组为空。然后，每过一分钟，数组的 <strong>尾部</strong> 将添加一个元素，添加的顺序和删除的顺序相同，直到数组被复原。此后上述操作无限循环进行。</p>

<ul>
	<li>举个例子，如果 <code>nums = [0, 1, 2]</code>，那么数组将按如下流程变化：<code>[0,1,2] → [1,2] → [2] → [] → [0] → [0,1] → [0,1,2] → [1,2] → [2] → [] → [0] → [0,1] → [0,1,2] → ...</code></li>
</ul>

<p>然后给你一个长度为 <code>n</code> 的二维数组 <code>queries</code>，其中 <code>queries[j] = [time<sub>j</sub>, index<sub>j</sub>]</code>，表示第 <code>j</code> 个查询。第 <code>j</code> 个查询的答案定义如下：</p>

<ul>
	<li>如果在时刻&nbsp;<code>time<sub>j</sub></code>，<code>index<sub>j</sub> &lt; nums.length</code>，那么答案是此时的 <code>nums[index<sub>j</sub>]</code>；</li>
	<li>如果在时刻&nbsp;<code>time<sub>j</sub></code>，<code>index<sub>j</sub> &gt;= nums.length</code>，那么答案是 <code>-1</code>。</li>
</ul>

<p>请返回一个长度为 <code>n</code> 的整数数组 <code>ans</code>，其中 <code>ans[j]</code> 为第 <code>j</code> 个查询的答案。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre><strong>输入:</strong> nums = [0,1,2], queries = [[0,2],[2,0],[3,2],[5,0]]
<strong>输出:</strong> [2,2,-1,0]
<strong>解释:</strong>
第 0 分钟: [0,1,2] - 数组和 nums 相同。
第 1 分钟: [1,2]   - 最左侧元素 0 被移除。
第 2 分钟: [2]     - 最左侧元素 1 被移除。
第 3 分钟: []      - 最左侧元素 0 被移除。
第 4 分钟: [0]     - 0 被添加到数组尾部。
第 5 分钟: [0,1]   - 1 被添加到数组尾部。

在第 0 分钟, nums[2] 是 2。
在第 2 分钟, nums[0] 是 2。
在第 3 分钟, nums[2] 不存在。
在第 5 分钟, nums[0] 是 0。
</pre>

<p><strong>示例 2:</strong></p>

<pre><strong>输入:</strong> nums = [2], queries = [[0,0],[1,0],[2,0],[3,0]]
<strong>输出:</strong> [2,-1,2,-1]
第 0 分钟: [2] - 数组和 nums 相同。
第 1 分钟: []  - 最左侧元素 2 被移除。
第 2 分钟: [2] - 2 被添加到数组尾部。
第 3 分钟: []  - 最左侧元素 2 被移除。

在第 0 分钟, nums[0] 是 2。
在第 1 分钟, nums[0] 不存在。
在第 2 分钟, nums[0] 是 2。
在第 3 分钟, nums[0] 不存在。
</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 100</code></li>
	<li><code>0 &lt;= nums[i] &lt;= 100</code></li>
	<li><code>n == queries.length</code></li>
	<li><code>1 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>queries[j].length == 2</code></li>
	<li><code>0 &lt;= time<sub>j</sub> &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= index<sub>j</sub> &lt; nums.length</code></li>
</ul>

## 解题思路（中文）

### 方法一：直接计算

> **思考**
>
> 数组按周期 $2n$ 循环：前 $n$ 秒从左删除，后 $n$ 秒从左补回。查询可达 $10^5$，若对每个时刻真的改数组，总时间与空间都不可接受。
>
> $t\bmod 2n$ 后只需判断落在删除阶段还是补回阶段，再把询问下标映射回原数组。删除阶段剩余长度为 $n-t$，下标 $i$ 对应原位置 $i+t$；补回阶段长度为 $t-n$，下标 $i$ 对应 $\textit{nums}[i]$。
>
> 对每个询问按上述规则 $O(1)$ 取值，越界则填 $-1$。

我们先初始化一个数组 $\textit{ans}$，长度为 $m$，用于存储答案，初始化所有元素为 $-1$。

接下来遍历数组 $\textit{queries}$，对于每个查询，我们先获取当前查询的时间 $t$ 和索引 $i$，先将 $t$ 对 $2n$ 取模，然后判断 $t$ 和 $n$ 的关系：

- 如果 $t \lt n$，那么 $t$ 时刻的数组元素个数为 $n - t$，并且数组元素是原数组元素整体向左移动 $t$ 个位置后的结果，因此如果 $i \lt n - t$，答案为 $\textit{nums}[i + t]$；
- 如果 $t \gt n$，那么 $t$ 时刻的数组元素个数为 $t - n$，并且数组元素是原数组元素的前 $t - n$ 个元素，因此如果 $i \lt t - n$，答案为 $\textit{nums}[i]$。

最后返回数组 $\textit{ans}$ 即可。

时间复杂度 $O(m)$，空间复杂度 $O(1)$。其中 $m$ 为数组 $\textit{queries}$ 的长度。

## Solution Explanation (English)

### Solution 1: Direct Calculation

> **Thinking**
>
> The array repeats every $2n$ seconds: the first $n$ seconds delete from the left, the next $n$ restore from the left. Up to $10^5$ queries make materializing each timestamp impossible.
>
> After $t\bmod 2n$, we only distinguish the deleting half from the restoring half and map the query index back to $\textit{nums}$. While deleting, length is $n-t$ and index $i$ is original $i+t$; while restoring, length is $t-n$ and index $i$ is $\textit{nums}[i]$.
>
> Each query is answered in $O(1)$; out-of-range indices stay $-1$.

First, we initialize an array $\textit{ans}$ with length $m$ to store the answers, initializing all elements to $-1$.

Next, we iterate through the array $\textit{queries}$. For each query, we first obtain the current query time $t$ and index $i$. We then take $t$ modulo $2n$ and compare $t$ with $n$:

- If $t < n$, then the number of array elements at time $t$ is $n - t$, and the array elements are the result of the original array elements shifted left by $t$ positions. Therefore, if $i < n - t$, the answer is $\textit{nums}[i + t]$;
- If $t > n$, then the number of array elements at time $t$ is $t - n$, and the array elements are the first $t - n$ elements of the original array. Therefore, if $i < t - n$, the answer is $\textit{nums}[i]$.

Finally, return the array $\textit{ans}$.

The time complexity is $O(m)$, and the space complexity is $O(1)$, where $m$ is the length of the array $\textit{queries}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums (长 n) 与查询列表 queries"]) --> A["取查询 [t, i], 对周期取模 t = t mod (2 × n)"]
    A --> B{"t 小于 n (处于左删阶段)?"}
    B -->|"是"| C{"i 小于 n - t?"}
    C -->|"是"| D["记录 nums[i + t]"]
    C -->|"否"| E["越界, 记录 -1"]
    B -->|"否"| F{"i 小于 t - n (处于左补阶段)?"}
    F -->|"是"| G["记录 nums[i]"]
    F -->|"否"| E
    D --> Z(["返回查询结果数组 ans"])
    G --> Z
    E --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2113 Elements in Array After Removing and Replacing Elements.js](./2113%20Elements%20in%20Array%20After%20Removing%20and%20Replacing%20Elements.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/elements-in-array-after-removing-and-replacing-elements/description/
 */

function elementInNums(nums, queries) {
    const n = nums.length;
    const m = queries.length;
    const ans = Array(m).fill(-1);
    for(let j = 0; j < m; ++j){
        let [t, i] = queries[j];
        t %= 2 * n;
        if (t < n && i < n - t) {
            ans[j] = nums[i + t];
        } else if (t >= n && i < t - n) {
            ans[j] = nums[i];
        }
    }
    return ans;
}
```

### Go

> 源码：[2113 Elements in Array After Removing and Replacing Elements.go](./2113%20Elements%20in%20Array%20After%20Removing%20and%20Replacing%20Elements.go)

```go
// @desc see:https://leetcode.com/problems/elements-in-array-after-removing-and-replacing-elements/description/

func elementInNums(nums []int, queries [][]int) []int {
	n, m := len(nums), len(queries)
	ans := make([]int, m)
	for j, q := range queries {
		t, i := q[0], q[1]
		t %= (n * 2)
		ans[j] = -1
		if t < n && i < n-t {
			ans[j] = nums[i+t]
		} else if t > n && i < t-n {
			ans[j] = nums[i]
		}
	}
	return ans
}
```

### Rust

> 源码：[2113 Elements in Array After Removing and Replacing Elements.rs](./2113%20Elements%20in%20Array%20After%20Removing%20and%20Replacing%20Elements.rs)

```rust
// @desc see:https://leetcode.com/problems/elements-in-array-after-removing-and-replacing-elements/description/

impl Solution {
    pub fn element_in_nums(nums: Vec<i32>, queries: Vec<Vec<i32>>) -> Vec<i32> {
        let n = nums.len();
        let mut ans = Vec::with_capacity(queries.len());
        for q in &queries {
            let t = (q[0] as usize) % (n * 2);
            let i = q[1] as usize;
            if t < n && i < n - t {
                ans.push(nums[i + t]);
            } else if t > n && i < t - n {
                ans.push(nums[i]);
            } else {
                ans.push(-1);
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2113](https://leetcode.cn/problems/elements-in-array-after-removing-and-replacing-elements/description/) · [LeetCode #2113](https://leetcode.com/problems/elements-in-array-after-removing-and-replacing-elements/description/)。
