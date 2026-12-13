# [2829. k-avoiding 数组的最小总和 (Determine the Minimum Sum of a k-avoiding Array)](https://leetcode.cn/problems/determine-the-minimum-sum-of-a-k-avoiding-array/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/determine-the-minimum-sum-of-a-k-avoiding-array/description/) · [LeetCode 英文题面](https://leetcode.com/problems/determine-the-minimum-sum-of-a-k-avoiding-array/description/) | 源码：[JavaScript](./2829%20Determine%20the%20Minimum%20Sum%20of%20a%20k-avoiding%20Array.js) · [Go](./2829%20Determine%20the%20Minimum%20Sum%20of%20a%20k-avoiding%20Array.go) · [Rust](./2829%20Determine%20the%20Minimum%20Sum%20of%20a%20k-avoiding%20Array.rs)

## 题目描述

<p>给你两个整数 <code>n</code> 和 <code>k</code> 。</p>

<p>对于一个由 <strong>不同</strong> 正整数组成的数组，如果其中不存在任何求和等于 k 的不同元素对，则称其为 <strong>k-avoiding</strong> 数组。</p>

<p>返回长度为 <code>n</code> 的 <strong>k-avoiding</strong> 数组的可能的最小总和。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<strong>输入：</strong>n = 5, k = 4
<strong>输出：</strong>18
<strong>解释：</strong>设若 k-avoiding 数组为 [1,2,4,5,6] ，其元素总和为 18 。
可以证明不存在总和小于 18 的 k-avoiding 数组。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<strong>输入：</strong>n = 2, k = 6
<strong>输出：</strong>3
<strong>解释：</strong>可以构造数组 [1,2] ，其元素总和为 3 。
可以证明不存在总和小于 3 的 k-avoiding 数组。 
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n, k &lt;= 50</code></li>
</ul>

## 解题思路（中文）

### 方法一：贪心 + 模拟

> **思考**
>
> 数组由 $n$ 个不同正整数构成，且不能同时包含和为 $k$ 的一对，要求和最小。从 $1$ 起贪心选取尚未被禁止的数，并立刻将搭档 $k-i$ 标为不可用，从而始终取当前最小可行值。

我们从正整数 $i = 1$ 开始，依次判断 $i$ 是否可以加入数组中，如果可以加入，则将 $i$ 加入数组中，累加到答案中，然后将 $k - i$ 置为已访问，表示 $k-i$ 不能加入数组中。循环直到数组长度为 $n$。

时间复杂度 $O(n + k)$，空间复杂度 $O(n + k)$。其中 $n$ 为数组长度。

## Solution Explanation (English)

### Solution 1: Greedy + Simulation

> **Thinking**
>
> We need $n$ distinct positive integers with no pair summing to $k$, and the sum should be minimal. Starting from $1$, take the next unused value and immediately forbid its partner $k-i$, so each choice is the smallest still allowed.

Starting from the positive integer $i = 1$, we sequentially determine if $i$ can be added to the array. If it can be added, we add $i$ to the array, accumulate it to the answer, and then mark $k - i$ as visited, indicating that $k-i$ cannot be added to the array. We continue this process until the array's length reaches $n$.

The time complexity is $O(n + k)$, and the space complexity is $O(n + k)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 n 与 k"]) --> A["初始化总和 s = 0，候选数 i = 1，禁用数组 vis"]
    A --> B{"已选数量不足 n?"}
    B -->|"是"| C["跳过 vis[i] 为 true 的数找到可用 i"]
    C --> D["若 k ≥ i 则标记 vis[k - i] = true"]
    D --> E["累加 s += i 并使 i 加 1"]
    E --> B
    B -->|"否"| Z(["返回最小总和 s"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2829 Determine the Minimum Sum of a k-avoiding Array.js](./2829%20Determine%20the%20Minimum%20Sum%20of%20a%20k-avoiding%20Array.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/determine-the-minimum-sum-of-a-k-avoiding-array/description/
 */

/**
 * @param {number} n
 * @param {number} k
 * @return {number}
 */
function minimumSum(n, k) {
    let s = 0;
    let i = 1;
    const vis = Array(n + k + 1).fill(false);
    while(n--){
        while(vis[i]){
            ++i;
        }
        if (k >= i) {
            vis[k - i] = true;
        }
        s += i++;
    }
    return s;
}
```

### Go

> 源码：[2829 Determine the Minimum Sum of a k-avoiding Array.go](./2829%20Determine%20the%20Minimum%20Sum%20of%20a%20k-avoiding%20Array.go)

```go
// @desc see:https://leetcode.com/problems/determine-the-minimum-sum-of-a-k-avoiding-array/description/

func minimumSum(n int, k int) int {
	s, i := 0, 1
	vis := make([]bool, n+k+1)
	for ; n > 0; n-- {
		for vis[i] {
			i++
		}
		if k >= i {
			vis[k-i] = true
		}
		s += i
		i++
	}
	return s
}
```

### Rust

> 源码：[2829 Determine the Minimum Sum of a k-avoiding Array.rs](./2829%20Determine%20the%20Minimum%20Sum%20of%20a%20k-avoiding%20Array.rs)

```rust
// @desc see:https://leetcode.com/problems/determine-the-minimum-sum-of-a-k-avoiding-array/description/

impl Solution {
    pub fn minimum_sum(n: i32, k: i32) -> i32 {
        let (mut s, mut i) = (0, 1);
        let mut vis = std::collections::HashSet::new();

        for _ in 0..n {
            while vis.contains(&i) {
                i += 1;
            }
            vis.insert(k - i);
            s += i;
            i += 1;
        }

        s
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2829](https://leetcode.cn/problems/determine-the-minimum-sum-of-a-k-avoiding-array/description/) · [LeetCode #2829](https://leetcode.com/problems/determine-the-minimum-sum-of-a-k-avoiding-array/description/)。
