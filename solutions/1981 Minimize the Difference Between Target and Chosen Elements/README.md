# [1981. 最小化目标值与所选元素的差 (Minimize the Difference Between Target and Chosen Elements)](https://leetcode.cn/problems/minimize-the-difference-between-target-and-chosen-elements/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`、`矩阵`
>
> [力扣中文题面](https://leetcode.cn/problems/minimize-the-difference-between-target-and-chosen-elements/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimize-the-difference-between-target-and-chosen-elements/description/) | 源码：[JavaScript](./1981%20Minimize%20the%20Difference%20Between%20Target%20and%20Chosen%20Elements.js) · [Go](./1981%20Minimize%20the%20Difference%20Between%20Target%20and%20Chosen%20Elements.go) · [Rust](./1981%20Minimize%20the%20Difference%20Between%20Target%20and%20Chosen%20Elements.rs)

## 题目描述

<p>给你一个大小为 <code>m x n</code> 的整数矩阵 <code>mat</code> 和一个整数 <code>target</code> 。</p>

<p>从矩阵的 <strong>每一行</strong> 中选择一个整数，你的目标是&nbsp;<strong>最小化</strong>&nbsp;所有选中元素之&nbsp;<strong>和</strong>&nbsp;与目标值 <code>target</code> 的 <strong>绝对差</strong> 。</p>

<p>返回 <strong>最小的绝对差</strong> 。</p>

<p><code>a</code> 和 <code>b</code> 两数字的 <strong>绝对差</strong> 是 <code>a - b</code> 的绝对值。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/matrix1.png" style="width: 181px; height: 181px;" /></p>

<pre>
<strong>输入：</strong>mat = [[1,2,3],[4,5,6],[7,8,9]], target = 13
<strong>输出：</strong>0
<strong>解释：</strong>一种可能的最优选择方案是：
- 第一行选出 1
- 第二行选出 5
- 第三行选出 7
所选元素的和是 13 ，等于目标值，所以绝对差是 0 。
</pre>

<p><strong>示例 2：</strong></p>

<p><img alt="" src="./images/matrix1-1.png" style="width: 61px; height: 181px;" /></p>

<pre>
<strong>输入：</strong>mat = [[1],[2],[3]], target = 100
<strong>输出：</strong>94
<strong>解释：</strong>唯一一种选择方案是：
- 第一行选出 1
- 第二行选出 2
- 第三行选出 3
所选元素的和是 6 ，绝对差是 94 。
</pre>

<p><strong>示例 3：</strong></p>

<p><img alt="" src="./images/matrix1-3.png" style="width: 301px; height: 61px;" /></p>

<pre>
<strong>输入：</strong>mat = [[1,2,9,8,7]], target = 6
<strong>输出：</strong>1
<strong>解释：</strong>最优的选择方案是选出第一行的 7 。
绝对差是 1 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>m == mat.length</code></li>
	<li><code>n == mat[i].length</code></li>
	<li><code>1 &lt;= m, n &lt;= 70</code></li>
	<li><code>1 &lt;= mat[i][j] &lt;= 70</code></li>
	<li><code>1 &lt;= target &lt;= 800</code></li>
</ul>

## 解题思路（中文）

### 方法一：动态规划（分组背包）

> **思考**
>
> 每行选一个数，使总和与 $\textit{target}$ 的绝对差最小。指数枚举不可行；每行元素 $\le 70$，行数 $\le 70$，可达和可用集合滚动。
>
> $f$ 为已选行之和的集合，新行对每个旧和加上该行每个值。最后在集合中取与 $\textit{target}$ 最近者。
>
> 去重后状态远小于朴素乘积。

设 $f[i][j]$ 表示前 $i$ 行是否能选出元素和为 $j$，则有状态转移方程：

$$
f[i][j] = \begin{cases} 1 & \text{如果存在 } x \in \textit{row}[i] \text{ 使得 } f[i - 1][j - x] = 1 \\ 0 & \text{否则} \end{cases}
$$

其中 $\textit{row}[i]$ 表示第 $i$ 行的元素集合。

由于 $f[i][j]$ 只与 $f[i - 1][j]$ 有关，因此我们可以使用滚动数组优化空间复杂度。

最后，遍历 $f$ 数组，找出最小的绝对差即可。

时间复杂度 $O(m^2n \times C)$，空间复杂度 $O(m \times C)$。其中 $m$ 和 $n$ 分别为矩阵的行数和列数；而 $C$ 为矩阵元素的最大值。

## Solution Explanation (English)

### Solution 1: Dynamic Programming (Grouped Knapsack)

> **Thinking**
>
> Picking one value per row to minimize $|\textit{sum}-\textit{target}|$ is exponential. Values and rows are at most $70$, so reachable sums fit in a rolling set.
>
> Each new row replaces $f$ with $\{a+b\mid a\in f,\,b\in\textit{row}\}$. The closest value to $\textit{target}$ is the answer.
>
> Deduplication keeps the state far smaller than the raw product.

Let $f[i][j]$ represent whether it is possible to select elements from the first $i$ rows with a sum of $j$. Then we have the state transition equation:

$$
f[i][j] = \begin{cases} 1 & \text{if there exists } x \in row[i] \text{ such that } f[i - 1][j - x] = 1 \\ 0 & \text{otherwise} \end{cases}
$$

where $\textit{row}[i]$ represents the set of elements in the $i$-th row.

Since $f[i][j]$ is only related to $f[i - 1][j]$, we can use a rolling array to optimize the space complexity.

Finally, we traverse the $f$ array to find the smallest absolute difference.

The time complexity is $O(m^2n \times C)$, and the space complexity is $O(m \times C)$, where $m$ and $n$ are the number of rows and columns of the matrix, respectively, and $C$ is the maximum value of the matrix elements.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入矩阵 mat 与 target"]) --> A["初始化可达和集合 possibleSums = {0}"]
    A --> B["逐行遍历 mat 中的 row"]
    B --> C["新建集合 nextSums 存储本行转移结果"]
    C --> D["将 row 中每个数与 possibleSums 中旧和相加并加入 nextSums"]
    D --> E["滚动更新 possibleSums = nextSums"]
    E --> B
    B -->|"所有行处理完"| F["遍历 possibleSums 计算 abs(sum - target)"]
    F --> Z(["返回最小绝对差"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1981 Minimize the Difference Between Target and Chosen Elements.js](./1981%20Minimize%20the%20Difference%20Between%20Target%20and%20Chosen%20Elements.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimize-the-difference-between-target-and-chosen-elements/description/
 */

/**
 * @param {number[][]} mat
 * @param {number} target
 * @return {number}
 */
var minimizeTheDifference = function(mat, target) {
  const m = mat.length;
  const maxSum = 70 * m;
  let possibleSums = new Set([0]);

  for (const row of mat) {
    const nextSums = new Set();
    for (const num of row) {
      for (const sum of possibleSums) {
        const newSum = sum + num;
        if (newSum <= target + maxSum) {
          nextSums.add(newSum);
        }
      }
    }
    possibleSums = nextSums;
  }

  let result = Infinity;
  for (const sum of possibleSums) {
    result = Math.min(result, Math.abs(sum - target));
  }

  return result;
};
```

### Go

> 源码：[1981 Minimize the Difference Between Target and Chosen Elements.go](./1981%20Minimize%20the%20Difference%20Between%20Target%20and%20Chosen%20Elements.go)

```go
// @desc see:https://leetcode.com/problems/minimize-the-difference-between-target-and-chosen-elements/description/

func minimizeTheDifference(mat [][]int, target int) int {
	f := []int{1}
	for _, row := range mat {
		mx := slices.Max(row)
		g := make([]int, len(f)+mx)
		for _, x := range row {
			for j := x; j < len(f)+x; j++ {
				g[j] |= f[j-x]
			}
		}
		f = g
	}
	ans := 1 << 30
	for j, v := range f {
		if v == 1 {
			ans = min(ans, abs(j-target))
		}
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

> 源码：[1981 Minimize the Difference Between Target and Chosen Elements.rs](./1981%20Minimize%20the%20Difference%20Between%20Target%20and%20Chosen%20Elements.rs)

```rust
// @desc see:https://leetcode.com/problems/minimize-the-difference-between-target-and-chosen-elements/description/

use std::collections::HashSet;
use std::mem;

impl Solution {
    pub fn minimize_the_difference(mat: Vec<Vec<i32>>, target: i32) -> i32 {
        let target = target as u16;
        let mut cache = HashSet::from([0]);
        let mut temp = HashSet::new();

        for row in mat {
            let iter = row.iter().map(|&value| value as u16);
            let mut min_not_less = u16::MAX;

            for &current in &cache {
                for value in iter.clone() {
                    let next = current + value;

                    if next < target {
                        temp.insert(next);
                    } else {
                        min_not_less = min_not_less.min(next);
                    }
                }
            }

            if min_not_less != u16::MAX {
                temp.insert(min_not_less);
            }

            mem::swap(&mut cache, &mut temp);
            temp.clear();
        }

        i32::from(
            cache
                .iter()
                .fold(u16::MAX, |min, value| min.min(value.abs_diff(target))),
        )
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1981](https://leetcode.cn/problems/minimize-the-difference-between-target-and-chosen-elements/description/) · [LeetCode #1981](https://leetcode.com/problems/minimize-the-difference-between-target-and-chosen-elements/description/)。
