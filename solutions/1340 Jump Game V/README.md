# [1340. 跳跃游戏 V (Jump Game V)](https://leetcode.cn/problems/jump-game-v/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/jump-game-v/description/) · [LeetCode 英文题面](https://leetcode.com/problems/jump-game-v/description/) | 源码：[JavaScript](./1340%20Jump%20Game%20V.js) · [Go](./1340%20Jump%20Game%20V.go) · [Rust](./1340%20Jump%20Game%20V.rs)

## 题目描述

<p>给你一个整数数组&nbsp;<code>arr</code> 和一个整数&nbsp;<code>d</code> 。每一步你可以从下标&nbsp;<code>i</code>&nbsp;跳到：</p>

<ul>
	<li><code>i + x</code>&nbsp;，其中&nbsp;<code>i + x &lt; arr.length</code>&nbsp;且&nbsp;<code>0 &lt; x &lt;= d</code>&nbsp;。</li>
	<li><code>i - x</code>&nbsp;，其中&nbsp;<code>i - x &gt;= 0</code>&nbsp;且&nbsp;<code>0 &lt; x &lt;= d</code>&nbsp;。</li>
</ul>

<p>除此以外，你从下标&nbsp;<code>i</code> 跳到下标 <code>j</code>&nbsp;需要满足：<code>arr[i] &gt; arr[j]</code>&nbsp;且 <code>arr[i] &gt; arr[k]</code>&nbsp;，其中下标&nbsp;<code>k</code>&nbsp;是所有 <code>i</code>&nbsp;到 <code>j</code>&nbsp;之间的数字（更正式的，<code>min(i, j) &lt; k &lt; max(i, j)</code>）。</p>

<p>你可以选择数组的任意下标开始跳跃。请你返回你 <strong>最多</strong>&nbsp;可以访问多少个下标。</p>

<p>请注意，任何时刻你都不能跳到数组的外面。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/meta-chart.jpeg" style="height: 419px; width: 633px;"></p>

<pre><strong>输入：</strong>arr = [6,4,14,6,8,13,9,7,10,6,12], d = 2
<strong>输出：</strong>4
<strong>解释：</strong>你可以从下标 10 出发，然后如上图依次经过 10 --&gt; 8 --&gt; 6 --&gt; 7 。
注意，如果你从下标 6 开始，你只能跳到下标 7 处。你不能跳到下标 5 处因为 13 &gt; 9 。你也不能跳到下标 4 处，因为下标 5 在下标 4 和 6 之间且 13 &gt; 9 。
类似的，你不能从下标 3 处跳到下标 2 或者下标 1 处。
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>arr = [3,3,3,3,3], d = 3
<strong>输出：</strong>1
<strong>解释：</strong>你可以从任意下标处开始且你永远无法跳到任何其他坐标。
</pre>

<p><strong>示例 3：</strong></p>

<pre><strong>输入：</strong>arr = [7,6,5,4,3,2,1], d = 1
<strong>输出：</strong>7
<strong>解释：</strong>从下标 0 处开始，你可以按照数值从大到小，访问所有的下标。
</pre>

<p><strong>示例 4：</strong></p>

<pre><strong>输入：</strong>arr = [7,1,7,1,7,1], d = 2
<strong>输出：</strong>2
</pre>

<p><strong>示例 5：</strong></p>

<pre><strong>输入：</strong>arr = [66], d = 1
<strong>输出：</strong>1
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= arr.length &lt;= 1000</code></li>
	<li><code>1 &lt;= arr[i] &lt;= 10^5</code></li>
	<li><code>1 &lt;= d &lt;= arr.length</code></li>
</ul>

## 解题思路（中文）

### 方法一：记忆化搜索

> **思考**
>
> 从 $i$ 只能跳到距离不超过 $d$、严格更矮、且中间没有更高柱的位置，求从任意起点能访问的最多下标。 $n \le 1000$，记忆化 $\textit{dfs}(i)$：向左右扫描直到越界、超距或遇到不低于自己的柱，递归取最大访问数再加一。每个起点取最大。

我们设计一个函数 $\textit{dfs}(i)$，表示从下标 $i$ 开始跳跃能够访问的最大下标数。我们可以枚举 $i$ 的所有合法的跳跃目标 $j$，即 $i - d \leq j \leq i + d$，并且 $\textit{arr}[i] > \textit{arr}[j]$。对于每个合法的 $j$，我们可以递归地计算 $\textit{dfs}(j)$，并取其中的最大值。最终的答案即为所有 $i$ 的 $\textit{dfs}(i)$ 的最大值。

我们可以使用记忆化搜索来优化这个过程，即使用一个数组 $f$ 记录每个下标的 $\textit{dfs}$ 值，避免重复计算。

时间复杂度 $O(nd)$，空间复杂度 $O(n)$。其中 $n$ 为数组 $\textit{arr}$ 的长度。

## Solution Explanation (English)

### Solution 1: Memoized Search

> **Thinking**
>
> From $i$ we may jump at most $d$ away to a strictly shorter index with nothing taller in between; we want the longest visit from any start. $n \le 1000$ allows memoized $\textit{dfs}(i)$: scan left and right until we leave the window or meet a bar that is not shorter, recurse, and add one. The answer is the maximum over starts.

We design a function $\textit{dfs}(i)$ to represent the maximum number of indices that can be visited starting from index $i$. We enumerate all valid jump targets $j$ for $i$, where $i - d \leq j \leq i + d$ and $\textit{arr}[i] > \textit{arr}[j]$. For each valid $j$, we recursively compute $\textit{dfs}(j)$ and take the maximum among them. The final answer is the maximum value of $\textit{dfs}(i)$ over all indices $i$.

We can use memoized search to optimize this process, that is, use an array $f$ to record the value of $\textit{dfs}$ for each index and avoid repeated computation.

The time complexity is $O(nd)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{arr}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入柱高数组 arr 与步距 d"]) --> A["记忆化数组 f[i] 记录从 i 出发最多访问数"]
    A --> B["枚举每个起点 i 调用 dfs(i)"]
    B --> C["向左、向右扫描步距 ≤ d 的下标 j"]
    C --> D{"遇到 arr[j] ≥ arr[i]?"}
    D -->|"是"| E["停止该方向扫描"]
    D -->|"否"| F["转移 ans = max(ans, 1 + dfs(j))"]
    E --> Z(["取所有起点 dfs(i) 的最大值"])
    F --> C
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1340 Jump Game V.js](./1340%20Jump%20Game%20V.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/jump-game-v/description/
 */

/**
 * @param {number[]} arr
 * @param {number} d
 * @return {number}
 */
function maxJumps(arr, d) {
    const n = arr.length;
    const f = new Array(n).fill(0);
    const dfs = (i)=>{
        if (f[i] !== 0) {
            return f[i];
        }
        let ans = 1;
        for(let j = i - 1; j >= 0; j--){
            if (i - j > d || arr[j] >= arr[i]) {
                break;
            }
            ans = Math.max(ans, 1 + dfs(j));
        }
        for(let j = i + 1; j < n; j++){
            if (j - i > d || arr[j] >= arr[i]) {
                break;
            }
            ans = Math.max(ans, 1 + dfs(j));
        }
        f[i] = ans;
        return ans;
    };
    let ans = 0;
    for(let i = 0; i < n; i++){
        ans = Math.max(ans, dfs(i));
    }
    return ans;
}
```

### Go

> 源码：[1340 Jump Game V.go](./1340%20Jump%20Game%20V.go)

```go
// @desc see:https://leetcode.com/problems/jump-game-v/description/

func maxJumps(arr []int, d int) (ans int) {
	n := len(arr)
	f := make([]int, n)
	var dfs func(int) int
	dfs = func(i int) int {
		if f[i] != 0 {
			return f[i]
		}
		ans := 1
		for j := i - 1; j >= 0; j-- {
			if i-j > d || arr[j] >= arr[i] {
				break
			}
			ans = max(ans, 1+dfs(j))
		}
		for j := i + 1; j < n; j++ {
			if j-i > d || arr[j] >= arr[i] {
				break
			}
			ans = max(ans, 1+dfs(j))
		}
		f[i] = ans
		return ans
	}
	for i := 0; i < n; i++ {
		ans = max(ans, dfs(i))
	}
	return
}
```

### Rust

> 源码：[1340 Jump Game V.rs](./1340%20Jump%20Game%20V.rs)

```rust
// @desc see:https://leetcode.com/problems/jump-game-v/description/

impl Solution {
    pub fn max_jumps(arr: Vec<i32>, d: i32) -> i32 {
        fn dfs(i: usize, n: usize, d: usize, arr: &[i32], f: &mut Vec<i32>) -> i32 {
            if f[i] != 0 {
                return f[i];
            }
            let mut ans = 1;
            let mut j = (i as isize) - 1;
            while j >= 0 {
                if i - (j as usize) > d || arr[j as usize] >= arr[i] {
                    break;
                }
                ans = ans.max(1 + dfs(j as usize, n, d, arr, f));
                j -= 1;
            }
            j = (i as isize) + 1;
            while (j as usize) < n {
                if j as usize - i > d || arr[j as usize] >= arr[i] {
                    break;
                }
                ans = ans.max(1 + dfs(j as usize, n, d, arr, f));
                j += 1;
            }
            f[i] = ans;
            ans
        }
        let n = arr.len();
        let d = d as usize;
        let mut f = vec![0; n];
        let mut ans = 0;
        for i in 0..n {
            ans = ans.max(dfs(i, n, d, &arr, &mut f));
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1340](https://leetcode.cn/problems/jump-game-v/description/) · [LeetCode #1340](https://leetcode.com/problems/jump-game-v/description/)。
