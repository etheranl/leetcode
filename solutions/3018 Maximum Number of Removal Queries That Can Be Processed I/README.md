# [3018. 可处理的最大删除操作数 I (Maximum Number of Removal Queries That Can Be Processed I) 🔒](https://leetcode.cn/problems/maximum-number-of-removal-queries-that-can-be-processed-i/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-number-of-removal-queries-that-can-be-processed-i/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-number-of-removal-queries-that-can-be-processed-i/description/) | 源码：[JavaScript](./3018%20Maximum%20Number%20of%20Removal%20Queries%20That%20Can%20Be%20Processed%20I.js) · [Go](./3018%20Maximum%20Number%20of%20Removal%20Queries%20That%20Can%20Be%20Processed%20I.go) · [Rust](./3018%20Maximum%20Number%20of%20Removal%20Queries%20That%20Can%20Be%20Processed%20I.rs)

## 题目描述

<p>给定一个下标&nbsp;<strong>从&nbsp;0 开始</strong>&nbsp;的数组&nbsp;<code>nums</code> 和一个下标&nbsp;<strong>从</strong>&nbsp;<strong>0 开始&nbsp;</strong>的数组&nbsp;<code>queries</code>。</p>

<p>你可以在开始时执行以下操作 <strong>最多一次</strong>：</p>

<ul>
	<li>用&nbsp;<code>nums</code>&nbsp;的 <span data-keyword="subsequence-array">子序列</span> 替换&nbsp;<code>nums</code>。</li>
</ul>

<p>我们以给定的<code>queries</code>顺序处理查询；对于<code>queries[i]</code>，我们执行以下操作：</p>

<ul>
	<li>如果&nbsp;<code>nums</code> 的第一个 <strong>和</strong> 最后一个元素 <strong>小于</strong>&nbsp;<code>queries[i]</code>，则查询处理 <strong>结束</strong>。</li>
	<li>否则，从&nbsp;<code>nums</code>&nbsp;选择第一个 <strong>或</strong> 最后一个元素，要求其<strong>大于或等于</strong> <code>queries[i]</code>，然后将其从&nbsp;<code>nums</code> 中 <strong>删除</strong>。</li>
</ul>

<p>返回通过以最佳方式执行该操作可以处理的&nbsp;<strong>最多&nbsp;</strong>次数。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,2,3,4,5], queries = [1,2,3,4,6]
<strong>输出：</strong>4
<strong>解释：</strong>我们不执行任何操作，并按如下方式处理查询：
1- 我们选择并移除 nums[0]，因为 1 &lt;= 1，那么 nums 就变成 [2,3,4,5]。
2- 我们选择并移除 nums[0]，因为 2 &lt;= 2，那么 nums 就变成 [3,4,5]。
3- 我们选择并移除 nums[0]，因为 3 &lt;= 3，那么 nums 就变成 [4,5]。
4- 我们选择并移除 nums[0]，因为 4 &lt;= 4，那么 nums 就变成 [5]。
5- 我们不能从 nums 中选择任何元素，因为它们不大于或等于 5。
因此，答案为 4。
可以看出，我们不能处理超过 4 个查询。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [2,3,2], queries = [2,2,3]
<b>输出：</b>3
<strong>解释：</strong>我们不做任何操作，按如下方式处理查询：
1- 我们选择并移除 nums[0]，因为 2 &lt;= 2，那么 nums 就变成 [3,2]。
2- 我们选择并移除 nums[1]，因为 2 &lt;= 2，那么 nums 就变成 [3]。
3- 我们选择并移除 nums[0]，因为 3 &lt;= 3，那么 nums 就变成 []。
因此，答案为 3。
可以看出，我们不能处理超过 3 个查询。
</pre>

<p><strong class="example">示例 3：</strong></p>

<pre>
<strong>输入：</strong>nums = [3,4,3], queries = [4,3,2]
<strong>输出：</strong>2
<strong>解释：</strong>首先，我们用 nums 的子序列 [4,3] 替换 nums。
然后，我们可以按如下方式处理查询：
1- 我们选择并移除 nums[0]，因为 4 &lt;= 4，那么 nums 就变成 [3]。
2- 我们选择并移除 nums[0]，因为 3 &lt;= 3，那么 nums 就变成 []。
3- 我们无法处理更多查询，因为 nums 为空。
因此，答案为 2。
可以看出，我们不能处理超过 2 个查询。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 1000</code></li>
	<li><code>1 &lt;= queries.length &lt;= 1000</code></li>
	<li><code>1 &lt;= nums[i], queries[i] &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 每次只能删当前数组的两端， $n,m \le 1000$。按询问顺序贪心选择左右，无法保证最优。
>
> 剩下的总是一段连续区间 $[i,j]$，已处理的询问个数完全由该区间决定。状态数为 $O(n^2)$。
>
> 定义 $f[i][j]$ 为区间尚未删除时已处理的询问数，由删掉 $i-1$ 或 $j+1$ 转移，并在中点收尾时尝试再处理一个。

我们定义 $f[i][j]$ 表示区间 $[i, j]$ 的数还没有被删除时，我们能够处理的查询的最大数量。

考虑 $f[i][j]$：

- 如果 $i \gt 0$，此时 $f[i][j]$ 的值可以由 $f[i - 1][j]$ 转移而来。如果 $\textit{nums}[i - 1] \ge \textit{queries}[f[i - 1][j]]$，那么我们可以选择删除 $\textit{nums}[i - 1]$，因此我们有 $f[i][j] = f[i - 1][j] + (\textit{nums}[i - 1] \ge \textit{queries}[f[i - 1][j]])$。
- 如果 $j + 1 \lt n$，此时 $f[i][j]$ 的值可以由 $f[i][j + 1]$ 转移而来。如果 $\textit{nums}[j + 1] \ge \textit{queries}[f[i][j + 1]]$，那么我们可以选择删除 $\textit{nums}[j + 1]$，因此我们有 $f[i][j] = f[i][j + 1] + (\textit{nums}[j + 1] \ge \textit{queries}[f[i][j + 1]])$。
- 如果 $f[i][j] = m$，那么我们就可以直接返回 $m$。

最后的答案即为 $\max\limits_{0 \le i \lt n} f[i][i] + (\textit{nums}[i] \ge \textit{queries}[f[i][i]])$。

时间复杂度 $O(n^2)$，空间复杂度 $O(n^2)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Dynamic Programming

> **Thinking**
>
> Each deletion takes an endpoint of the remaining array, and $n,m \le 1000$. Greedy left/right choices need not be optimal.
>
> The remainder is always a contiguous interval $[i,j]$, and the number of processed queries is a function of that interval. There are $O(n^2)$ states.
>
> $f[i][j]$ is the number processed while $[i,j]$ is still present. It grows from deleting $i-1$ or $j+1$, and the last singleton may process one more query.

We define $f[i][j]$ as the maximum number of queries we can handle when the numbers in the interval $[i, j]$ have not been deleted yet.

Consider $f[i][j]$:

- If $i > 0$, the value of $f[i][j]$ can be transferred from $f[i - 1][j]$. If $\textit{nums}[i - 1] \ge \textit{queries}[f[i - 1][j]]$, we can choose to delete $\textit{nums}[i - 1]$. Therefore, we have $f[i][j] = f[i - 1][j] + (\textit{nums}[i - 1] \ge \textit{queries}[f[i - 1][j]])$.
- If $j + 1 < n$, the value of $f[i][j]$ can be transferred from $f[i][j + 1]$. If $\textit{nums}[j + 1] \ge \textit{queries}[f[i][j + 1]]$, we can choose to delete $\textit{nums}[j + 1]$. Therefore, we have $f[i][j] = f[i][j + 1] + (\textit{nums}[j + 1] \ge \textit{queries}[f[i][j + 1]])$.
- If $f[i][j] = m$, we can directly return $m$.

The final answer is $\max\limits_{0 \le i < n} f[i][i] + (\textit{nums}[i] \ge \textit{queries}[f[i][i]])$.

The time complexity is $O(n^2)$, and the space complexity is $O(n^2)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums, queries"]) --> A["定义 DP 状态 f[i][j] = 区间未删时最大已处理数"]
    A --> B["正序枚举 i, 逆序枚举 j ≥ i"]
    B --> C["若 nums[i-1] ≥ queries[f[i-1][j]] 则尝试从左侧转移"]
    C --> D["若 nums[j+1] ≥ queries[f[i][j+1]] 则尝试从右侧转移"]
    D --> E["枚举单元素收尾 i: 判断 nums[i] 能否再处理一个"]
    E --> Z(["取所有收尾状态最大值返回"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3018 Maximum Number of Removal Queries That Can Be Processed I.js](./3018%20Maximum%20Number%20of%20Removal%20Queries%20That%20Can%20Be%20Processed%20I.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-number-of-removal-queries-that-can-be-processed-i/description/
 */

function maximumProcessableQueries(nums, queries) {
    const n = nums.length;
    const f = Array.from({
        length: n
    }, ()=>Array.from({
            length: n
        }, ()=>0));
    const m = queries.length;
    for(let i = 0; i < n; ++i){
        for(let j = n - 1; j >= i; --j){
            if (i > 0) {
                f[i][j] = Math.max(f[i][j], f[i - 1][j] + (nums[i - 1] >= queries[f[i - 1][j]] ? 1 : 0));
            }
            if (j + 1 < n) {
                f[i][j] = Math.max(f[i][j], f[i][j + 1] + (nums[j + 1] >= queries[f[i][j + 1]] ? 1 : 0));
            }
            if (f[i][j] == m) {
                return m;
            }
        }
    }
    let ans = 0;
    for(let i = 0; i < n; ++i){
        ans = Math.max(ans, f[i][i] + (nums[i] >= queries[f[i][i]] ? 1 : 0));
    }
    return ans;
}
```

### Go

> 源码：[3018 Maximum Number of Removal Queries That Can Be Processed I.go](./3018%20Maximum%20Number%20of%20Removal%20Queries%20That%20Can%20Be%20Processed%20I.go)

```go
// @desc see:https://leetcode.com/problems/maximum-number-of-removal-queries-that-can-be-processed-i/description/

func maximumProcessableQueries(nums []int, queries []int) (ans int) {
	n := len(nums)
	f := make([][]int, n)
	for i := range f {
		f[i] = make([]int, n)
	}
	m := len(queries)
	for i := 0; i < n; i++ {
		for j := n - 1; j >= i; j-- {
			if i > 0 {
				t := 0
				if nums[i-1] >= queries[f[i-1][j]] {
					t = 1
				}
				f[i][j] = max(f[i][j], f[i-1][j]+t)
			}
			if j+1 < n {
				t := 0
				if nums[j+1] >= queries[f[i][j+1]] {
					t = 1
				}
				f[i][j] = max(f[i][j], f[i][j+1]+t)
			}
			if f[i][j] == m {
				return m
			}
		}
	}
	for i := 0; i < n; i++ {
		t := 0
		if nums[i] >= queries[f[i][i]] {
			t = 1
		}
		ans = max(ans, f[i][i]+t)
	}
	return
}
```

### Rust

> 源码：[3018 Maximum Number of Removal Queries That Can Be Processed I.rs](./3018%20Maximum%20Number%20of%20Removal%20Queries%20That%20Can%20Be%20Processed%20I.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-number-of-removal-queries-that-can-be-processed-i/description/

impl Solution {
    pub fn maximum_processable_queries(nums: Vec<i32>, queries: Vec<i32>) -> i32 {
        let n = nums.len();
        let m = queries.len();
        let mut f = vec![vec![0; n]; n];

        for i in 0..n {
            for j in (i..n).rev() {
                if i > 0 {
                    let idx = f[i - 1][j] as usize;
                    if idx < m {
                        f[i][j] = f[i][j]
                            .max(f[i - 1][j] + if nums[i - 1] >= queries[idx] { 1 } else { 0 });
                    }
                }
                if j + 1 < n {
                    let idx = f[i][j + 1] as usize;
                    if idx < m {
                        f[i][j] = f[i][j]
                            .max(f[i][j + 1] + if nums[j + 1] >= queries[idx] { 1 } else { 0 });
                    }
                }
                if f[i][j] as usize == m {
                    return m as i32;
                }
            }
        }

        let mut ans = 0;
        for i in 0..n {
            let idx = f[i][i] as usize;
            if idx < m {
                ans = ans.max(f[i][i] + if nums[i] >= queries[idx] { 1 } else { 0 });
            } else {
                ans = ans.max(f[i][i]);
            }
        }

        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3018](https://leetcode.cn/problems/maximum-number-of-removal-queries-that-can-be-processed-i/description/) · [LeetCode #3018](https://leetcode.com/problems/maximum-number-of-removal-queries-that-can-be-processed-i/description/)。
