# [2334. 元素值大于变化阈值的子数组 (Subarray With Elements Greater Than Varying Threshold)](https://leetcode.cn/problems/subarray-with-elements-greater-than-varying-threshold/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`栈`、`并查集`、`数组`、`单调栈`
>
> [力扣中文题面](https://leetcode.cn/problems/subarray-with-elements-greater-than-varying-threshold/description/) · [LeetCode 英文题面](https://leetcode.com/problems/subarray-with-elements-greater-than-varying-threshold/description/) | 源码：[JavaScript](./2334%20Subarray%20With%20Elements%20Greater%20Than%20Varying%20Threshold.js) · [Go](./2334%20Subarray%20With%20Elements%20Greater%20Than%20Varying%20Threshold.go) · [Rust](./2334%20Subarray%20With%20Elements%20Greater%20Than%20Varying%20Threshold.rs)

## 题目描述

<p>给你一个整数数组&nbsp;<code>nums</code>&nbsp;和一个整数&nbsp;<code>threshold</code>&nbsp;。</p>

<p>找到长度为 <code>k</code>&nbsp;的&nbsp;<code>nums</code>&nbsp;子数组，满足数组中&nbsp;<strong>每个</strong>&nbsp;元素都 <strong>大于</strong>&nbsp;<code>threshold / k</code>&nbsp;。</p>

<p>请你返回满足要求的 <strong>任意</strong>&nbsp;子数组的 <strong>大小</strong>&nbsp;。如果没有这样的子数组，返回&nbsp;<code>-1</code>&nbsp;。</p>

<p><strong>子数组</strong> 是数组中一段连续非空的元素序列。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><b>输入：</b>nums = [1,3,4,3,1], threshold = 6
<b>输出：</b>3
<b>解释：</b>子数组 [3,4,3] 大小为 3 ，每个元素都大于 6 / 3 = 2 。
注意这是唯一合法的子数组。
</pre>

<p><strong>示例 2：</strong></p>

<pre><b>输入：</b>nums = [6,5,6,5,8], threshold = 7
<b>输出：</b>1
<b>解释：</b>子数组 [8] 大小为 1 ，且 8 &gt; 7 / 1 = 7 。所以返回 1 。
注意子数组 [6,5] 大小为 2 ，每个元素都大于 7 / 2 = 3.5 。
类似的，子数组 [6,5,6] ，[6,5,6,5] ，[6,5,6,5,8] 都是符合条件的子数组。
所以返回 2, 3, 4 和 5 都可以。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i], threshold &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：并查集

> **思考**
>
> 需要一段长度为 $k$ 的子数组，其最小值大于 $\textit{threshold}/k$。 $n \le 10^5$，枚举区间并求最小值不可行。以某值为最小值的最长段，由其左右更小元素隔开。
>
> 从大到小加入元素并用并查集连通已加入的邻居。当前值 $v$ 恰为其所在块的最小值，块长为 $sz$ 时若 $v > \textit{threshold}/sz$ 则找到答案。

考虑**从大到小遍历**数组 $\textit{nums}$ 中的每个元素 $v$，用并查集来维护以 $v$ 作为子数组最小值的连通块。

遍历过程中：

$v$ 在数组 $\textit{nums}$ 中的下标为 $i$，若下标 $i-1$ 对应的元素遍历过，可以将 $i-1$ 与 $i$ 进行合并，同理，若下标 $i+1$ 对应的元素也遍历过了，将 $i$ 与 $i+1$ 合并。合并过程中更新连通块的大小。

$v$ 作为当前连通块的最小值，当前连通块的大小为 $\textit{size}[\textit{find}(i)]$，若 $v>\frac{\textit{threshold}}{\textit{size}[\textit{find}(i)]}$，说明找到了满足条件的子数组，返回 $\textit{true}$。

否则遍历结束，返回 $-1$。

时间复杂度 $O(n \log n)$。

相似题目：

- [1562. 查找大小为 M 的最新分组](https://github.com/doocs/leetcode/blob/main/solution/1500-1599/1562.Find%20Latest%20Group%20of%20Size%20M/README.md)

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> We need a subarray of length $k$ whose minimum exceeds $\textit{threshold}/k$. $n \le 10^5$, so scanning ranges is too slow. The longest span where a value is the minimum is bounded by nearer smaller elements.
>
> Insert values from large to small and union already-present neighbors. Then $v$ is the minimum of its component; if $v > \textit{threshold}/sz$ we are done.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums 与 threshold"]) --> A["将下标按 nums[i] 降序排序, 初始化并查集"]
    A --> B["依次取出元素 v 及其下标 i, 标记已激活"]
    B --> C["将 i 与左右已激活的邻居 i-1, i+1 合并连通块"]
    C --> D["获取当前连通块大小 sz"]
    D --> E{"v 大于 threshold / sz?"}
    E -->|"是"| F(["返回子数组长度 sz"])
    E -->|"否"| B
    B -->|"全部遍历无解"| Z(["返回 -1"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2334 Subarray With Elements Greater Than Varying Threshold.js](./2334%20Subarray%20With%20Elements%20Greater%20Than%20Varying%20Threshold.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/subarray-with-elements-greater-than-varying-threshold/description/
 */

/**
 * @param {number[]} nums
 * @param {number} threshold
 * @return {number}
 */
var validSubarraySize = function(nums, threshold) {
  const n = nums.length;
  const stack = [];
  const nextSmaller = new Array(n).fill(n);
  const prevSmaller = new Array(n).fill(-1);

  for (let i = 0; i < n; i++) {
    while (stack.length && nums[stack[stack.length - 1]] >= nums[i]) {
      nextSmaller[stack.pop()] = i;
    }
    if (stack.length) prevSmaller[i] = stack[stack.length - 1];
    stack.push(i);
  }

  for (let i = 0; i < n; i++) {
    const k = nextSmaller[i] - prevSmaller[i] - 1;
    if (k > 0 && nums[i] > threshold / k) {
      return k;
    }
  }

  return -1;
};
```

### Go

> 源码：[2334 Subarray With Elements Greater Than Varying Threshold.go](./2334%20Subarray%20With%20Elements%20Greater%20Than%20Varying%20Threshold.go)

```go
// @desc see:https://leetcode.com/problems/subarray-with-elements-greater-than-varying-threshold/description/

func validSubarraySize(nums []int, threshold int) int {
	n := len(nums)
	p := make([]int, n)
	size := make([]int, n)
	for i := range p {
		p[i] = i
		size[i] = 1
	}
	var find func(int) int
	find = func(x int) int {
		if p[x] != x {
			p[x] = find(p[x])
		}
		return p[x]
	}
	merge := func(a, b int) {
		pa, pb := find(a), find(b)
		if pa == pb {
			return
		}
		p[pa] = pb
		size[pb] += size[pa]
	}

	arr := make([][]int, n)
	for i, v := range nums {
		arr[i] = []int{v, i}
	}
	sort.Slice(arr, func(i, j int) bool {
		return arr[i][0] > arr[j][0]
	})
	vis := make([]bool, n)
	for _, e := range arr {
		v, i := e[0], e[1]
		if i > 0 && vis[i-1] {
			merge(i, i-1)
		}
		if i < n-1 && vis[i+1] {
			merge(i, i+1)
		}
		if v > threshold/size[find(i)] {
			return size[find(i)]
		}
		vis[i] = true
	}
	return -1
}
```

### Rust

> 源码：[2334 Subarray With Elements Greater Than Varying Threshold.rs](./2334%20Subarray%20With%20Elements%20Greater%20Than%20Varying%20Threshold.rs)

```rust
// @desc see:https://leetcode.com/problems/subarray-with-elements-greater-than-varying-threshold/description/

impl Solution {
    pub fn valid_subarray_size(nums: Vec<i32>, threshold: i32) -> i32 {
        0
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [tan-wei/leetcode-rust](https://github.com/tan-wei/leetcode-rust)。
- 题目来源：[力扣中文 #2334](https://leetcode.cn/problems/subarray-with-elements-greater-than-varying-threshold/description/) · [LeetCode #2334](https://leetcode.com/problems/subarray-with-elements-greater-than-varying-threshold/description/)。
