# [1658. 将 x 减到 0 的最小操作数 (Minimum Operations to Reduce X to Zero)](https://leetcode.cn/problems/minimum-operations-to-reduce-x-to-zero/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`二分查找`、`前缀和`、`滑动窗口`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-operations-to-reduce-x-to-zero/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-operations-to-reduce-x-to-zero/description/) | 源码：[JavaScript](./1658%20Minimum%20Operations%20to%20Reduce%20X%20to%20Zero.js) · [Go](./1658%20Minimum%20Operations%20to%20Reduce%20X%20to%20Zero.go) · [Rust](./1658%20Minimum%20Operations%20to%20Reduce%20X%20to%20Zero.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code> 和一个整数 <code>x</code> 。每一次操作时，你应当移除数组 <code>nums</code> 最左边或最右边的元素，然后从 <code>x</code> 中减去该元素的值。请注意，需要 <strong>修改</strong> 数组以供接下来的操作使用。</p>

<p>如果可以将 <code>x</code> <strong>恰好</strong> 减到 <code>0</code> ，返回<strong> 最小操作数 </strong>；否则，返回 <code>-1</code> 。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,1,4,2,3], x = 5
<strong>输出：</strong>2
<strong>解释：</strong>最佳解决方案是移除后两个元素，将 x 减到 0 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [5,6,7,8,9], x = 4
<strong>输出：</strong>-1
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>nums = [3,2,20,1,1,3], x = 10
<strong>输出：</strong>5
<strong>解释：</strong>最佳解决方案是移除后三个元素和前两个元素（总共 5 次操作），将 x 减到 0 。
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 <= nums.length <= 10<sup>5</sup></code></li>
	<li><code>1 <= nums[i] <= 10<sup>4</sup></code></li>
	<li><code>1 <= x <= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：哈希表 + 前缀和

> **思考**
>
> 每次只能删左右端点，使删除之和为 $x$ 且次数最少，等价于中间留下和为 $\sum \textit{nums}-x$ 的最长子数组。 $n$ 达 $10^5$，需要线性查找该子数组。
>
> 前缀和哈希：记下和第一次出现的下标，当 $t-s$ 已出现则更新最长长度，答案为 $n$ 减该长度。

根据题目描述，我们需要移除数组 $\textit{nums}$ 左右两端的元素，使得移除的元素和等于 $x$，且移除的元素个数最少。我们可以将问题转化为：找到数组 $\textit{nums}$ 中最长的连续子数组，使得子数组的和 $s = \sum_{i=0}^{n} \textit{nums}[i] - x$。这样，我们就可以将问题转化为求解数组 $\textit{nums}$ 中和为 $s$ 的最长连续子数组的长度 $mx$，答案即为 $n - mx$。

我们初始化 $mx = -1$，然后使用哈希表 $\textit{vis}$ 来存储前缀和，键为前缀和，值为前缀和对应的下标。

遍历数组 $\textit{nums}$，对于当前元素 $\textit{nums}[i]$，计算前缀和 $t$，如果 $t$ 不在哈希表中，则将 $t$ 加入哈希表；如果 $t - s$ 在哈希表中，则更新 $mx = \max(mx, i - \textit{vis}[t - s])$。

最后，如果 $mx = -1$，则返回 $-1$，否则返回 $n - mx$。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Hash Table + Prefix Sum

> **Thinking**
>
> We may only drop endpoints so the removed sum equals $x$ in as few moves as possible — equivalently, keep the longest subarray whose sum is $\sum \textit{nums}-x$. $n$ is $10^5$, so that subarray must be found in linear time.
>
> A prefix-sum map stores the first index of each sum; when $t-s$ has been seen, update the longest length. The answer is $n$ minus that length.

According to the problem description, we need to remove elements from both ends of the array $\textit{nums}$ so that the sum of the removed elements equals $x$, and the number of removed elements is minimized. We can transform the problem into: find the longest consecutive subarray in the array $\textit{nums}$ such that the sum of the subarray $s = \sum_{i=0}^{n} \textit{nums}[i] - x$. In this way, we can transform the problem into finding the length $mx$ of the longest consecutive subarray in the array $\textit{nums}$ with a sum of $s$, and the answer is $n - mx$.

We initialize $mx = -1$, and then use a hash table $\textit{vis}$ to store the prefix sum, where the key is the prefix sum and the value is the index corresponding to the prefix sum.

Traverse the array $\textit{nums}$, for the current element $\textit{nums}[i]$, calculate the prefix sum $t$, if $t$ is not in the hash table, add $t$ to the hash table; if $t - s$ is in the hash table, update $mx = \max(mx, i - \textit{vis}[t - s])$.

Finally, if $mx = -1$, return $-1$, otherwise return $n - mx$.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums 与目标 x"]) --> A["转求目标子数组和 s = sum(nums) - x"]
    A --> B["哈希表 vis 存前缀和首次出现下标, 初值 (0, -1)"]
    B --> C["遍历累加前缀和 t"]
    C --> D["若 t 不在 vis 则记入, 并查 vis 含 t - s 否"]
    D --> E{"t - s 存在于 vis?"}
    E -->|"是"| F["更新最长子数组长度 mx = max(mx, i - vis[t-s])"]
    E -->|"否"| C
    F --> Z(["遍历结束返回 n - mx (无解 -1)"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1658 Minimum Operations to Reduce X to Zero.js](./1658%20Minimum%20Operations%20to%20Reduce%20X%20to%20Zero.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-operations-to-reduce-x-to-zero/description/
 */

/**
 * @param {number[]} nums
 * @param {number} x
 * @return {number}
 */
function minOperations(nums, x) {
    const s = nums.reduce((acc, cur)=>acc + cur, -x);
    const vis = new Map([
        [
            0,
            -1
        ]
    ]);
    let [mx, t] = [
        -1,
        0
    ];
    const n = nums.length;
    for(let i = 0; i < n; ++i){
        t += nums[i];
        if (!vis.has(t)) {
            vis.set(t, i);
        }
        if (vis.has(t - s)) {
            mx = Math.max(mx, i - vis.get(t - s));
        }
    }
    return ~mx ? n - mx : -1;
}
```

### Go

> 源码：[1658 Minimum Operations to Reduce X to Zero.go](./1658%20Minimum%20Operations%20to%20Reduce%20X%20to%20Zero.go)

```go
// @desc see:https://leetcode.com/problems/minimum-operations-to-reduce-x-to-zero/description/

func minOperations(nums []int, x int) int {
	s := -x
	for _, v := range nums {
		s += v
	}
	vis := map[int]int{0: -1}
	mx, t := -1, 0
	for i, v := range nums {
		t += v
		if _, ok := vis[t]; !ok {
			vis[t] = i
		}
		if j, ok := vis[t-s]; ok {
			mx = max(mx, i-j)
		}
	}
	if mx == -1 {
		return -1
	}
	return len(nums) - mx
}
```

### Rust

> 源码：[1658 Minimum Operations to Reduce X to Zero.rs](./1658%20Minimum%20Operations%20to%20Reduce%20X%20to%20Zero.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-operations-to-reduce-x-to-zero/description/

use std::collections::HashMap;

impl Solution {
    pub fn min_operations(nums: Vec<i32>, x: i32) -> i32 {
        let s = nums.iter().sum::<i32>() - x;
        let mut vis: HashMap<i32, i32> = HashMap::new();
        vis.insert(0, -1);
        let mut mx = -1;
        let mut t = 0;
        for (i, v) in nums.iter().enumerate() {
            t += v;
            if !vis.contains_key(&t) {
                vis.insert(t, i as i32);
            }
            if let Some(&j) = vis.get(&(t - s)) {
                mx = mx.max((i as i32) - j);
            }
        }
        if mx == -1 {
            -1
        } else {
            (nums.len() as i32) - mx
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1658](https://leetcode.cn/problems/minimum-operations-to-reduce-x-to-zero/description/) · [LeetCode #1658](https://leetcode.com/problems/minimum-operations-to-reduce-x-to-zero/description/)。
