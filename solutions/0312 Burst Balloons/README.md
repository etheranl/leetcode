# [312. 戳气球 (Burst Balloons)](https://leetcode.cn/problems/burst-balloons/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/burst-balloons/description/) · [LeetCode 英文题面](https://leetcode.com/problems/burst-balloons/description/) | 源码：[JavaScript](./312%20Burst%20Balloons.js) · [Go](./312%20Burst%20Balloons.go) · [Rust](./312%20Burst%20Balloons.rs)

## 题目描述

<p>有 <code>n</code> 个气球，编号为<code>0</code> 到 <code>n - 1</code>，每个气球上都标有一个数字，这些数字存在数组&nbsp;<code>nums</code>&nbsp;中。</p>

<p>现在要求你戳破所有的气球。戳破第 <code>i</code> 个气球，你可以获得&nbsp;<code>nums[i - 1] * nums[i] * nums[i + 1]</code> 枚硬币。&nbsp;这里的 <code>i - 1</code> 和 <code>i + 1</code> 代表和&nbsp;<code>i</code>&nbsp;相邻的两个气球的序号。如果 <code>i - 1</code>或 <code>i + 1</code> 超出了数组的边界，那么就当它是一个数字为 <code>1</code> 的气球。</p>

<p>求所能获得硬币的最大数量。</p>

<p>&nbsp;</p>
<strong>示例 1：</strong>

<pre>
<strong>输入：</strong>nums = [3,1,5,8]
<strong>输出：</strong>167
<strong>解释：</strong>
nums = [3,1,5,8] --&gt; [3,5,8] --&gt; [3,8] --&gt; [8] --&gt; []
coins =  3*1*5    +   3*5*8   +  1*3*8  + 1*8*1 = 167</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,5]
<strong>输出：</strong>10
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == nums.length</code></li>
	<li><code>1 &lt;= n &lt;= 300</code></li>
	<li><code>0 &lt;= nums[i] &lt;= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 戳气球的顺序会改变两侧相邻关系，直接按戳破次序搜索会重复子区间。两端各补 $1$ 后，区间边界成为固定乘数。
>
> 若 $k$ 是开区间 $(i,j)$ 中最后戳破的气球，则左右子区间互不干扰，得分多出 $\textit{arr}[i]\cdot \textit{arr}[k]\cdot \textit{arr}[j]$。为此定义 $f[i][j]$ 为戳完 $(i,j)$ 内全部气球的最大得分，按区间长度递增（代码中 $i$ 降序、 $j$ 升序）填表，答案为 $f[0][n+1]$。

我们记数组 $\textit{nums}$ 的长度为 $n$。根据题目描述，我们可以在数组 $\textit{nums}$ 的左右两端各添加一个 $1$，记为 $\textit{arr}$。

然后，我们定义 $f[i][j]$ 表示戳破区间 $[i, j]$ 内的所有气球能得到的最多硬币数，那么答案即为 $f[0][n+1]$。

对于 $f[i][j]$，我们枚举区间 $[i, j]$ 内的所有位置 $k$，假设 $k$ 是最后一个戳破的气球，那么我们可以得到如下状态转移方程：

$$
f[i][j] = \max(f[i][j], f[i][k] + f[k][j] + \textit{arr}[i] \times \textit{arr}[k] \times \textit{arr}[j])
$$

在实现上，由于 $f[i][j]$ 的状态转移方程中涉及到 $f[i][k]$ 和 $f[k][j]$，其中 $i < k < j$，因此我们需要从大到小地遍历 $i$，从小到大地遍历 $j$，这样才能保证当计算 $f[i][j]$ 时 $f[i][k]$ 和 $f[k][j]$ 已经被计算出来。

最后，我们返回 $f[0][n+1]$ 即可。

时间复杂度 $O(n^3)$，空间复杂度 $O(n^2)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Dynamic Programming

> **Thinking**
>
> The burst order changes neighbors, so searching by burst sequence revisits the same open intervals. Padding $1$ at both ends fixes the multipliers on the boundary.
>
> If $k$ is the last balloon burst in the open interval $(i,j)$, the two sides do not interact and we add $\textit{arr}[i]\cdot \textit{arr}[k]\cdot \textit{arr}[j]$. Let $f[i][j]$ be the best score of clearing $(i,j)$; fill by increasing width ($i$ decreasing, $j$ increasing). The answer is $f[0][n+1]$.

Let's denote the length of the array `nums` as $n$. According to the problem description, we can add a $1$ to both ends of the array `nums`, denoted as $\textit{arr}$.

Then, we define $f[i][j]$ as the maximum number of coins we can get by bursting all the balloons in the interval $[i, j]$. Therefore, the answer is $f[0][n+1]$.

For $f[i][j]$, we enumerate all positions $k$ in the interval $[i, j]$. Suppose $k$ is the last balloon to burst, then we can get the following state transition equation:

$$
f[i][j] = \max(f[i][j], f[i][k] + f[k][j] + \textit{arr}[i] \times \textit{arr}[k] \times \textit{arr}[j])
$$

In implementation, since the state transition equation of $f[i][j]$ involves $f[i][k]$ and $f[k][j]$, where $i < k < j$, we need to traverse $i$ from large to small and $j$ from small to large. This ensures that when calculating $f[i][j]$, $f[i][k]$ and $f[k][j]$ have already been calculated.

Finally, we return $f[0][n+1]$.

The time complexity is $O(n^3)$, and the space complexity is $O(n^2)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入气球数组 nums"]) --> A["两端补 1 得 vals, 初始化 dp[n][n] = 0"]
    A --> B["按开区间长度 len 从 2 到 n-1 枚举左端 l, 右端 r"]
    B --> C["枚举 (l, r) 内最后戳破的气球 k"]
    C --> D["状态转移 dp[l][r] = max(..., dp[l][k] + dp[k][r] + vals[l]×vals[k]×vals[r])"]
    D --> C
    C -->|"填表完成"| Z(["返回 dp[0][n-1]"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[312 Burst Balloons.js](./312%20Burst%20Balloons.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/burst-balloons/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var maxCoins = function (nums) {
  const vals = [1, ...nums, 1], n = vals.length;
  const dp = Array.from({ length: n }, () => new Array(n).fill(0));
  for (let len = 2; len < n; len++) {
    for (let l = 0; l + len < n; l++) {
      const r = l + len;
      for (let k = l + 1; k < r; k++) dp[l][r] = Math.max(dp[l][r], dp[l][k] + dp[k][r] + vals[l] * vals[k] * vals[r]);
    }
  }
  return dp[0][n - 1];
};
```

### Go

> 源码：[312 Burst Balloons.go](./312%20Burst%20Balloons.go)

```go
// @desc see:https://leetcode.com/problems/burst-balloons/description/

func maxCoins(nums []int) int {
    n := len(nums)
    arr := make([]int, n+2)
    arr[0] = 1
    arr[n+1] = 1
    copy(arr[1:], nums)
    
    f := make([][]int, n+2)
    for i := range f {
        f[i] = make([]int, n+2)
    }

    for i := n - 1; i >= 0; i-- {
        for j := i + 2; j <= n+1; j++ {
            for k := i + 1; k < j; k++ {
                f[i][j] = max(f[i][j], f[i][k] + f[k][j] + arr[i]*arr[k]*arr[j])
            }
        }
    }

    return f[0][n+1]
}
```

### Rust

> 源码：[312 Burst Balloons.rs](./312%20Burst%20Balloons.rs)

```rust
// @desc see:https://leetcode.com/problems/burst-balloons/description/

impl Solution {
    pub fn max_coins(nums: Vec<i32>) -> i32 {
        let n = nums.len();
        let mut arr = vec![1; n + 2];
        for i in 0..n {
            arr[i + 1] = nums[i];
        }

        let mut f = vec![vec![0; n + 2]; n + 2];
        for i in (0..n).rev() {
            for j in i + 2..n + 2 {
                for k in i + 1..j {
                    f[i][j] = f[i][j].max(f[i][k] + f[k][j] + arr[i] * arr[k] * arr[j]);
                }
            }
        }
        f[0][n + 1]
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #312](https://leetcode.cn/problems/burst-balloons/description/) · [LeetCode #312](https://leetcode.com/problems/burst-balloons/description/)。
