# [1770. 执行乘法运算的最大分数 (Maximum Score from Performing Multiplication Operations)](https://leetcode.cn/problems/maximum-score-from-performing-multiplication-operations/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-score-from-performing-multiplication-operations/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-score-from-performing-multiplication-operations/description/) | 源码：[JavaScript](./1770%20Maximum%20Score%20from%20Performing%20Multiplication%20Operations.js) · [Go](./1770%20Maximum%20Score%20from%20Performing%20Multiplication%20Operations.go) · [Rust](./1770%20Maximum%20Score%20from%20Performing%20Multiplication%20Operations.rs)

## 题目描述

<p>给你两个长度分别 <code>n</code> 和 <code>m</code> 的整数数组 <code>nums</code> 和 <code>multipliers</code><strong> </strong>，其中 <code>n &gt;= m</code> ，数组下标 <strong>从 1 开始</strong> 计数。</p>

<p>初始时，你的分数为 <code>0</code> 。你需要执行恰好 <code>m</code> 步操作。在第 <code>i</code> 步操作（<strong>从 1 开始</strong> 计数）中，需要：</p>

<ul>
	<li>选择数组 <code>nums</code> <strong>开头处或者末尾处</strong> 的整数 <code>x</code> 。</li>
	<li>你获得 <code>multipliers[i] * x</code> 分，并累加到你的分数中。</li>
	<li>将 <code>x</code> 从数组 <code>nums</code> 中移除。</li>
</ul>

<p>在执行<em> </em><code>m</code> 步操作后，返回 <strong>最大</strong> 分数<em>。</em></p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>nums = [1,2,3], multipliers = [3,2,1]
<strong>输出：</strong>14
<strong>解释：</strong>一种最优解决方案如下：
- 选择末尾处的整数 3 ，[1,2,<strong>3</strong>] ，得 3 * 3 = 9 分，累加到分数中。
- 选择末尾处的整数 2 ，[1,<strong>2</strong>] ，得 2 * 2 = 4 分，累加到分数中。
- 选择末尾处的整数 1 ，[<strong>1</strong>] ，得 1 * 1 = 1 分，累加到分数中。
总分数为 9 + 4 + 1 = 14 。</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>nums = [-5,-3,-3,-2,7,1], multipliers = [-10,-5,3,4,6]
<strong>输出：</strong>102
<strong>解释：</strong>一种最优解决方案如下：
- 选择开头处的整数 -5 ，[<strong>-5</strong>,-3,-3,-2,7,1] ，得 -5 * -10 = 50 分，累加到分数中。
- 选择开头处的整数 -3 ，[<strong>-3</strong>,-3,-2,7,1] ，得 -3 * -5 = 15 分，累加到分数中。
- 选择开头处的整数 -3 ，[<strong>-3</strong>,-2,7,1] ，得 -3 * 3 = -9 分，累加到分数中。
- 选择末尾处的整数 1 ，[-2,7,<strong>1</strong>] ，得 1 * 4 = 4 分，累加到分数中。
- 选择末尾处的整数 7 ，[-2,<strong>7</strong>] ，得 7 * 6 = 42 分，累加到分数中。
总分数为 50 + 15 - 9 + 4 + 42 = 102 。
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == nums.length</code></li>
	<li><code>m == multipliers.length</code></li>
	<li><code>1 &lt;= m &lt;= 10<sup>3</sup></code></li>
	<li><code>m &lt;= n &lt;= 10<sup>5</sup></code><code> </code></li>
	<li><code>-1000 &lt;= nums[i], multipliers[i] &lt;= 1000</code></li>
</ul>

## 解题思路（中文）

### 方法一：记忆化搜索

> **思考**
>
> 每次只能取 $\textit{nums}$ 两端之一与 $\textit{multipliers}[k]$ 相乘。 $m$ 次操作后 $\textit{nums}$ 只动两端，状态可用「左取了几个、右取了几个」描述。
>
> 记忆化 $f(i,j,k)$：左指针 $i$、右指针 $j$、第 $k$ 个乘数。转移为取左或取右，边界是 $k=m$。状态数 $O(m^2)$。

我们设计一个函数 $\textit{dfs}(i, j)$，表示从 $\textit{nums}$ 数组头部第 $i$ 个元素开始，从 $\textit{nums}$ 数组尾部第 $j$ 个元素开始，能够获得的最大分数。那么答案就是 $\textit{dfs}(0, 0)$。

函数 $\textit{dfs}(i, j)$ 的计算过程如下：

- 如果 $i \geq m$ 或者 $j \geq m$，或者 $i + j \geq m$，说明已经没有元素可以选择了，返回 $0$。
- 否则，我们可以选择 $\textit{nums}$ 数组头部第 $i$ 个元素，那么能够获取的最大分数为 $\textit{nums}[i] \times \textit{multipliers}[i + j] + \textit{dfs}(i + 1, j)$；或者我们可以选择 $\textit{nums}$ 数组尾部第 $j$ 个元素，那么能够获取的最大分数为 $\textit{nums}[n - j - 1] \times \textit{multipliers}[i + j] + \textit{dfs}(i, j + 1)$。我们取两者的最大值作为 $\textit{dfs}(i, j)$ 的返回值。

我们可以使用记忆化搜索来实现上述递归过程，其中 `f` 数组用于存储函数 $\textit{dfs}(i, j)$ 的返回值，防止重复计算。

时间复杂度 $O(m^2)$，空间复杂度 $O(m^2)$。其中 $m$ 为 $\textit{multipliers}$ 数组的长度。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Each step multiplies one end of $\textit{nums}$ by $\textit{multipliers}[k]$. After $m$ moves only the two ends change, so a state is how many were taken from the left and from the right.
>
> Memoize $f(i,j,k)$ with left index $i$, right index $j$, and multiplier $k$. Recur on taking left or right; stop at $k=m$. There are $O(m^2)$ states.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums 与 multipliers"]) --> A["定义状态 f[i][j]: 左取 i 个、右取 j 个的最大分"]
    A --> B["枚举操作步数 k = 1..m 及左取个数 i"]
    B --> C["右取个数 j = k - i，乘数 mul = multipliers[k-1]"]
    C --> D["转移: 取左端 nums[i-1]*mul 或右端 nums[n-j]*mul"]
    D --> E["在所有 i + j = m 状态中取最大值"]
    E --> Z(["返回最大分数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1770 Maximum Score from Performing Multiplication Operations.js](./1770%20Maximum%20Score%20from%20Performing%20Multiplication%20Operations.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-score-from-performing-multiplication-operations/description/
 */

/**
 * @param {number[]} nums
 * @param {number[]} multipliers
 * @return {number}
 */
function maximumScore(nums, multipliers) {
    const inf = 1 << 30;
    const n = nums.length;
    const m = multipliers.length;
    const f = new Array(m + 1).fill(0).map(()=>new Array(m + 1).fill(-inf));
    f[0][0] = 0;
    let ans = -inf;
    for(let i = 0; i <= m; ++i){
        for(let j = 0; j <= m - i; ++j){
            const k = i + j - 1;
            if (i > 0) {
                f[i][j] = Math.max(f[i][j], f[i - 1][j] + nums[i - 1] * multipliers[k]);
            }
            if (j > 0) {
                f[i][j] = Math.max(f[i][j], f[i][j - 1] + nums[n - j] * multipliers[k]);
            }
            if (i + j === m) {
                ans = Math.max(ans, f[i][j]);
            }
        }
    }
    return ans;
}
```

### Go

> 源码：[1770 Maximum Score from Performing Multiplication Operations.go](./1770%20Maximum%20Score%20from%20Performing%20Multiplication%20Operations.go)

```go
// @desc see:https://leetcode.com/problems/maximum-score-from-performing-multiplication-operations/description/

func maximumScore(nums []int, multipliers []int) int {
	n, m := len(nums), len(multipliers)
	f := make([][]int, m)
	for i := range f {
		f[i] = make([]int, m)
		for j := range f[i] {
			f[i][j] = 1 << 30
		}
	}
	var dfs func(i, j int) int
	dfs = func(i, j int) int {
		if i >= m || j >= m || i+j >= m {
			return 0
		}
		if f[i][j] != 1<<30 {
			return f[i][j]
		}
		k := i + j
		a := dfs(i+1, j) + nums[i]*multipliers[k]
		b := dfs(i, j+1) + nums[n-j-1]*multipliers[k]
		f[i][j] = max(a, b)
		return f[i][j]
	}
	return dfs(0, 0)
}
```

### Rust

> 源码：[1770 Maximum Score from Performing Multiplication Operations.rs](./1770%20Maximum%20Score%20from%20Performing%20Multiplication%20Operations.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-score-from-performing-multiplication-operations/description/

impl Solution {
    pub fn maximum_score(nums: Vec<i32>, multipliers: Vec<i32>) -> i32 {
        let n = nums.len();
        let m = multipliers.len();
        let mut cache = vec![0; m + 1].into_boxed_slice();

        for (length, &multiplier) in (n - m + 1..).zip(multipliers.iter().rev()) {
            let mut iter = cache[..=n + 1 - length].iter_mut();
            let mut target = iter.next().unwrap();

            for (start, top_right) in iter.enumerate() {
                *target = (*target + nums[start + length - 1] * multiplier).max(*top_right + nums[start] * multiplier);

                target = top_right;
            }
        }

        cache[0]
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1770](https://leetcode.cn/problems/maximum-score-from-performing-multiplication-operations/description/) · [LeetCode #1770](https://leetcode.com/problems/maximum-score-from-performing-multiplication-operations/description/)。
