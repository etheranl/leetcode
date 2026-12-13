# [1526. 形成目标数组的子数组最少增加次数 (Minimum Number of Increments on Subarrays to Form a Target Array)](https://leetcode.cn/problems/minimum-number-of-increments-on-subarrays-to-form-a-target-array/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`栈`、`贪心`、`数组`、`动态规划`、`单调栈`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-number-of-increments-on-subarrays-to-form-a-target-array/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-number-of-increments-on-subarrays-to-form-a-target-array/description/) | 源码：[JavaScript](./1526%20Minimum%20Number%20of%20Increments%20on%20Subarrays%20to%20Form%20a%20Target%20Array.js) · [Go](./1526%20Minimum%20Number%20of%20Increments%20on%20Subarrays%20to%20Form%20a%20Target%20Array.go) · [Rust](./1526%20Minimum%20Number%20of%20Increments%20on%20Subarrays%20to%20Form%20a%20Target%20Array.rs)

## 题目描述

<p>给你一个整数数组&nbsp;<code>target</code>&nbsp;和一个数组&nbsp;<code>initial</code>&nbsp;，<code>initial</code>&nbsp;数组与 <code>target</code>&nbsp; 数组有同样的大小，且一开始全部为 0 。</p>

<p>一次操作中，你可以从&nbsp;<code>initial</code> 数组中选择 <strong>任何</strong> 子数组，并将每个值加 <code>1</code>。</p>

<p>返回从&nbsp;<code>initial</code>&nbsp;数组构造&nbsp;<code>target</code>&nbsp;数组的最少操作次数。</p>

<p>答案保证在 32 位整数以内。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>target = [1,2,3,2,1]
<strong>输出：</strong>3
<strong>解释：</strong>我们需要至少 3 次操作从 intial 数组得到 target 数组。
[0,0,0,0,0] 将下标为 0 到 4&nbsp;的元素（包含二者）加 1 。
[1,1,1,1,1] 将下标为 1 到 3 的元素（包含二者）加 1 。
[1,2,2,2,1] 将下标为 2 的元素增加 1 。
[1,2,3,2,1] 得到了目标数组。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>target = [3,1,1,2]
<strong>输出：</strong>4
<strong>解释：</strong>(initial)[0,0,0,0] -&gt; [1,1,1,1] -&gt; [1,1,1,2] -&gt; [2,1,1,2] -&gt; [3,1,1,2] (target) 。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>target = [3,1,5,4,2]
<strong>输出：</strong>7
<strong>解释：</strong>(initial)[0,0,0,0,0] -&gt; [1,1,1,1,1] -&gt; [2,1,1,1,1] -&gt; [3,1,1,1,1] 
                                  -&gt; [3,1,2,2,2] -&gt; [3,1,3,3,2] -&gt; [3,1,4,4,2] -&gt; [3,1,5,4,2] (target)。
</pre>

<p><strong>示例 4：</strong></p>

<pre>
<strong>输入：</strong>target = [1,1,1,1]
<strong>输出：</strong>1
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= target.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= target[i] &lt;= 10<sup>5</sup></code></li>
	<li>输入保证答案在 32 位整数范围内。</li>
</ul>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 每次可将一段连续下标同时加一，要把全零数组变成 $\textit{target}$。 $n$ 与 $\textit{target}[i]$ 均可达 $10^5$，不能按高度一层层模拟。
>
> 一次覆盖 $[i,j]$ 的操作，对前缀 $\textit{target}[0..i]$ 而言，等价于在更短前缀的最优方案上，仅当 $\textit{target}[i]$ 高于左侧时才多出高度差这么多次。因此 $f[i]=f[i-1]+\max(0,\textit{target}[i]-\textit{target}[i-1])$，而 $f[0]=\textit{target}[0]$。递推只用到前一项，压缩成一次相邻差扫描即可。

我们定义 $f[i]$ 表示得到 $\textit{target}[0,..i]$ 的最少操作次数，初始时 $f[0] = \textit{target}[0]$。

对于 $\textit{target}[i]$，如果 $\textit{target}[i] \leq \textit{target}[i-1]$，则 $f[i] = f[i-1]$；否则 $f[i] = f[i-1] + \textit{target}[i] - \textit{target}[i-1]$。

最终答案即为 $f[n-1]$。

我们注意到 $f[i]$ 只与 $f[i-1]$ 有关，因此可以只用一个变量来维护操作次数。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为数组 $\textit{target}$ 的长度。

相似题目：

- [3229. 使数组等于目标数组所需的最少操作次数](https://github.com/doocs/leetcode/blob/main/solution/3200-3299/3229.Minimum%20Operations%20to%20Make%20Array%20Equal%20to%20Target/README.md)

## Solution Explanation (English)

### Solution 1: Dynamic Programming

> **Thinking**
>
> Each operation increments a contiguous range; we must turn zeros into $\textit{target}$. Both $n$ and $\textit{target}[i]$ can be $10^5$, so building the array layer by layer is impossible.
>
> An increment covering $[i,j]$ contributes to the prefix $\textit{target}[0..i]$ only when $\textit{target}[i]$ exceeds its left neighbor. Hence $f[i]=f[i-1]+\max(0,\textit{target}[i]-\textit{target}[i-1])$ with $f[0]=\textit{target}[0]$. The recurrence depends on the previous value alone, so a scan of adjacent rises is enough.

We define $f[i]$ as the minimum number of operations required to obtain $\textit{target}[0,..i]$, initially setting $f[0] = \textit{target}[0]$.

For $\textit{target}[i]$, if $\textit{target}[i] \leq \textit{target}[i-1]$, then $f[i] = f[i-1]$; otherwise, $f[i] = f[i-1] + \textit{target}[i] - \textit{target}[i-1]$.

The final answer is $f[n-1]$.

We notice that $f[i]$ only depends on $f[i-1]$, so we can maintain the operation count using just one variable.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{target}$.

Similar problems:

- [3229. Minimum Operations to Make Array Equal to Target](https://github.com/doocs/leetcode/blob/main/solution/3200-3299/3229.Minimum%20Operations%20to%20Make%20Array%20Equal%20to%20Target/README_EN.md)

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 target 数组"]) --> A["初始化操作次数 f = target[0]，i = 1"]
    A --> B{"i 小于 target.length?"}
    B -->|"是"| C{"target[i] 大于 target[i - 1]?"}
    C -->|"是"| D["累加高度差 f += target[i] - target[i - 1]"]
    C -->|"否"| E["不增加操作，i++ 继续"]
    D --> E
    E --> B
    B -->|"否"| Z(["返回最少增加次数 f"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1526 Minimum Number of Increments on Subarrays to Form a Target Array.js](./1526%20Minimum%20Number%20of%20Increments%20on%20Subarrays%20to%20Form%20a%20Target%20Array.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-number-of-increments-on-subarrays-to-form-a-target-array/description/
 */

/**
 * @param {number[]} target
 * @return {number}
 */
function minNumberOperations(target) {
    let f = target[0];
    for(let i = 1; i < target.length; ++i){
        if (target[i] > target[i - 1]) {
            f += target[i] - target[i - 1];
        }
    }
    return f;
}
```

### Go

> 源码：[1526 Minimum Number of Increments on Subarrays to Form a Target Array.go](./1526%20Minimum%20Number%20of%20Increments%20on%20Subarrays%20to%20Form%20a%20Target%20Array.go)

```go
// @desc see:https://leetcode.com/problems/minimum-number-of-increments-on-subarrays-to-form-a-target-array/description/

func minNumberOperations(target []int) int {
	f := target[0]
	for i, x := range target[1:] {
		if x > target[i] {
			f += x - target[i]
		}
	}
	return f
}
```

### Rust

> 源码：[1526 Minimum Number of Increments on Subarrays to Form a Target Array.rs](./1526%20Minimum%20Number%20of%20Increments%20on%20Subarrays%20to%20Form%20a%20Target%20Array.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-number-of-increments-on-subarrays-to-form-a-target-array/description/

impl Solution {
    pub fn min_number_operations(target: Vec<i32>) -> i32 {
        let mut f = target[0];
        for i in 1..target.len() {
            if target[i] > target[i - 1] {
                f += target[i] - target[i - 1];
            }
        }
        f
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1526](https://leetcode.cn/problems/minimum-number-of-increments-on-subarrays-to-form-a-target-array/description/) · [LeetCode #1526](https://leetcode.com/problems/minimum-number-of-increments-on-subarrays-to-form-a-target-array/description/)。
