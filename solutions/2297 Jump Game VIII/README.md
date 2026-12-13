# [2297. 跳跃游戏 VIII (Jump Game VIII) 🔒](https://leetcode.cn/problems/jump-game-viii/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`栈`、`图`、`数组`、`动态规划`、`最短路`、`单调栈`
>
> [力扣中文题面](https://leetcode.cn/problems/jump-game-viii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/jump-game-viii/description/) | 源码：[JavaScript](./2297%20Jump%20Game%20VIII.js) · [Go](./2297%20Jump%20Game%20VIII.go) · [Rust](./2297%20Jump%20Game%20VIII.rs)

## 题目描述

<p>给定一个长度为 n 的下标从 <strong>0</strong>&nbsp;开始的整数数组 <code>nums</code>。初始位置为下标 <code>0</code>。当 <code>i &lt; j</code> 时，你可以从下标 <code>i</code> 跳转到下标 <code>j</code>:</p>

<ul>
	<li>对于在&nbsp;<code>i &lt; k &lt; j</code>&nbsp;范围内的所有下标 <code>k</code> 有&nbsp;<code>nums[i] &lt;= nums[j]</code> 和&nbsp;<code>nums[k] &lt; nums[i]</code> , 或者</li>
	<li>对于在&nbsp;<code>i &lt; k &lt; j</code>&nbsp;范围内的所有下标 <code>k</code>&nbsp;有&nbsp;<code>nums[i] &gt; nums[j]</code> 和&nbsp;<code>nums[k] &gt;= nums[i]</code>&nbsp;。</li>
</ul>

<p>你还得到了一个长度为 <code>n</code> 的整数数组 <code>costs</code>，其中 <code>costs[i]</code> 表示跳转<strong>到</strong>下标 <code>i</code> 的代价。</p>

<p>返回<em>跳转到</em>下标 <em><code>n - 1</code> 的最小代价。</em></p>

<p><strong>示例 1:</strong></p>

<pre>
<strong>输入:</strong> nums = [3,2,4,4,1], costs = [3,7,6,4,2]
<strong>输出:</strong> 8
<strong>解释:</strong> 从下标 0 开始。
- 以 costs[2]= 6 的代价跳转到下标 2。
- 以 costs[4]= 2 的代价跳转到下标 4。
总代价是 8。可以证明，8 是所需的最小代价。
另外两个可能的路径是:下标 0 -&gt; 1 -&gt; 4 和下标 0 -&gt; 2 -&gt; 3 -&gt; 4。
它们的总代价分别为9和12。
</pre>

<p><strong>示例&nbsp;2:</strong></p>

<pre>
<strong>输入:</strong> nums = [0,1,2], costs = [1,1,1]
<strong>输出:</strong> 2
<strong>解释:</strong> 从下标 0 开始。
- 以 costs[1] = 1 的代价跳转到下标 1。
- 以 costs[2] = 1 的代价跳转到下标 2。
总代价是 2。注意您不能直接从下标 0 跳转到下标 2，因为 nums[0] &lt;= nums[1]。
</pre>

<p>&nbsp;</p>

<p><strong>解释:</strong></p>

<ul>
	<li><code>n == nums.length == costs.length</code></li>
	<li><code>1 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= nums[i], costs[i] &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：单调栈 + 动态规划

> **思考**
>
> 从 $i$ 只能跳到「下一个 $\ge \textit{nums}[i]$」或「下一个 $< \textit{nums}[i]$」的位置，求到达终点的最小花费。 $n$ 较大时不能对每个 $i$ 向右扫描。这两个后继正是单调栈能在线性时间内求出的。
>
> 从右往左分别维护严格递增、非严格递减的栈，得到邻接表 $g[i]$。再按 $i$ 从小到大松弛 $f[j] = \min(f[j], f[i]+\textit{costs}[j])$。边数 $O(n)$，最短路即一遍 DP。

根据题目描述，我们实际上需要找到 $\textit{nums}[i]$ 的下一个大于等于 $\textit{nums}[i]$ 的位置 $j$，以及下一个小于 $\textit{nums}[i]$ 的位置 $j$。我们利用单调栈可以在 $O(n)$ 的时间内找到这两个位置，然后构建邻接表 $g$，其中 $g[i]$ 表示下标 $i$ 可以跳转到的下标。

然后我们使用动态规划求解最小代价。设 $f[i]$ 表示跳转到下标 $i$ 的最小代价，初始时 $f[0] = 0$，其余 $f[i] = \infty$。我们从小到大枚举下标 $i$，对于每个 $i$，我们枚举 $g[i]$ 中的每个下标 $j$，进行状态转移 $f[j] = \min(f[j], f[i] + \textit{costs}[j])$。答案为 $f[n - 1]$。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为数组长度。

## Solution Explanation (English)

### Solution 1: Monotonic Stack + Dynamic Programming

> **Thinking**
>
> From $i$ we may jump to the next index that is $\ge \textit{nums}[i]$ or the next that is $< \textit{nums}[i]$, and we want the minimum cost to the end. Scanning right from every $i$ is too slow. Those two successors are exactly what monotonic stacks compute in linear time.
>
> Build $g[i]$ with an increasing stack and a non-increasing stack from the right, then relax $f[j] = \min(f[j], f[i]+\textit{costs}[j])$ in index order. There are $O(n)$ edges.

According to the problem description, we need to find the next position $j$ where $\textit{nums}[j]$ is greater than or equal to $\textit{nums}[i]$, and the next position $j$ where $\textit{nums}[j]$ is less than $\textit{nums}[i]$. We can use a monotonic stack to find these two positions in $O(n)$ time, and then construct an adjacency list $g$, where $g[i]$ represents the indices that index $i$ can jump to.

Then we use dynamic programming to find the minimum cost. Let $f[i]$ represent the minimum cost to jump to index $i$. Initially, $f[0] = 0$ and the rest $f[i] = \infty$. We enumerate the indices $i$ from small to large. For each $i$, we enumerate each index $j$ in $g[i]$ and perform the state transition $f[j] = \min(f[j], f[i] + \textit{costs}[j])$. The answer is $f[n - 1]$.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums 与跳跃代价 costs"]) --> A["倒序双单调栈建出两种合法跳跃邻接表 g"]
    A --> B["初始化 DP 数组 f[0] = 0，其余置 ∞"]
    B --> C["按 i = 0..n-1 顺序遍历边 j ∈ g[i]"]
    C --> D["松弛转移 f[j] = min(f[j], f[i] + costs[j])"]
    D --> C
    C -->|"遍历结束"| Z(["返回到达终点最小代价 f[n-1]"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2297 Jump Game VIII.js](./2297%20Jump%20Game%20VIII.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/jump-game-viii/description/
 */

function minCost(nums, costs) {
    const n = nums.length;
    const g = Array.from({
        length: n
    }, ()=>[]);
    const stk = [];
    for(let i = n - 1; i >= 0; --i){
        while(stk.length && nums[stk[stk.length - 1]] < nums[i]){
            stk.pop();
        }
        if (stk.length) {
            g[i].push(stk[stk.length - 1]);
        }
        stk.push(i);
    }
    stk.length = 0;
    for(let i = n - 1; i >= 0; --i){
        while(stk.length && nums[stk[stk.length - 1]] >= nums[i]){
            stk.pop();
        }
        if (stk.length) {
            g[i].push(stk[stk.length - 1]);
        }
        stk.push(i);
    }
    const f = Array.from({
        length: n
    }, ()=>Infinity);
    f[0] = 0;
    for(let i = 0; i < n; ++i){
        for (const j of g[i]){
            f[j] = Math.min(f[j], f[i] + costs[j]);
        }
    }
    return f[n - 1];
}
```

### Go

> 源码：[2297 Jump Game VIII.go](./2297%20Jump%20Game%20VIII.go)

```go
// @desc see:https://leetcode.com/problems/jump-game-viii/description/

func minCost(nums []int, costs []int) int64 {
	n := len(nums)
	g := make([][]int, n)
	stk := []int{}
	for i := n - 1; i >= 0; i-- {
		for len(stk) > 0 && nums[stk[len(stk)-1]] < nums[i] {
			stk = stk[:len(stk)-1]
		}
		if len(stk) > 0 {
			g[i] = append(g[i], stk[len(stk)-1])
		}
		stk = append(stk, i)
	}
	stk = []int{}
	for i := n - 1; i >= 0; i-- {
		for len(stk) > 0 && nums[stk[len(stk)-1]] >= nums[i] {
			stk = stk[:len(stk)-1]
		}
		if len(stk) > 0 {
			g[i] = append(g[i], stk[len(stk)-1])
		}
		stk = append(stk, i)
	}
	f := make([]int64, n)
	for i := 1; i < n; i++ {
		f[i] = math.MaxInt64
	}
	for i := 0; i < n; i++ {
		for _, j := range g[i] {
			f[j] = min(f[j], f[i]+int64(costs[j]))
		}
	}
	return f[n-1]
}
```

### Rust

> 源码：[2297 Jump Game VIII.rs](./2297%20Jump%20Game%20VIII.rs)

```rust
// @desc see:https://leetcode.com/problems/jump-game-viii/description/

impl Solution {
    pub fn min_cost(nums: Vec<i32>, costs: Vec<i32>) -> i64 {
        let n = nums.len();
        let mut g = vec![Vec::new(); n];
        let mut stk: Vec<usize> = Vec::new();
        for i in (0..n).rev() {
            while let Some(&top) = stk.last() {
                if nums[top] < nums[i] {
                    stk.pop();
                } else {
                    break;
                }
            }
            if let Some(&top) = stk.last() {
                g[i].push(top);
            }
            stk.push(i);
        }
        stk.clear();
        for i in (0..n).rev() {
            while let Some(&top) = stk.last() {
                if nums[top] >= nums[i] {
                    stk.pop();
                } else {
                    break;
                }
            }
            if let Some(&top) = stk.last() {
                g[i].push(top);
            }
            stk.push(i);
        }
        let mut f = vec![i64::MAX; n];
        f[0] = 0;
        for i in 0..n {
            if f[i] == i64::MAX {
                continue;
            }
            for &j in &g[i] {
                f[j] = f[j].min(f[i] + costs[j] as i64);
            }
        }
        f[n - 1]
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2297](https://leetcode.cn/problems/jump-game-viii/description/) · [LeetCode #2297](https://leetcode.com/problems/jump-game-viii/description/)。
