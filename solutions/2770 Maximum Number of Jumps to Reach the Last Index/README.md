# [2770. 达到末尾下标所需的最大跳跃次数 (Maximum Number of Jumps to Reach the Last Index)](https://leetcode.cn/problems/maximum-number-of-jumps-to-reach-the-last-index/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-number-of-jumps-to-reach-the-last-index/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-number-of-jumps-to-reach-the-last-index/description/) | 源码：[JavaScript](./2770%20Maximum%20Number%20of%20Jumps%20to%20Reach%20the%20Last%20Index.js) · [Go](./2770%20Maximum%20Number%20of%20Jumps%20to%20Reach%20the%20Last%20Index.go) · [Rust](./2770%20Maximum%20Number%20of%20Jumps%20to%20Reach%20the%20Last%20Index.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong> 开始、由 <code>n</code> 个整数组成的数组 <code>nums</code> 和一个整数 <code>target</code> 。</p>

<p>你的初始位置在下标 <code>0</code> 。在一步操作中，你可以从下标 <code>i</code> 跳跃到任意满足下述条件的下标 <code>j</code> ：</p>

<ul>
	<li><code>0 &lt;= i &lt; j &lt; n</code></li>
	<li><code>-target &lt;= nums[j] - nums[i] &lt;= target</code></li>
</ul>

<p>返回到达下标 <code>n - 1</code> 处所需的 <strong>最大跳跃次数</strong> 。</p>

<p>如果无法到达下标 <code>n - 1</code> ，返回 <code>-1</code> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>nums = [1,3,6,4,1,2], target = 2
<strong>输出：</strong>3
<strong>解释：</strong>要想以最大跳跃次数从下标 0 到下标 n - 1 ，可以按下述跳跃序列执行操作：
- 从下标 0 跳跃到下标 1 。 
- 从下标 1 跳跃到下标 3 。 
- 从下标 3 跳跃到下标 5 。 
可以证明，从 0 到 n - 1 的所有方案中，不存在比 3 步更长的跳跃序列。因此，答案是 3 。 </pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>nums = [1,3,6,4,1,2], target = 3
<strong>输出：</strong>5
<strong>解释：</strong>要想以最大跳跃次数从下标 0 到下标 n - 1 ，可以按下述跳跃序列执行操作：
- 从下标 0 跳跃到下标 1 。 
- 从下标 1 跳跃到下标 2 。 
- 从下标 2 跳跃到下标 3 。 
- 从下标 3 跳跃到下标 4 。 
- 从下标 4 跳跃到下标 5 。 
可以证明，从 0 到 n - 1 的所有方案中，不存在比 5 步更长的跳跃序列。因此，答案是 5 。 </pre>

<p><strong>示例 3：</strong></p>

<pre><strong>输入：</strong>nums = [1,3,6,4,1,2], target = 0
<strong>输出：</strong>-1
<strong>解释：</strong>可以证明不存在从 0 到 n - 1 的跳跃序列。因此，答案是 -1 。 
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= nums.length == n &lt;= 1000</code></li>
	<li><code>-10<sup>9</sup>&nbsp;&lt;= nums[i]&nbsp;&lt;= 10<sup>9</sup></code></li>
	<li><code>0 &lt;= target &lt;= 2 * 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：记忆化搜索

> **思考**
>
> 从 $0$ 跳到末下标，一步要求值差的绝对值不超过 $\textit{target}$，求最多跳数。 $n\le 1000$，若用最短路思想会得到最少跳数，与题意相反。
>
> $\textit{dfs}(i)$ 为从 $i$ 出发的最多跳数：枚举合法的 $j>i$ 取 $1+\textit{dfs}(j)$ 的最大，到终点为 $0$，无路则为负无穷。记忆化后若结果为负则返回 $-1$。

对于每个位置 $i$，我们考虑向后搜索能跳到的位置 $j$，如果满足 $|\textit{nums}[i] - \textit{nums}[j]| \leq \textit{target}$，那么我们就可以从 $i$ 跳到 $j$，并且从 $j$ 开始继续向后搜索。

因此，我们设计一个函数 $\textit{dfs}(i)$，表示从位置 $i$ 开始跳跃到末尾下标所需的最大跳跃次数。那么答案就是 $\textit{dfs}(0)$。

函数 $\textit{dfs}(i)$ 的计算过程如下：

- 如果 $i = n - 1$，那么我们已经到达了末尾下标，不需要跳跃，因此返回 $0$；
- 否则，我们需要枚举从位置 $i$ 开始能跳到的位置 $j$，并计算从 $j$ 开始跳跃到末尾下标所需的最大跳跃次数，那么 $\textit{dfs}(i)$ 就等于所有 $\textit{dfs}(j)$ 中的最大值加 $1$。如果不存在从 $i$ 开始能跳到的位置 $j$，那么 $\textit{dfs}(i) = -\infty$。

为了避免重复计算，我们可以使用记忆化搜索。

时间复杂度 $O(n^2)$，空间复杂度 $O(n)$。其中 $n$ 是数组的长度。

## Solution Explanation (English)

### Solution 1: Memoization

> **Thinking**
>
> Jump from index $0$ to the end, each step requiring an absolute difference at most $\textit{target}$, and maximize the number of jumps. $n\le 1000$; a shortest-path formulation would minimize jumps instead.
>
> $\textit{dfs}(i)$ is the most jumps from $i$: take $1+\textit{dfs}(j)$ over legal $j>i$, $0$ at the end, and $-\infty$ when no jump exists. If the memoized value is negative, return $-1$.

For each position $i$, we consider to jump to position $j$ which satisfies $|\textit{nums}[i] - \textit{nums}[j]| \leq \textit{target}$. Then we can jump from $i$ to $j$, and continue to jump from $j$ to the end.

Therefore, we design a function $\textit{dfs}(i)$, which represents the maximum number of jumps needed to jump to the end index starting from position $i$. Then the answer is $\textit{dfs}(0)$.

The calculation process of function $\textit{dfs}(i)$ is as follows:

- If $i = n - 1$, then we have reached the end index and no jumps are required, so return $0$;
- Otherwise, we need to enumerate the positions $j$ that can be jumped from position $i$, and calculate the maximum number of jumps needed to jump to the end index starting from $j$, then $\textit{dfs}(i)$ is equal to the maximum value of all $\textit{dfs}(j)$ plus $1$. If there is no position $j$ that can be jumped from $i$, then $\textit{dfs}(i) = -\infty$.

To avoid duplicate calculations, we can use memoization.

The time complexity is $O(n^2)$, and the space complexity is $O(n)$, where $n$ is the length of array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums 与差值上限 target"]) --> A["定义记忆化 dfs(i)：到终点 n-1 返回 0"]
    A --> B["初始化 f[i] = 负无穷，枚举后续下标 j 大于 i"]
    B --> C{"|nums[i] - nums[j]| ≤ target?"}
    C -->|"是"| D["更新 f[i] = max(f[i], 1 + dfs(j))"]
    C -->|"否"| E{"j 是否枚举完毕?"}
    D --> E
    E -->|"否"| B
    E -->|"是"| Z(["若 dfs(0) 小于 0 返回 -1，否则返回 dfs(0)"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2770 Maximum Number of Jumps to Reach the Last Index.js](./2770%20Maximum%20Number%20of%20Jumps%20to%20Reach%20the%20Last%20Index.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-number-of-jumps-to-reach-the-last-index/description/
 */

/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number}
 */
function maximumJumps(nums, target) {
    const n = nums.length;
    const f = Array(n).fill(-1);
    const dfs = (i)=>{
        if (i === n - 1) {
            return 0;
        }
        if (f[i] !== -1) {
            return f[i];
        }
        f[i] = -(1 << 30);
        for(let j = i + 1; j < n; ++j){
            if (Math.abs(nums[i] - nums[j]) <= target) {
                f[i] = Math.max(f[i], 1 + dfs(j));
            }
        }
        return f[i];
    };
    const ans = dfs(0);
    return ans < 0 ? -1 : ans;
}
```

### Go

> 源码：[2770 Maximum Number of Jumps to Reach the Last Index.go](./2770%20Maximum%20Number%20of%20Jumps%20to%20Reach%20the%20Last%20Index.go)

```go
// @desc see:https://leetcode.com/problems/maximum-number-of-jumps-to-reach-the-last-index/description/

func maximumJumps(nums []int, target int) int {
	n := len(nums)
	f := make([]int, n)
	for i := range f {
		f[i] = -1
	}
	var dfs func(int) int
	dfs = func(i int) int {
		if i == n-1 {
			return 0
		}
		if f[i] != -1 {
			return f[i]
		}
		f[i] = -(1 << 30)
		for j := i + 1; j < n; j++ {
			if abs(nums[i]-nums[j]) <= target {
				f[i] = max(f[i], 1+dfs(j))
			}
		}
		return f[i]
	}
	ans := dfs(0)
	if ans < 0 {
		return -1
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

> 源码：[2770 Maximum Number of Jumps to Reach the Last Index.rs](./2770%20Maximum%20Number%20of%20Jumps%20to%20Reach%20the%20Last%20Index.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-number-of-jumps-to-reach-the-last-index/description/

impl Solution {
    pub fn maximum_jumps(nums: Vec<i32>, target: i32) -> i32 {
        let n = nums.len();
        let mut f = vec![-1; n];

        fn dfs(i: usize, nums: &Vec<i32>, target: i32, f: &mut Vec<i32>) -> i32 {
            if i == nums.len() - 1 {
                return 0;
            }
            if f[i] != -1 {
                return f[i];
            }
            f[i] = -(1 << 30);
            for j in i + 1..nums.len() {
                if (nums[i] - nums[j]).abs() <= target {
                    f[i] = f[i].max(1 + dfs(j, nums, target, f));
                }
            }
            f[i]
        }

        let ans = dfs(0, &nums, target, &mut f);
        if ans < 0 {
            -1
        } else {
            ans
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2770](https://leetcode.cn/problems/maximum-number-of-jumps-to-reach-the-last-index/description/) · [LeetCode #2770](https://leetcode.com/problems/maximum-number-of-jumps-to-reach-the-last-index/description/)。
