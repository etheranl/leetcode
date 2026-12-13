# [3040. 相同分数的最大操作数目 II (Maximum Number of Operations With the Same Score II)](https://leetcode.cn/problems/maximum-number-of-operations-with-the-same-score-ii/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`记忆化`、`数组`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-number-of-operations-with-the-same-score-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-number-of-operations-with-the-same-score-ii/description/) | 源码：[JavaScript](./3040%20Maximum%20Number%20of%20Operations%20With%20the%20Same%20Score%20II.js) · [Go](./3040%20Maximum%20Number%20of%20Operations%20With%20the%20Same%20Score%20II.go) · [Rust](./3040%20Maximum%20Number%20of%20Operations%20With%20the%20Same%20Score%20II.rs)

## 题目描述

<p>给你一个整数数组&nbsp;<code>nums</code>&nbsp;，如果&nbsp;<code>nums</code>&nbsp;<strong>至少</strong>&nbsp;包含 <code>2</code>&nbsp;个元素，你可以执行以下操作中的&nbsp;<strong>任意</strong>&nbsp;一个：</p>

<ul>
	<li>选择 <code>nums</code>&nbsp;中最前面两个元素并且删除它们。</li>
	<li>选择 <code>nums</code>&nbsp;中最后两个元素并且删除它们。</li>
	<li>选择 <code>nums</code>&nbsp;中第一个和最后一个元素并且删除它们。</li>
</ul>

<p>一次操作的&nbsp;<strong>分数</strong>&nbsp;是被删除元素的和。</p>

<p>在确保<strong>&nbsp;所有操作分数相同</strong>&nbsp;的前提下，请你求出&nbsp;<strong>最多</strong>&nbsp;能进行多少次操作。</p>

<p>请你返回按照上述要求&nbsp;<strong>最多</strong>&nbsp;可以进行的操作次数。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<b>输入：</b>nums = [3,2,1,2,3,4]
<b>输出：</b>3
<b>解释：</b>我们执行以下操作：
- 删除前两个元素，分数为 3 + 2 = 5 ，nums = [1,2,3,4] 。
- 删除第一个元素和最后一个元素，分数为 1 + 4 = 5 ，nums = [2,3] 。
- 删除第一个元素和最后一个元素，分数为 2 + 3 = 5 ，nums = [] 。
由于 nums 为空，我们无法继续进行任何操作。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<b>输入：</b>nums = [3,2,6,1,4]
<b>输出：</b>2
<b>解释：</b>我们执行以下操作：
- 删除前两个元素，分数为 3 + 2 = 5 ，nums = [6,1,4] 。
- 删除最后两个元素，分数为 1 + 4 = 5 ，nums = [6] 。
至多进行 2 次操作。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= nums.length &lt;= 2000</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 1000</code></li>
</ul>

## 解题思路（中文）

### 方法一：记忆化搜索

> **思考**
>
> 与 I 不同，每次可删两端、开头两个或末尾两个，分数仍须全程一致。 $n \le 2000$。
>
> 第一次操作只有三种取法，分数 $s$ 因此只有三种。之后在区间 $[i,j]$ 上的最优次数只依赖 $s$。
>
> 对每个 $s$ 记忆化 $\textit{dfs}(i,j)$，尝试三种与 $s$ 相符的删法。答案为 $1$ 加上三种首次选择的最大值。

分数 $s$ 的取值有三种情况，分别是 $s = \textit{nums}[0] + \textit{nums}[1]$, $s = \textit{nums}[0] + \textit{nums}[n-1]$, $s = \textit{nums}[n-1] + \textit{nums}[n-2]$。我们可以针对这三种情况，分别进行记忆化搜索。

我们设计一个函数 $\textit{dfs}(i, j)$，表示在分数为 $s$ 的情况下，从下标 $i$ 到下标 $j$ 的最大操作次数。函数 $\textit{dfs}(i, j)$ 的执行过程如下：

- 如果 $j - i < 1$，表示区间 $[i, j]$ 的长度小于 $2$，无法进行任何操作，返回 $0$。
- 如果 $\textit{nums}[i] + \textit{nums}[i+1] = s$，表示可以删除下标 $i$ 和下标 $i+1$ 的元素，此时最大操作次数为 $1 + \textit{dfs}(i+2, j)$。
- 如果 $\textit{nums}[i] + \textit{nums}[j] = s$，表示可以删除下标 $i$ 和下标 $j$ 的元素，此时最大操作次数为 $1 + \textit{dfs}(i+1, j-1)$。
- 如果 $\textit{nums}[j-1] + \textit{nums}[j] = s$，表示可以删除下标 $j-1$ 和下标 $j$ 的元素，此时最大操作次数为 $1 + \textit{dfs}(i, j-2)$。
- 返回以上的最大值即可。

最后，我们分别计算三种情况的最大操作次数，取最大值返回即可。

时间复杂度 $O(n^2)$，空间复杂度 $O(n^2)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Memoization Search

> **Thinking**
>
> Unlike part I, an operation may delete two from the front, two from the back, or one from each end, but the score must stay constant. $n \le 2000$.
>
> The first operation has three choices and therefore three possible scores $s$. After that, the best number of operations on $[i,j]$ depends only on $s$.
>
> For each $s$ we memoize $\textit{dfs}(i,j)$ over the three deletions that match $s$. The answer is $1$ plus the best of the three first moves.

There are three possible values for the score $s$, which are $s = \textit{nums}[0] + \textit{nums}[1]$, $s = \textit{nums}[0] + \textit{nums}[n-1]$, and $s = \textit{nums}[n-1] + \textit{nums}[n-2]$. We can perform memoization search for these three cases separately.

We design a function $\textit{dfs}(i, j)$, which represents the maximum number of operations from index $i$ to index $j$ when the score is $s$. The execution process of function $\textit{dfs}(i, j)$ is as follows:

- If $j - i < 1$, it means that the length of the interval $[i, j]$ is less than $2$, and no operation can be performed, so return $0$.
- If $\textit{nums}[i] + \textit{nums}[i+1] = s$, it means that the elements at index $i$ and index $i+1$ can be deleted. In this case, the maximum number of operations is $1 + \textit{dfs}(i+2, j)$.
- If $\textit{nums}[i] + \textit{nums}[j] = s$, it means that the elements at index $i$ and index $j$ can be deleted. In this case, the maximum number of operations is $1 + \textit{dfs}(i+1, j-1)$.
- If $\textit{nums}[j-1] + \textit{nums}[j] = s$, it means that the elements at index $j-1$ and index $j$ can be deleted. In this case, the maximum number of operations is $1 + \textit{dfs}(i, j-2)$.
- Return the maximum of the above values.

Finally, we calculate the maximum number of operations for the three cases separately, and return the maximum value.

The time complexity is $O(n^2)$, and the space complexity is $O(n^2)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["确定三种候选分数: 首二、尾二、首尾之和"]
    A --> B["对每种候选分数 s 初始化记忆化表 f[i][j]"]
    B --> C["递归 dfs(i, j): 若 j - i 小于 1 返回 0"]
    C --> D["分别尝试删首二、尾二、首尾中等于 s 的分支并加 1"]
    D --> E["记忆化保存 f[i][j] 的最大操作数"]
    E --> F{"三种分数都搜索完毕?"}
    F -->|"否"| B
    F -->|"是"| Z(["返回三者中的最大操作数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3040 Maximum Number of Operations With the Same Score II.js](./3040%20Maximum%20Number%20of%20Operations%20With%20the%20Same%20Score%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-number-of-operations-with-the-same-score-ii/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function maxOperations(nums) {
    const n = nums.length;
    const f = Array.from({
        length: n
    }, ()=>Array(n));
    const g = (i, j, s)=>{
        f.forEach((row)=>row.fill(-1));
        const dfs = (i, j)=>{
            if (j - i < 1) {
                return 0;
            }
            if (f[i][j] !== -1) {
                return f[i][j];
            }
            let ans = 0;
            if (nums[i] + nums[i + 1] === s) {
                ans = Math.max(ans, 1 + dfs(i + 2, j));
            }
            if (nums[i] + nums[j] === s) {
                ans = Math.max(ans, 1 + dfs(i + 1, j - 1));
            }
            if (nums[j - 1] + nums[j] === s) {
                ans = Math.max(ans, 1 + dfs(i, j - 2));
            }
            return f[i][j] = ans;
        };
        return dfs(i, j);
    };
    const a = g(2, n - 1, nums[0] + nums[1]);
    const b = g(0, n - 3, nums[n - 2] + nums[n - 1]);
    const c = g(1, n - 2, nums[0] + nums[n - 1]);
    return 1 + Math.max(a, b, c);
}
```

### Go

> 源码：[3040 Maximum Number of Operations With the Same Score II.go](./3040%20Maximum%20Number%20of%20Operations%20With%20the%20Same%20Score%20II.go)

```go
// @desc see:https://leetcode.com/problems/maximum-number-of-operations-with-the-same-score-ii/description/

func maxOperations(nums []int) int {
	n := len(nums)
	var g func(i, j, s int) int
	g = func(i, j, s int) int {
		f := make([][]int, n)
		for i := range f {
			f[i] = make([]int, n)
			for j := range f {
				f[i][j] = -1
			}
		}
		var dfs func(i, j int) int
		dfs = func(i, j int) int {
			if j-i < 1 {
				return 0
			}
			if f[i][j] != -1 {
				return f[i][j]
			}
			ans := 0
			if nums[i]+nums[i+1] == s {
				ans = max(ans, 1+dfs(i+2, j))
			}

			if nums[i]+nums[j] == s {
				ans = max(ans, 1+dfs(i+1, j-1))
			}

			if nums[j-1]+nums[j] == s {
				ans = max(ans, 1+dfs(i, j-2))
			}
			f[i][j] = ans
			return ans
		}
		return dfs(i, j)
	}
	a := g(2, n-1, nums[0]+nums[1])
	b := g(0, n-3, nums[n-1]+nums[n-2])
	c := g(1, n-2, nums[0]+nums[n-1])
	return 1 + max(a, b, c)
}
```

### Rust

> 源码：[3040 Maximum Number of Operations With the Same Score II.rs](./3040%20Maximum%20Number%20of%20Operations%20With%20the%20Same%20Score%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-number-of-operations-with-the-same-score-ii/description/

impl Solution {
    pub fn max_operations(nums: Vec<i32>) -> i32 {
        let n = nums.len();
        fn solve(l: isize, r: isize, s: i32, nums: &[i32]) -> i32 {
            let n = nums.len();
            let mut f = vec![vec![-1; n]; n];
            fn dfs(i: isize, j: isize, s: i32, nums: &[i32], f: &mut Vec<Vec<i32>>) -> i32 {
                if j - i < 1 {
                    return 0;
                }
                let iu = i as usize;
                let ju = j as usize;
                if f[iu][ju] != -1 {
                    return f[iu][ju];
                }
                let mut ans = 0;
                if nums[iu] + nums[iu + 1] == s {
                    ans = ans.max(1 + dfs(i + 2, j, s, nums, f));
                }
                if nums[iu] + nums[ju] == s {
                    ans = ans.max(1 + dfs(i + 1, j - 1, s, nums, f));
                }
                if nums[ju - 1] + nums[ju] == s {
                    ans = ans.max(1 + dfs(i, j - 2, s, nums, f));
                }
                f[iu][ju] = ans;
                ans
            }
            dfs(l, r, s, nums, &mut f)
        }
        let ni = n as isize;
        let a = solve(2, ni - 1, nums[0] + nums[1], &nums);
        let b = solve(0, ni - 3, nums[n - 1] + nums[n - 2], &nums);
        let c = solve(1, ni - 2, nums[0] + nums[n - 1], &nums);
        1 + a.max(b).max(c)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3040](https://leetcode.cn/problems/maximum-number-of-operations-with-the-same-score-ii/description/) · [LeetCode #3040](https://leetcode.com/problems/maximum-number-of-operations-with-the-same-score-ii/description/)。
