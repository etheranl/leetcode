# [1732. 找到最高海拔 (Find the Highest Altitude)](https://leetcode.cn/problems/find-the-highest-altitude/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/find-the-highest-altitude/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-the-highest-altitude/description/) | 源码：[JavaScript](./1732%20Find%20the%20Highest%20Altitude.js) · [Go](./1732%20Find%20the%20Highest%20Altitude.go) · [Rust](./1732%20Find%20the%20Highest%20Altitude.rs)

## 题目描述

<p>有一个自行车手打算进行一场公路骑行，这条路线总共由 <code>n + 1</code> 个不同海拔的点组成。自行车手从海拔为 <code>0</code> 的点 <code>0</code> 开始骑行。</p>

<p>给你一个长度为 <code>n</code> 的整数数组 <code>gain</code> ，其中 <code>gain[i]</code> 是点 <code>i</code> 和点 <code>i + 1</code> 的 <strong>净海拔高度差</strong>（<code>0 <= i < n</code>）。请你返回 <strong>最高点的海拔</strong> 。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>gain = [-5,1,5,0,-7]
<b>输出：</b>1
<b>解释：</b>海拔高度依次为 [0,-5,-4,1,1,-6] 。最高海拔为 1 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>gain = [-4,-3,-2,-1,4,3,2]
<b>输出：</b>0
<b>解释：</b>海拔高度依次为 [0,-4,-7,-9,-10,-6,-3,-1] 。最高海拔为 0 。
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == gain.length</code></li>
	<li><code>1 <= n <= 100</code></li>
	<li><code>-100 <= gain[i] <= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：前缀和（差分数组）

> **思考**
>
> $\textit{gain}$ 是相邻海拔之差，起点海拔为 $0$。最高点即差分数组前缀和的最大值。
>
> 从 $0$ 起累加 $\textit{gain}$，同步记录前缀最大值。

我们假设每个点的海拔为 $h_i$，由于 $\textit{gain}[i]$ 表示第 $i$ 个点和第 $i + 1$ 个点的海拔差，因此 $\textit{gain}[i] = h_{i + 1} - h_i$。那么：

$$
\sum_{i = 0}^{n-1} \textit{gain}[i] = h_1 - h_0 + h_2 - h_1 + \cdots + h_n - h_{n - 1} = h_n - h_0 = h_n
$$

即：

$$
h_{i+1} = \sum_{j = 0}^{i} \textit{gain}[j]
$$

可以发现，每个点的海拔都可以通过前缀和的方式计算出来。因此，我们只需要遍历一遍数组，求出前缀和的最大值，即为最高点的海拔。

> 实际上题目中的 $\textit{gain}$ 数组是一个差分数组，对差分数组求前缀和即可得到原海拔数组。然后求出原海拔数组的最大值即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为数组 $\textit{gain}$ 的长度。

## Solution Explanation (English)

### Solution 1: Prefix Sum (Difference Array)

> **Thinking**
>
> $\textit{gain}$ stores consecutive altitude differences from a start of $0$. The highest point is the maximum prefix sum of that difference array.
>
> Accumulate $\textit{gain}$ from $0$ and keep the running maximum.

We assume the altitude of each point is $h_i$. Since $\textit{gain}[i]$ represents the altitude difference between the $i$th point and the $(i + 1)$th point, we have $\textit{gain}[i] = h_{i + 1} - h_i$. Therefore:

$$
\sum_{i = 0}^{n-1} \textit{gain}[i] = h_1 - h_0 + h_2 - h_1 + \cdots + h_n - h_{n - 1} = h_n - h_0 = h_n
$$

which implies:

$$
h_{i+1} = \sum_{j = 0}^{i} \textit{gain}[j]
$$

We can see that the altitude of each point can be calculated through the prefix sum. Therefore, we only need to traverse the array once, find the maximum value of the prefix sum, which is the highest altitude.

> In fact, the $\textit{gain}$ array in the problem is a difference array. The prefix sum of the difference array gives the original altitude array. Then find the maximum value of the original altitude array.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{gain}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入海拔变化数组 gain"]) --> A["初始化当前海拔 h = 0，最高海拔 ans = 0"]
    A --> B["遍历每个差值 v"]
    B --> C["累加当前海拔 h += v"]
    C --> D["更新最高海拔 ans = max(ans, h)"]
    D --> B
    B --> Z(["返回最高海拔 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1732 Find the Highest Altitude.js](./1732%20Find%20the%20Highest%20Altitude.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-the-highest-altitude/description/
 */

/**
 * @param {number[]} gain
 * @return {number}
 */
var largestAltitude = function (gain) {
    let ans = 0;
    let h = 0;
    for (const v of gain) {
        h += v;
        ans = Math.max(ans, h);
    }
    return ans;
};
```

### Go

> 源码：[1732 Find the Highest Altitude.go](./1732%20Find%20the%20Highest%20Altitude.go)

```go
// @desc see:https://leetcode.com/problems/find-the-highest-altitude/description/

func largestAltitude(gain []int) (ans int) {
	h := 0
	for _, v := range gain {
		h += v
		if ans < h {
			ans = h
		}
	}
	return
}
```

### Rust

> 源码：[1732 Find the Highest Altitude.rs](./1732%20Find%20the%20Highest%20Altitude.rs)

```rust
// @desc see:https://leetcode.com/problems/find-the-highest-altitude/description/

impl Solution {
    pub fn largest_altitude(gain: Vec<i32>) -> i32 {
        let mut ans = 0;
        let mut h = 0;
        for v in gain.iter() {
            h += v;
            ans = ans.max(h);
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1732](https://leetcode.cn/problems/find-the-highest-altitude/description/) · [LeetCode #1732](https://leetcode.com/problems/find-the-highest-altitude/description/)。
