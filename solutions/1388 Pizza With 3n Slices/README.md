# [1388. 3n 块披萨 (Pizza With 3n Slices)](https://leetcode.cn/problems/pizza-with-3n-slices/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`动态规划`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/pizza-with-3n-slices/description/) · [LeetCode 英文题面](https://leetcode.com/problems/pizza-with-3n-slices/description/) | 源码：[JavaScript](./1388%20Pizza%20With%203n%20Slices.js) · [Go](./1388%20Pizza%20With%203n%20Slices.go) · [Rust](./1388%20Pizza%20With%203n%20Slices.rs)

## 题目描述

<p>给你一个披萨，它由 3n 块不同大小的部分组成，现在你和你的朋友们需要按照如下规则来分披萨：</p>

<ul>
	<li>你挑选 <strong>任意</strong>&nbsp;一块披萨。</li>
	<li>Alice 将会挑选你所选择的披萨逆时针方向的下一块披萨。</li>
	<li>Bob 将会挑选你所选择的披萨顺时针方向的下一块披萨。</li>
	<li>重复上述过程直到没有披萨剩下。</li>
</ul>

<p>每一块披萨的大小按顺时针方向由循环数组 <code>slices</code>&nbsp;表示。</p>

<p>请你返回你可以获得的披萨大小总和的最大值。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/sample_3_1723.png" style="height: 240px; width: 475px;" /></p>

<pre>
<strong>输入：</strong>slices = [1,2,3,4,5,6]
<strong>输出：</strong>10
<strong>解释：</strong>选择大小为 4 的披萨，Alice 和 Bob 分别挑选大小为 3 和 5 的披萨。然后你选择大小为 6 的披萨，Alice 和 Bob 分别挑选大小为 2 和 1 的披萨。你获得的披萨总大小为 4 + 6 = 10 。
</pre>

<p><strong>示例 2：</strong></p>

<p><strong><img alt="" src="./images/sample_4_1723.png" style="height: 250px; width: 475px;" /></strong></p>

<pre>
<strong>输入：</strong>slices = [8,9,8,6,1,1]
<strong>输出：</strong>16
<strong>解释：</strong>两轮都选大小为 8 的披萨。如果你选择大小为 9 的披萨，你的朋友们就会选择大小为 8 的披萨，这种情况下你的总和不是最大的。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= slices.length &lt;= 500</code></li>
	<li><code>slices.length % 3 == 0</code></li>
	<li><code>1 &lt;= slices[i] &lt;= 1000</code></li>
</ul>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 环形排列中取 $n$ 块，不能取相邻，总和最大。证明可把问题化成「环上取 $n$ 个不相邻」。环的首尾互斥，故拆成去掉首、去掉尾的两段线性问题。线性部分用 $f[i][j]$：前 $i$ 个里选 $j$ 个不相邻的最大和，不选则 $f[i-1][j]$，选则 $f[i-2][j-1]+\textit{nums}[i-1]$。两段取较大。

我们可以将这个问题转化为：在一个长度为 $3n$ 的环形数组中，选择其中 $n$ 个不相邻的数，使得这 $n$ 个数的和最大。

证明如下：

- 当 $n = 1$ 时，我们可以选择数组中的任意一个数。
- 当 $n \gt 1$ 时，那么一定存在一个数，使得它的某一侧有两个连续的数没有被选择，而另一侧至少有一个数没有被选择。因此，我们可以将这个数和它两侧的数一起从数组中删除，然后剩下的 $3(n - 1)$ 个数构成一个新的环形数组。问题规模缩小成了在长度为 $3(n - 1)$ 的环形数组中选择 $n - 1$ 个不相邻的数，使得这 $n - 1$ 个数的和最大。

因此，我们需要求解的问题可以转化为：在一个长度为 $3n$ 的环形数组中，选择其中 $n$ 个不相邻的数，使得这 $n$ 个数的和最大。

环形数组中，如果选择了第一个数，那么最后一个数就不能选择，如果选择了最后一个数，那么第一个数就不能选择，因此我们可以将环形数组拆成两个数组，一个是去掉第一个数的，一个是去掉最后一个数的，然后分别求解这两个数组的最大值，最后取两个最大值中的较大值即可。

我们用一个函数 $g(\textit{nums})$，表示在数组 $\textit{nums}$ 中选择 $n$ 个不相邻的数，使得这 $n$ 个数的和最大，那么我们的目标就是求 $g(\textit{slices})$ 和 $g(\textit{slices}[1:])$ 中的较大值。

函数 $g(\textit{nums})$ 的求解方法如下：

我们记数组 $\textit{nums}$ 的长度为 $m$，定义 $f[i][j]$ 表示在数组 $\textit{nums}$ 的前 $i$ 个数中选择 $j$ 个不相邻的数的最大和。

考虑 $f[i][j]$，如果我们不选择第 $i$ 个数，那么 $f[i][j] = f[i - 1][j]$，如果我们选择第 $i$ 个数，那么 $f[i][j] = f[i - 2][j - 1] + \textit{nums}[i - 1]$，因此我们可以得到状态转移方程：

$$
f[i][j] = \max(f[i - 1][j], f[i - 2][j - 1] + \textit{nums}[i - 1])
$$

最后返回 $f[m][n]$ 即可。

时间复杂度 $O(n^2)$，空间复杂度 $O(n^2)$。其中 $n$ 是数组 $\textit{slices}$ 的长度。

## Solution Explanation (English)

### Solution 1: Dynamic Programming

> **Thinking**
>
> Pick $n$ slices from a circle of $3n$ without taking neighbors, maximizing the sum. The problem reduces to selecting $n$ non-adjacent values on a cycle. The first and last conflict, so we solve the linear problem twice (drop the first, or drop the last). $f[i][j]$ is the best sum picking $j$ from the first $i$: skip $i$, or take it with $f[i-2][j-1]$. The answer is the better of the two linear results.

We can transform this problem into: In a circular array of length $3n$, select $n$ non-adjacent numbers so that the sum of these $n$ numbers is maximized.

The proof is as follows:

- When $n = 1$, we can choose any number in the array.
- When $n > 1$, there must exist a number such that there are two consecutive numbers on one side of it that have not been selected, and at least one number on the other side has not been selected. Therefore, we can remove this number and the numbers on both sides of it from the array, and then the remaining $3(n - 1)$ numbers form a new circular array. The problem scale is reduced to selecting $n - 1$ non-adjacent numbers in a circular array of length $3(n - 1)$, so that the sum of these $n - 1$ numbers is maximized.

Therefore, the problem we need to solve can be transformed into: In a circular array of length $3n$, select $n$ non-adjacent numbers so that the sum of these $n$ numbers is maximized.

In a circular array, if the first number is selected, the last number cannot be selected. If the last number is selected, the first number cannot be selected. Therefore, we can split the circular array into two arrays, one is without the first number, and the other is without the last number. Then solve the maximum value of these two arrays separately, and finally take the larger of the two maximum values.

We use a function $g(\textit{nums})$, which represents the maximum sum of selecting $n$ non-adjacent numbers in the array $\textit{nums}$. Then our goal is to find the larger value between $g(\textit{slices})$ and $g(\textit{slices}[1:])$.

The solution method of function $g(\textit{nums})$ is as follows:

We denote the length of array $\textit{nums}$ as $m$, and define $f[i][j]$ as the maximum sum of selecting $j$ non-adjacent numbers in the first $i$ numbers of array $\textit{nums}$.

Consider $f[i][j]$, if we do not select the $i$-th number, then $f[i][j] = f[i - 1][j]$. If we select the $i$-th number, then $f[i][j] = f[i - 2][j - 1] + \textit{nums}[i - 1]$. Therefore, we can get the state transition equation:

$$
f[i][j] = \max(f[i - 1][j], f[i - 2][j - 1] + \textit{nums}[i - 1])
$$

Finally, return $f[m][n]$.

The time complexity is $O(n^2)$, and the space complexity is $O(n^2)$, where $n$ is the length of the array $\textit{slices}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入长度为 3n 的环形数组 slices"]) --> A["问题等价于环形取 n 个不相邻元素的最大和"]
    A --> B["首尾互斥, 拆成去掉首与去掉尾两段线性数组"]
    B --> C["DP f[i][j] 记前 i 个选 j 个不相邻的最大和"]
    C --> D["转移 f[i][j] = max(f[i-1][j], f[i-2][j-1] + num)"]
    D --> Z(["返回两段线性解的最大值"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1388 Pizza With 3n Slices.js](./1388%20Pizza%20With%203n%20Slices.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/pizza-with-3n-slices/description/
 */

/**
 * @param {number[]} slices
 * @return {number}
 */
function maxSizeSlices(slices) {
    const n = Math.floor(slices.length / 3);
    const g = (nums)=>{
        const m = nums.length;
        const f = Array(m + 1).fill(0).map(()=>Array(n + 1).fill(0));
        for(let i = 1; i <= m; ++i){
            for(let j = 1; j <= n; ++j){
                f[i][j] = Math.max(f[i - 1][j], (i > 1 ? f[i - 2][j - 1] : 0) + nums[i - 1]);
            }
        }
        return f[m][n];
    };
    const a = g(slices.slice(0, -1));
    const b = g(slices.slice(1));
    return Math.max(a, b);
}
```

### Go

> 源码：[1388 Pizza With 3n Slices.go](./1388%20Pizza%20With%203n%20Slices.go)

```go
// @desc see:https://leetcode.com/problems/pizza-with-3n-slices/description/

func maxSizeSlices(slices []int) int {
	n := len(slices) / 3
	g := func(nums []int) int {
		m := len(nums)
		f := make([][]int, m+1)
		for i := range f {
			f[i] = make([]int, n+1)
		}
		for i := 1; i <= m; i++ {
			for j := 1; j <= n; j++ {
				f[i][j] = max(f[i-1][j], nums[i-1])
				if i >= 2 {
					f[i][j] = max(f[i][j], f[i-2][j-1]+nums[i-1])
				}
			}
		}
		return f[m][n]
	}
	a, b := g(slices[:len(slices)-1]), g(slices[1:])
	return max(a, b)
}
```

### Rust

> 源码：[1388 Pizza With 3n Slices.rs](./1388%20Pizza%20With%203n%20Slices.rs)

```rust
// @desc see:https://leetcode.com/problems/pizza-with-3n-slices/description/

impl Solution {
    fn helper<'a>(
        slices: &[i32],
        mut cache_1: &'a mut [u32],
        mut cache_2: &'a mut [u32],
        mut temp: &'a mut [u32],
    ) -> u32 {
        let (&first, rest) = slices.split_first().unwrap();

        cache_2[1] = first.cast_unsigned();

        for &num in rest {
            let num = num.cast_unsigned();

            for (target, (&prev_1, &prev_2)) in temp[1..].iter_mut().zip(cache_1.iter().zip(&cache_2[1..])) {
                *target = (prev_1 + num).max(prev_2);
            }

            let new_temp = cache_1;

            cache_1 = cache_2;
            cache_2 = temp;
            temp = new_temp;
        }

        cache_2[(slices.len() + 1) / 3]
    }

    pub fn max_size_slices(slices: Vec<i32>) -> i32 {
        let n = slices.len();
        let total_deletions = n / 3;
        let mut buffer = vec![0; n + 3];
        let (cache_1, rest) = buffer.split_at_mut(total_deletions + 1);
        let (cache_2, temp) = rest.split_at_mut(total_deletions + 1);
        let candidate_1 = Self::helper(&slices[1..], cache_1, cache_2, temp);

        cache_1.fill(0);
        cache_2.fill(0);
        temp.fill(0);

        let candidate_2 = Self::helper(&slices[..n - 1], cache_1, cache_2, temp);

        candidate_1.max(candidate_2) as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1388](https://leetcode.cn/problems/pizza-with-3n-slices/description/) · [LeetCode #1388](https://leetcode.com/problems/pizza-with-3n-slices/description/)。
