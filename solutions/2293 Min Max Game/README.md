# [2293. 极大极小游戏 (Min Max Game)](https://leetcode.cn/problems/min-max-game/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/min-max-game/description/) · [LeetCode 英文题面](https://leetcode.com/problems/min-max-game/description/) | 源码：[JavaScript](./2293%20Min%20Max%20Game.js) · [Go](./2293%20Min%20Max%20Game.go) · [Rust](./2293%20Min%20Max%20Game.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong> 开始的整数数组 <code>nums</code> ，其长度是 <code>2</code> 的幂。</p>

<p>对 <code>nums</code> 执行下述算法：</p>

<ol>
	<li>设 <code>n</code> 等于 <code>nums</code> 的长度，如果 <code>n == 1</code> ，<strong>终止</strong> 算法过程。否则，<strong>创建</strong> 一个新的整数数组&nbsp;<code>newNums</code> ，新数组长度为 <code>n / 2</code> ，下标从 <strong>0</strong> 开始。</li>
	<li>对于满足&nbsp;<code>0 &lt;= i &lt; n / 2</code> 的每个 <strong>偶数</strong> 下标 <code>i</code> ，将 <code>newNums[i]</code> <strong>赋值</strong> 为 <code>min(nums[2 * i], nums[2 * i + 1])</code> 。</li>
	<li>对于满足&nbsp;<code>0 &lt;= i &lt; n / 2</code> 的每个 <strong>奇数</strong> 下标 <code>i</code> ，将 <code>newNums[i]</code> <strong>赋值</strong> 为 <code>max(nums[2 * i], nums[2 * i + 1])</code> 。</li>
	<li>用 <code>newNums</code> 替换 <code>nums</code> 。</li>
	<li>从步骤 1 开始 <strong>重复</strong> 整个过程。</li>
</ol>

<p>执行算法后，返回 <code>nums</code> 中剩下的那个数字。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/example1drawio-1.png" style="width: 500px; height: 240px;" /></p>

<pre>
<strong>输入：</strong>nums = [1,3,5,2,4,8,2,2]
<strong>输出：</strong>1
<strong>解释：</strong>重复执行算法会得到下述数组。
第一轮：nums = [1,5,4,2]
第二轮：nums = [1,4]
第三轮：nums = [1]
1 是最后剩下的那个数字，返回 1 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [3]
<strong>输出：</strong>3
<strong>解释：</strong>3 就是最后剩下的数字，返回 3 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 1024</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
	<li><code>nums.length</code> 是 <code>2</code> 的幂</li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 每轮把相邻两数按奇偶下标取 $\min$ 或 $\max$，直到剩一个数。长度是 $2$ 的幂且不超过 $1024$，按题意模拟即可，不必闭式。
>
> 在原数组上把新一轮写到前半段： $n$ 每次折半，第 $i$ 个新值来自 $\textit{nums}[2i]$ 与 $\textit{nums}[2i+1]$。最后留下 $\textit{nums}[0]$。

根据题意，我们可以模拟整个过程，最后剩下的数字即为答案。在实现上，我们不需要额外创建数组，直接在原数组上进行操作即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> Each round replaces adjacent pairs by $\min$ or $\max$ according to the pair index, until one value remains. The length is a power of two and at most $1024$, so simulation is enough.
>
> Write the next round into the first half of the same array: $n$ halves each time, and the $i$-th new value comes from $\textit{nums}[2i]$ and $\textit{nums}[2i+1]$. The survivor is $\textit{nums}[0]$.

According to the problem statement, we can simulate the entire process, and the remaining number will be the answer. In implementation, we do not need to create an additional array; we can directly operate on the original array.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入长度为 2^k 的数组 nums"]) --> A{"当前长度 n 大于 1?"}
    A -->|"否"| Z(["返回 nums[0]"])
    A -->|"是"| B["令 n 折半并遍历 i = 0..n-1"]
    B --> C{"下标 i 为偶数?"}
    C -->|"是"| D["nums[i] = min(nums[2i], nums[2i+1])"]
    C -->|"否"| E["nums[i] = max(nums[2i], nums[2i+1])"]
    D --> A
    E --> A
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2293 Min Max Game.js](./2293%20Min%20Max%20Game.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/min-max-game/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function minMaxGame(nums) {
    for(let n = nums.length; n > 1;){
        n >>= 1;
        for(let i = 0; i < n; ++i){
            const a = nums[i << 1];
            const b = nums[i << 1 | 1];
            nums[i] = i % 2 == 0 ? Math.min(a, b) : Math.max(a, b);
        }
    }
    return nums[0];
}
```

### Go

> 源码：[2293 Min Max Game.go](./2293%20Min%20Max%20Game.go)

```go
// @desc see:https://leetcode.com/problems/min-max-game/description/

func minMaxGame(nums []int) int {
	for n := len(nums); n > 1; {
		n >>= 1
		for i := 0; i < n; i++ {
			a, b := nums[i<<1], nums[i<<1|1]
			if i%2 == 0 {
				nums[i] = min(a, b)
			} else {
				nums[i] = max(a, b)
			}
		}
	}
	return nums[0]
}
```

### Rust

> 源码：[2293 Min Max Game.rs](./2293%20Min%20Max%20Game.rs)

```rust
// @desc see:https://leetcode.com/problems/min-max-game/description/

impl Solution {
    pub fn min_max_game(mut nums: Vec<i32>) -> i32 {
        let mut n = nums.len();
        while n != 1 {
            n >>= 1;
            for i in 0..n {
                nums[i] = (if (i & 1) == 1 { i32::max } else { i32::min })(
                    nums[i << 1],
                    nums[(i << 1) | 1],
                );
            }
        }
        nums[0]
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2293](https://leetcode.cn/problems/min-max-game/description/) · [LeetCode #2293](https://leetcode.com/problems/min-max-game/description/)。
