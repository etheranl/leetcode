# [2033. 获取单值网格的最小操作数 (Minimum Operations to Make a Uni-Value Grid)](https://leetcode.cn/problems/minimum-operations-to-make-a-uni-value-grid/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`数学`、`矩阵`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-operations-to-make-a-uni-value-grid/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-operations-to-make-a-uni-value-grid/description/) | 源码：[JavaScript](./2033%20Minimum%20Operations%20to%20Make%20a%20Uni-Value%20Grid.js) · [Go](./2033%20Minimum%20Operations%20to%20Make%20a%20Uni-Value%20Grid.go) · [Rust](./2033%20Minimum%20Operations%20to%20Make%20a%20Uni-Value%20Grid.rs)

## 题目描述

<p>给你一个大小为&nbsp;<code>m x n</code> 的二维整数网格 <code>grid</code> 和一个整数 <code>x</code> 。</p>

<p>每一次操作，你可以对 <code>grid</code> 中的任一元素 <strong>加</strong> <code>x</code> 或 <strong>减</strong> <code>x</code> 。</p>

<p><strong>单值网格</strong> 是全部元素都相等的网格。</p>

<p>返回使网格化为 <strong>单值</strong> 网格所需的 <strong>最小</strong> 操作数。如果不能，返回 -1 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/gridtxt.png" style="width: 164px; height: 165px;" /></p>

<pre>
<strong>输入：</strong>grid = [[2,4],[6,8]], x = 2
<strong>输出：</strong>4
<strong>解释：</strong>可以执行下述操作使所有元素都等于 4 ： 
- 2 加 x 一次。
- 6 减 x 一次。
- 8 减 x 两次。
共计 4 次操作。
</pre>

<p><strong>示例 2：</strong></p>

<p><img alt="" src="./images/gridtxt-1.png" style="width: 164px; height: 165px;" /></p>

<pre>
<strong>输入：</strong>grid = [[1,5],[2,3]], x = 1
<strong>输出：</strong>5
<strong>解释：</strong>可以使所有元素都等于 3 。
</pre>

<p><strong>示例 3：</strong></p>

<p><img alt="" src="./images/gridtxt-2.png" style="width: 164px; height: 165px;" /></p>

<pre>
<strong>输入：</strong>grid = [[1,2],[3,4]], x = 2
<strong>输出：</strong>-1
<strong>解释：</strong>无法使所有元素相等。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>m == grid.length</code></li>
	<li><code>n == grid[i].length</code></li>
	<li><code>1 &lt;= m, n &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= m * n &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= x, grid[i][j] &lt;= 10<sup>4</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：贪心

> **思考**
>
> 每次只能加减 $x$，故所有格子模 $x$ 必须相同，否则无解。格子数 $\le 10^5$，要把它们改成同一值 $t$，操作次数为 $\sum |a_i-t|/x$。
>
> 该和在中位数处最小。摊平后排序取中位，再累加绝对差除以 $x$。

首先，要使得网格化为单值网格，那么网格的所有元素与 $x$ 的余数必须相同。

因此，我们可以先遍历网格，判断所有元素与 $x$ 的余数是否相同，若不同则返回 $-1$。否则，我们将所有元素放入数组中，对数组进行排序，取中位数，然后遍历数组，计算每个元素与中位数的差值，再除以 $x$，将所有的差值相加，即为答案。

时间复杂度 $O(mn \log(mn))$，空间复杂度 $O(mn)$。其中 $m$ 和 $n$ 分别为网格的行数和列数。

## Solution Explanation (English)

### Solution 1: Greedy

> **Thinking**
>
> Only $\pm x$ is allowed, so all cells must share a residue modulo $x$. With up to $10^5$ cells, the cost of target $t$ is $\sum |a_i-t|/x$.
>
> That sum is minimized at the median. Flatten, sort, take the middle, and add absolute deviations over $x$.

Firstly, to make the grid a single-value grid, the remainder of all elements of the grid with $x$ must be the same.

Therefore, we can first traverse the grid to check whether the remainder of all elements with $x$ is the same. If not, return $-1$. Otherwise, we put all elements into an array, sort the array, take the median, then traverse the array, calculate the difference between each element and the median, divide it by $x$, and add all the differences to get the answer.

The time complexity is $O(mn \log(mn))$, and the space complexity is $O(mn)$, where $m$ and $n$ are the number of rows and columns of the grid, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入网格 grid 与步长 x"]) --> A["展平网格为 nums 并计算基准余数 mod"]
    A --> B{"存在元素模 x ≠ mod?"}
    B -->|"是"| C(["无法单值化, 返回 -1"])
    B -->|"否"| D["将 nums 升序排序并取中位数 mid"]
    D --> E["累加各元素与 mid 差值除以 x"]
    E --> Z(["返回最小操作数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2033 Minimum Operations to Make a Uni-Value Grid.js](./2033%20Minimum%20Operations%20to%20Make%20a%20Uni-Value%20Grid.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-operations-to-make-a-uni-value-grid/description/
 */

/**
 * @param {number[][]} grid
 * @param {number} x
 * @return {number}
 */
var minOperations = function (grid, x) {
    const nums = grid.flat(2);
    const mod = nums[0] % x;

    if (nums.some(num => num % x !== mod)) {
        return -1;
    }

    nums.sort((a, b) => a - b);
    const mid = nums[Math.floor(nums.length / 2)];
    return nums.reduce((ans, num) => ans + Math.abs(num - mid) / x, 0);
};
```

### Go

> 源码：[2033 Minimum Operations to Make a Uni-Value Grid.go](./2033%20Minimum%20Operations%20to%20Make%20a%20Uni-Value%20Grid.go)

```go
// @desc see:https://leetcode.com/problems/minimum-operations-to-make-a-uni-value-grid/description/

func minOperations(grid [][]int, x int) int {
	mod := grid[0][0] % x
	nums := []int{}
	for _, row := range grid {
		for _, v := range row {
			if v%x != mod {
				return -1
			}
			nums = append(nums, v)
		}
	}
	sort.Ints(nums)
	mid := nums[len(nums)>>1]
	ans := 0
	for _, v := range nums {
		ans += abs(v-mid) / x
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

> 源码：[2033 Minimum Operations to Make a Uni-Value Grid.rs](./2033%20Minimum%20Operations%20to%20Make%20a%20Uni-Value%20Grid.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-operations-to-make-a-uni-value-grid/description/

impl Solution {
    pub fn min_operations(grid: Vec<Vec<i32>>, x: i32) -> i32 {
        let mut nums: Vec<i32> = grid.into_iter().flatten().collect();
        let mod_val = nums[0] % x;

        if nums.iter().any(|&num| num % x != mod_val) {
            return -1;
        }

        nums.sort_unstable();

        let mid = nums[nums.len() / 2];
        nums.iter().fold(0, |acc, &num| acc + (num - mid).abs() / x)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2033](https://leetcode.cn/problems/minimum-operations-to-make-a-uni-value-grid/description/) · [LeetCode #2033](https://leetcode.com/problems/minimum-operations-to-make-a-uni-value-grid/description/)。
