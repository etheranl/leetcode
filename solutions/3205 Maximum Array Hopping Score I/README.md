# [3205. 最大数组跳跃得分 I (Maximum Array Hopping Score I) 🔒](https://leetcode.cn/problems/maximum-array-hopping-score-i/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`栈`、`贪心`、`数组`、`动态规划`、`单调栈`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-array-hopping-score-i/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-array-hopping-score-i/description/) | 源码：[JavaScript](./3205%20Maximum%20Array%20Hopping%20Score%20I.js) · [Go](./3205%20Maximum%20Array%20Hopping%20Score%20I.go) · [Rust](./3205%20Maximum%20Array%20Hopping%20Score%20I.rs)

## 题目描述

<p>给定一个数组&nbsp;<code>nums</code>，你必须从索引 0 开始跳跃，直到到达数组的最后一个元素，使得获取 <strong>最大</strong> 分数。</p>

<p>每一次 <strong>跳跃</strong> 中，你可以从下标&nbsp;<code>i</code>&nbsp;跳到一个&nbsp;<code>j &gt; i</code>&nbsp;的下标，并且可以得到&nbsp;<code>(j - i) * nums[j]</code>&nbsp;的分数。</p>

<p>返回你能够取得的最大分数。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b></span><span class="example-io">nums = [1,5,8]</span></p>

<p><span class="example-io"><b>输出：</b>16</span></p>

<p><strong>解释：</strong></p>

<p>有两种可能的方法可以到达最后一个元素：</p>

<ul>
	<li><code>0 -&gt; 1 -&gt; 2</code> 得分为&nbsp;<code>(1 - 0) * 5 + (2 - 1) * 8 = 13</code>。</li>
	<li><code>0 -&gt; 2</code> 得分为&nbsp;<code>(2 - 0) * 8 =&nbsp;16</code>。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [4,5,2,8,9,1,3]</span></p>

<p><span class="example-io"><b>输出：</b>42</span></p>

<p><strong>解释：</strong></p>

<p>我们可以按&nbsp;<code>0 -&gt; 4 -&gt; 6</code>&nbsp;进行跳跃，得分为&nbsp;<code>(4 - 0) * 9 + (6 - 4) * 3 = 42</code>。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= nums.length &lt;= 10<sup>3</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：记忆化搜索

> **思考**
>
> 从下标 $0$ 出发每次跳到右侧某下标 $j$，得分为 $(j-i)\times\textit{nums}[j]$，求最大总分。 $n\le 10^3$，穷举跳跃序列的分支数为指数级，但 $O(n^2)$ 的状态数可以接受。
>
> 子问题只依赖起点 $i$：一旦到达 $i$，后续最优与如何到达无关。因此定义 $\textit{dfs}(i)$ 为从 $i$ 出发的最大得分，枚举 $j>i$ 取 $(j-i)\times\textit{nums}[j]+\textit{dfs}(j)$ 的最大值，并用记忆化避免重复。

我们设计一个函数 $\textit{dfs}(i)$，表示从下标 $i$ 出发，能够获得的最大分数。那么答案就是 $\textit{dfs}(0)$。

函数 $\textit{dfs}(i)$ 的执行过程如下：

我们枚举下一个跳跃的位置 $j$，那么从下标 $i$ 出发，能够获得的分数就是 $(j - i) \times \textit{nums}[j]$，加上从下标 $j$ 出发，能够获得的最大分数，总分数就是 $(j - i) \times \textit{nums}[j] + \textit{dfs}(j)$。我们枚举所有的 $j$，取分数的最大值即可。

为了避免重复计算，我们使用记忆化搜索的方法，将已经计算过的 $\textit{dfs}(i)$ 的值保存起来，下次直接返回即可。

时间复杂度 $O(n^2)$，空间复杂度 $O(n)$。其中 $n$ 是数组的长度。

## Solution Explanation (English)

### Solution 1: Memoization Search

> **Thinking**
>
> From index $0$ we jump right to some $j$ and score $(j-i)\times\textit{nums}[j]$, maximizing the total. $n\le 10^3$ forbids enumerating jump sequences exponentially, yet $O(n^2)$ states fit the limit.
>
> The subproblem depends only on the start $i$: once we are at $i$, the best continuation does not depend on how we arrived. Define $\textit{dfs}(i)$ as the best score from $i$, take the max of $(j-i)\times\textit{nums}[j]+\textit{dfs}(j)$ over $j>i$, and memoize.

We design a function $\textit{dfs}(i)$, which represents the maximum score that can be obtained starting from index $i$. Therefore, the answer is $\textit{dfs}(0)$.

The execution process of the function $\textit{dfs}(i)$ is as follows:

We enumerate the next jump position $j$. Thus, the score that can be obtained starting from index $i$ is $(j - i) \times \textit{nums}[j]$, plus the maximum score that can be obtained starting from index $j$, making the total score $(j - i) \times \textit{nums}[j] + \textit{dfs}(j)$. We enumerate all possible $j$ and take the maximum score.

To avoid redundant calculations, we use memoization search. We save the calculated value of $\textit{dfs}(i)$, so it can be directly returned next time.

The time complexity is $O(n^2)$, and the space complexity is $O(n)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["记忆化 dfs(i) 求从下标 i 出发最大得分"]
    A --> B{"f[i] 是否已缓存?"}
    B -->|"是"| C(["直接返回 f[i]"])
    B -->|"否"| D["枚举所有后续下标 j 大于 i"]
    D --> E["转移 f[i] = max(f[i], (j-i)*nums[j] + dfs(j))"]
    E --> Z(["返回 dfs(0)"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3205 Maximum Array Hopping Score I.js](./3205%20Maximum%20Array%20Hopping%20Score%20I.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-array-hopping-score-i/description/
 */

function maxScore(nums) {
    const n = nums.length;
    const f = Array(n).fill(0);
    const dfs = (i)=>{
        if (f[i]) {
            return f[i];
        }
        for(let j = i + 1; j < n; ++j){
            f[i] = Math.max(f[i], (j - i) * nums[j] + dfs(j));
        }
        return f[i];
    };
    return dfs(0);
}
```

### Go

> 源码：[3205 Maximum Array Hopping Score I.go](./3205%20Maximum%20Array%20Hopping%20Score%20I.go)

```go
// @desc see:https://leetcode.com/problems/maximum-array-hopping-score-i/description/

func maxScore(nums []int) int {
	n := len(nums)
	f := make([]int, n)
	var dfs func(int) int
	dfs = func(i int) int {
		if f[i] > 0 {
			return f[i]
		}
		for j := i + 1; j < n; j++ {
			f[i] = max(f[i], (j-i)*nums[j]+dfs(j))
		}
		return f[i]
	}
	return dfs(0)
}
```

### Rust

> 源码：[3205 Maximum Array Hopping Score I.rs](./3205%20Maximum%20Array%20Hopping%20Score%20I.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-array-hopping-score-i/description/

impl Solution {
    pub fn max_score(nums: Vec<i32>) -> i32 {
        let n = nums.len();
        let mut f = vec![0; n];
        for i in (0..n - 1).rev() {
            for j in (i + 1)..n {
                f[i] = f[i].max((j - i) as i32 * nums[j] + f[j]);
            }
        }
        f[0]
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3205](https://leetcode.cn/problems/maximum-array-hopping-score-i/description/) · [LeetCode #3205](https://leetcode.com/problems/maximum-array-hopping-score-i/description/)。
