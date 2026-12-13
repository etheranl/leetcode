# [2965. 找出缺失和重复的数字 (Find Missing and Repeated Values)](https://leetcode.cn/problems/find-missing-and-repeated-values/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`数学`、`矩阵`
>
> [力扣中文题面](https://leetcode.cn/problems/find-missing-and-repeated-values/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-missing-and-repeated-values/description/) | 源码：[JavaScript](./2965%20Find%20Missing%20and%20Repeated%20Values.js) · [Go](./2965%20Find%20Missing%20and%20Repeated%20Values.go) · [Rust](./2965%20Find%20Missing%20and%20Repeated%20Values.rs)

## 题目描述

<p>给你一个下标从<strong> 0 </strong>开始的二维整数矩阵 <code><font face="monospace">grid</font></code>，大小为 <code>n * n</code> ，其中的值在 <code>[1, n<sup>2</sup>]</code> 范围内。除了 <code>a</code> 出现 <strong>两次</strong>，<code>b</code> <strong>缺失</strong> 之外，每个整数都<strong> 恰好出现一次</strong> 。</p>

<p>任务是找出重复的数字<code>a</code> 和缺失的数字 <code>b</code> 。</p>

<p>返回一个下标从 0 开始、长度为 <code>2</code> 的整数数组 <code>ans</code> ，其中 <code>ans[0]</code> 等于 <code>a</code> ，<code>ans[1]</code> 等于 <code>b</code> 。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<strong>输入：</strong>grid = [[1,3],[2,2]]
<strong>输出：</strong>[2,4]
<strong>解释：</strong>数字 2 重复，数字 4 缺失，所以答案是 [2,4] 。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<strong>输入：</strong>grid = [[9,1,7],[8,9,2],[3,4,6]]
<strong>输出：</strong>[9,5]
<strong>解释：</strong>数字 9 重复，数字 5 缺失，所以答案是 [9,5] 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= n == grid.length == grid[i].length &lt;= 50</code></li>
	<li><code>1 &lt;= grid[i][j] &lt;= n * n</code></li>
	<li>对于所有满足<code>1 &lt;= x &lt;= n * n</code> 的 <code>x</code> ，恰好存在一个 <code>x</code> 与矩阵中的任何成员都不相等。</li>
	<li>对于所有满足<code>1 &lt;= x &lt;= n * n</code> 的 <code>x</code> ，恰好存在一个 <code>x</code> 与矩阵中的两个成员相等。</li>
	<li>除上述的两个之外，对于所有满足<code>1 &lt;= x &lt;= n * n</code> 的 <code>x</code> ，都恰好存在一对 <code>i, j</code> 满足 <code>0 &lt;= i, j &lt;= n - 1</code> 且 <code>grid[i][j] == x</code> 。</li>
</ul>

## 解题思路（中文）

### 方法一：计数

> **思考**
>
> $n \times n$ 矩阵应含 $1 \ldots n^2$ 各一次，却有一个重复、一个缺失。 $n \le 50$，开 $n^2+1$ 的计数数组扫两遍即可。
>
> 出现 $2$ 次者为重复， $0$ 次者为缺失。无需数学公式。

我们创建一个长度为 $n^2 + 1$ 的数组 $\textit{cnt}$，统计矩阵中每个数字出现的次数。

接下来遍历 $i \in [1, n^2]$，如果 $\textit{cnt}[i] = 2$，则 $i$ 是重复的数字，我们将答案的第一个元素设为 $i$；如果 $\textit{cnt}[i] = 0$，则 $i$ 是缺失的数字，我们将答案的第二个元素设为 $i$。

时间复杂度 $O(n^2)$，空间复杂度 $O(n^2)$。其中 $n$ 是矩阵的边长。

## Solution Explanation (English)

### Solution 1: Counting

> **Thinking**
>
> The $n \times n$ matrix should hold $1 \ldots n^2$ once each, but one value repeats and one is missing. $n \le 50$, so a count array of length $n^2+1$ and two scans suffice.
>
> Frequency $2$ is the repeat, frequency $0$ the missing value. No closed form is required.

We create an array $\textit{cnt}$ of length $n^2 + 1$ to count the frequency of each number in the matrix.

Next, we traverse $i \in [1, n^2]$. If $\textit{cnt}[i] = 2$, then $i$ is the duplicated number, and we set the first element of the answer to $i$. If $\textit{cnt}[i] = 0$, then $i$ is the missing number, and we set the second element of the answer to $i$.

The time complexity is $O(n^2)$, and the space complexity is $O(n^2)$, where $n$ is the side length of the matrix.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 n×n 矩阵 grid"]) --> A["创建长度 n²+1 的计数数组 cnt"]
    A --> B["遍历矩阵累加 cnt[x]，若 cnt[x]=2 则记重复数 a=x"]
    B --> C["遍历 x=1..n²，找到 cnt[x]=0 记缺失数 b=x"]
    C --> Z(["返回 [a, b]"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2965 Find Missing and Repeated Values.js](./2965%20Find%20Missing%20and%20Repeated%20Values.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-missing-and-repeated-values/description/
 */

/**
 * @param {number[][]} grid
 * @return {number[]}
 */
function findMissingAndRepeatedValues(grid) {
    const n = grid.length;
    const cnt = Array(n * n + 1).fill(0);
    const ans = Array(2).fill(0);
    for (const row of grid){
        for (const x of row){
            if (++cnt[x] === 2) {
                ans[0] = x;
            }
        }
    }
    for(let x = 1;; ++x){
        if (cnt[x] === 0) {
            ans[1] = x;
            return ans;
        }
    }
}
```

### Go

> 源码：[2965 Find Missing and Repeated Values.go](./2965%20Find%20Missing%20and%20Repeated%20Values.go)

```go
// @desc see:https://leetcode.com/problems/find-missing-and-repeated-values/description/

func findMissingAndRepeatedValues(grid [][]int) []int {
	n := len(grid)
	ans := make([]int, 2)
	cnt := make([]int, n*n+1)
	for _, row := range grid {
		for _, x := range row {
			cnt[x]++
			if cnt[x] == 2 {
				ans[0] = x
			}
		}
	}
	for x := 1; ; x++ {
		if cnt[x] == 0 {
			ans[1] = x
			return ans
		}
	}
}
```

### Rust

> 源码：[2965 Find Missing and Repeated Values.rs](./2965%20Find%20Missing%20and%20Repeated%20Values.rs)

```rust
// @desc see:https://leetcode.com/problems/find-missing-and-repeated-values/description/

impl Solution {
    pub fn find_missing_and_repeated_values(grid: Vec<Vec<i32>>) -> Vec<i32> {
        let n = (grid.len() as u32).pow(2);
        let mut sum = 0;
        let mut square_sum = 0;

        grid.into_iter().flatten().for_each(|value| {
            sum += value;
            square_sum += i64::from(value.cast_unsigned().pow(2));
        });

        let expected_sum = n * (1 + n) / 2;

        let expected_square_sum = {
            let n = u64::from(n);

            n * (1 + n) * (2 * n + 1) / 6
        };

        let a_minus_b = sum - expected_sum.cast_signed();
        let a_squared_minus_b_squared = (square_sum - expected_square_sum.cast_signed()) as i32;
        let a_plus_b = a_squared_minus_b_squared / a_minus_b;
        let a = (a_minus_b + a_plus_b) >> 1;
        let b = a_plus_b - a;

        vec![a, b]
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2965](https://leetcode.cn/problems/find-missing-and-repeated-values/description/) · [LeetCode #2965](https://leetcode.com/problems/find-missing-and-repeated-values/description/)。
