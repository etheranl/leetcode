# [3567. 子矩阵的最小绝对差 (Minimum Absolute Difference in Sliding Submatrix)](https://leetcode.cn/problems/minimum-absolute-difference-in-sliding-submatrix/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`矩阵`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-absolute-difference-in-sliding-submatrix/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-absolute-difference-in-sliding-submatrix/description/) | 源码：[JavaScript](./3567%20Minimum%20Absolute%20Difference%20in%20Sliding%20Submatrix.js) · [Go](./3567%20Minimum%20Absolute%20Difference%20in%20Sliding%20Submatrix.go) · [Rust](./3567%20Minimum%20Absolute%20Difference%20in%20Sliding%20Submatrix.rs)

## 题目描述

<p>给你一个 <code>m x n</code> 的整数矩阵 <code>grid</code> 和一个整数 <code>k</code>。</p>

<p>对于矩阵 <code>grid</code> 中的每个连续的 <code>k x k</code> <strong>子矩阵</strong>，计算其中任意两个&nbsp;<strong>不同</strong>值 之间的&nbsp;<strong>最小绝对差&nbsp;</strong>。</p>

<p>返回一个大小为 <code>(m - k + 1) x (n - k + 1)</code> 的二维数组 <code>ans</code>，其中 <code>ans[i][j]</code> 表示以 <code>grid</code> 中坐标 <code>(i, j)</code> 为左上角的子矩阵的最小绝对差。</p>

<p><strong>注意</strong>：如果子矩阵中的所有元素都相同，则答案为 0。</p>

<p>子矩阵 <code>(x1, y1, x2, y2)</code> 是一个由选择矩阵中所有满足 <code>x1 &lt;= x &lt;= x2</code> 且 <code>y1 &lt;= y &lt;= y2</code> 的单元格 <code>matrix[x][y]</code> 组成的矩阵。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">grid = [[1,8],[3,-2]], k = 2</span></p>

<p><strong>输出：</strong> <span class="example-io">[[2]]</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>只有一个可能的 <code>k x k</code> 子矩阵：<code><span class="example-io">[[1, 8], [3, -2]]</span></code>。</li>
	<li>子矩阵中的不同值为 <code>[1, 8, 3, -2]</code>。</li>
	<li>子矩阵中的最小绝对差为 <code>|1 - 3| = 2</code>。因此，答案为 <code>[[2]]</code>。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">grid = [[3,-1]], k = 1</span></p>

<p><strong>输出：</strong> <span class="example-io">[[0,0]]</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>每个 <code>k x k</code> 子矩阵中只有一个不同的元素。</li>
	<li>因此，答案为 <code>[[0, 0]]</code>。</li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">grid = [[1,-2,3],[2,3,5]], k = 2</span></p>

<p><strong>输出：</strong> <span class="example-io">[[1,2]]</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>有两个可能的 <code>k × k</code> 子矩阵：
    <ul>
    	<li>以 <code>(0, 0)</code> 为起点的子矩阵：<code>[[1, -2], [2, 3]]</code>。
    	<ul>
    		<li>子矩阵中的不同值为 <code>[1, -2, 2, 3]</code>。</li>
    		<li>子矩阵中的最小绝对差为 <code>|1 - 2| = 1</code>。</li>
    	</ul>
    	</li>
    	<li>以 <code>(0, 1)</code> 为起点的子矩阵：<code>[[-2, 3], [3, 5]]</code>。
    	<ul>
    		<li>子矩阵中的不同值为 <code>[-2, 3, 5]</code>。</li>
    		<li>子矩阵中的最小绝对差为 <code>|3 - 5| = 2</code>。</li>
    	</ul>
    	</li>
    </ul>
    </li>
    <li>因此，答案为 <code>[[1, 2]]</code>。</li>

</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= m == grid.length &lt;= 30</code></li>
	<li><code>1 &lt;= n == grid[i].length &lt;= 30</code></li>
	<li><code>-10<sup>5</sup> &lt;= grid[i][j] &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= k &lt;= min(m, n)</code></li>
</ul>

## 解题思路（中文）

### 方法一：枚举

> **思考**
>
> 每个 $k \times k$ 窗口要不同元素的最小绝对差。窗口内元素个数为 $k^2$，排序后相邻不同值之差的最小值即答案。
>
> 枚举左上角，收集、排序、扫相邻即可。全相同则差为 $0$。

我们可以枚举所有可能的 $k \times k$ 子矩阵的左上角坐标 $(i, j)$，对于每个子矩阵，我们可以提取出其中的所有元素，放入一个列表 $\textit{nums}$ 中。然后对 $\textit{nums}$ 进行排序，接着计算相邻的不同元素之间的绝对差，找到最小的绝对差值。最后将结果存储在一个二维数组中。

时间复杂度 $O((m - k + 1)(n - k + 1)k^2 \log(k))$，空间复杂度 $O(k^2)$。其中 $m$ 和 $n$ 分别是矩阵的行数和列数，而 $k$ 是子矩阵的大小。

## Solution Explanation (English)

### Solution 1: Enumeration

> **Thinking**
>
> Each $k \times k$ window needs the minimum absolute difference between distinct values. After sorting the $k^2$ entries, that minimum is a gap between adjacent unequal values.
>
> Enumerate the top-left corner, collect, sort, and scan adjacent pairs. A constant window has difference $0$.

We can enumerate all possible $k \times k$ submatrices by their top-left coordinates $(i, j)$. For each submatrix, we extract all its elements into a list $\textit{nums}$. Then, we sort $\textit{nums}$ and compute the absolute differences between adjacent distinct elements to find the minimum absolute difference. Finally, we store the result in a 2D array.

The time complexity is $O((m - k + 1)(n - k + 1)k^2 \log(k))$, and the space complexity is $O(k^2)$, where $m$ and $n$ are the number of rows and columns of the matrix, and $k$ is the size of the submatrix.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入矩阵 grid 与窗宽 k"]) --> A["双层枚举 k × k 子矩阵左上角坐标"]
    A --> B["收集子矩阵全部 k^2 个元素并排序"]
    B --> C["扫描排序后相邻不同元素求最小绝对差"]
    C --> D["若元素全相同则差记为 0"]
    D --> E["填入对应结果矩阵位置"]
    E --> Z(["返回最小绝对差矩阵"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3567 Minimum Absolute Difference in Sliding Submatrix.js](./3567%20Minimum%20Absolute%20Difference%20in%20Sliding%20Submatrix.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-absolute-difference-in-sliding-submatrix/description/
 */

/**
 * @param {number[][]} grid
 * @param {number} k
 * @return {number[][]}
 */
function minAbsDiff(grid, k) {
    const m = grid.length;
    const n = grid[0].length;
    const ans = Array.from({
        length: m - k + 1
    }, ()=>Array(n - k + 1).fill(0));
    for(let i = 0; i <= m - k; i++){
        for(let j = 0; j <= n - k; j++){
            const nums = [];
            for(let x = i; x < i + k; x++){
                for(let y = j; y < j + k; y++){
                    nums.push(grid[x][y]);
                }
            }
            nums.sort((a, b)=>a - b);
            let d = Number.MAX_SAFE_INTEGER;
            for(let t = 1; t < nums.length; t++){
                if (nums[t] !== nums[t - 1]) {
                    d = Math.min(d, Math.abs(nums[t] - nums[t - 1]));
                }
            }
            ans[i][j] = d === Number.MAX_SAFE_INTEGER ? 0 : d;
        }
    }
    return ans;
}
```

### Go

> 源码：[3567 Minimum Absolute Difference in Sliding Submatrix.go](./3567%20Minimum%20Absolute%20Difference%20in%20Sliding%20Submatrix.go)

```go
// @desc see:https://leetcode.com/problems/minimum-absolute-difference-in-sliding-submatrix/description/

func minAbsDiff(grid [][]int, k int) [][]int {
	m, n := len(grid), len(grid[0])
	ans := make([][]int, m-k+1)
	for i := range ans {
		ans[i] = make([]int, n-k+1)
	}
	for i := 0; i <= m-k; i++ {
		for j := 0; j <= n-k; j++ {
			var nums []int
			for x := i; x < i+k; x++ {
				for y := j; y < j+k; y++ {
					nums = append(nums, grid[x][y])
				}
			}
			sort.Ints(nums)
			d := math.MaxInt
			for t := 1; t < len(nums); t++ {
				if nums[t] != nums[t-1] {
					diff := abs(nums[t] - nums[t-1])
					if diff < d {
						d = diff
					}
				}
			}
			if d != math.MaxInt {
				ans[i][j] = d
			}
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

> 源码：[3567 Minimum Absolute Difference in Sliding Submatrix.rs](./3567%20Minimum%20Absolute%20Difference%20in%20Sliding%20Submatrix.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-absolute-difference-in-sliding-submatrix/description/

impl Solution {
    pub fn min_abs_diff(grid: Vec<Vec<i32>>, k: i32) -> Vec<Vec<i32>> {
        let m = grid.len();
        let n = grid[0].len();
        let k = k as usize;

        let mut ans = vec![vec![0; n - k + 1]; m - k + 1];

        for i in 0..=m - k {
            for j in 0..=n - k {
                let mut nums = Vec::with_capacity(k * k);
                for x in i..i + k {
                    for y in j..j + k {
                        nums.push(grid[x][y]);
                    }
                }

                nums.sort_unstable();

                let mut d = i32::MAX;
                for t in 1..nums.len() {
                    if nums[t] != nums[t - 1] {
                        d = d.min((nums[t] - nums[t - 1]).abs());
                    }
                }

                ans[i][j] = if d == i32::MAX { 0 } else { d };
            }
        }

        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3567](https://leetcode.cn/problems/minimum-absolute-difference-in-sliding-submatrix/description/) · [LeetCode #3567](https://leetcode.com/problems/minimum-absolute-difference-in-sliding-submatrix/description/)。
