# [2369. 检查数组是否存在有效划分 (Check if There is a Valid Partition For The Array)](https://leetcode.cn/problems/check-if-there-is-a-valid-partition-for-the-array/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/check-if-there-is-a-valid-partition-for-the-array/description/) · [LeetCode 英文题面](https://leetcode.com/problems/check-if-there-is-a-valid-partition-for-the-array/description/) | 源码：[JavaScript](./2369%20Check%20if%20There%20is%20a%20Valid%20Partition%20For%20The%20Array.js) · [Go](./2369%20Check%20if%20There%20is%20a%20Valid%20Partition%20For%20The%20Array.go) · [Rust](./2369%20Check%20if%20There%20is%20a%20Valid%20Partition%20For%20The%20Array.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong> 开始的整数数组 <code>nums</code> ，你必须将数组划分为一个或多个 <strong>连续</strong> 子数组。</p>

<p>如果获得的这些子数组中每个都能满足下述条件<strong> 之一</strong> ，则可以称其为数组的一种 <strong>有效</strong> 划分：</p>

<ol>
	<li>子数组 <strong>恰</strong> 由 <code>2</code> 个相等元素组成，例如，子数组 <code>[2,2]</code> 。</li>
	<li>子数组 <strong>恰</strong> 由 <code>3</code> 个相等元素组成，例如，子数组 <code>[4,4,4]</code> 。</li>
	<li>子数组 <strong>恰</strong> 由 <code>3</code> 个连续递增元素组成，并且相邻元素之间的差值为 <code>1</code> 。例如，子数组 <code>[3,4,5]</code> ，但是子数组 <code>[1,3,5]</code> 不符合要求。</li>
</ol>

<p>如果数组 <strong>至少</strong> 存在一种有效划分，返回 <code>true</code><em> </em>，否则，返回 <code>false</code> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [4,4,4,5,6]
<strong>输出：</strong>true
<strong>解释：</strong>数组可以划分成子数组 [4,4] 和 [4,5,6] 。
这是一种有效划分，所以返回 true 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,1,1,2]
<strong>输出：</strong>false
<strong>解释：</strong>该数组不存在有效划分。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>6</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：记忆化搜索

> **思考**
>
> 划分由「两相等」「三相等」或「三连续递增」组成。 $n \le 10^5$，递归划分会重叠。从下标 $i$ 出发是否合法只取决于 $i$ 之后的后缀。
>
> 记忆化 $\textit{dfs}(i)$：尝试长度 $2$ 或 $3$ 的合法块并跳到块末。越界视为成功。

我们设计一个函数 $\textit{dfs}(i)$，表示从下标 $i$ 开始是否存在一种有效划分。那么答案就是 $\textit{dfs}(0)$。

函数 $\textit{dfs}(i)$ 的执行过程如下：

- 如果 $i \ge n$，返回 $\textit{true}$。
- 如果 $i$ 和 $i+1$ 下标的元素相等，那么可以选择将 $i$ 和 $i+1$ 作为一个子数组，递归调用 $\textit{dfs}(i+2)$。
- 如果 $i$, $i+1$ 和 $i+2$ 下标的元素相等，那么可以选择将 $i$, $i+1$ 和 $i+2$ 作为一个子数组，递归调用 $\textit{dfs}(i+3)$。
- 如果 $i$, $i+1$ 和 $i+2$ 下标的元素依次递增 $1$，那么可以选择将 $i$, $i+1$ 和 $i+2$ 作为一个子数组，递归调用 $\textit{dfs}(i+3)$。
- 如果上述情况都不满足，返回 $\textit{false}$，否则返回 $\textit{true}$。

即：

$$
dfs(i) = \textit{OR}
\begin{cases}
\textit{true},&i \ge n\\
dfs(i+2),&i+1 < n\ \text{and}\ \textit{nums}[i] = \textit{nums}[i+1]\\
dfs(i+3),&i+2 < n\ \text{and}\ \textit{nums}[i] = \textit{nums}[i+1] = \textit{nums}[i+2]\\
dfs(i+3),&i+2 < n\ \text{and}\ \textit{nums}[i+1] - \textit{nums}[i] = 1\ \text{and}\ \textit{nums}[i+2] - \textit{nums}[i+1] = 1
\end{cases}
$$

为了避免重复计算，我们使用记忆化搜索的方法。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为数组的长度。

## Solution Explanation (English)

### Solution 1: Memoization Search

> **Thinking**
>
> A partition uses two equals, three equals, or three consecutive increases. $n \le 10^5$ makes naive recursion overlap. Validity from index $i$ depends only on the suffix.
>
> Memoize $\textit{dfs}(i)$: try a legal block of length $2$ or $3$ and jump to its end. Past $n$ is success.

We design a function $\textit{dfs}(i)$, which represents whether there is a valid partition starting from index $i$. So the answer is $\textit{dfs}(0)$.

The execution process of the function $\textit{dfs}(i)$ is as follows:

- If $i \ge n$, return $\textit{true}$.
- If the elements at index $i$ and $i+1$ are equal, we can choose to make $i$ and $i+1$ a subarray, and recursively call $\textit{dfs}(i+2)$.
- If the elements at index $i$, $i+1$ and $i+2$ are equal, we can choose to make $i$, $i+1$ and $i+2$ a subarray, and recursively call $\textit{dfs}(i+3)$.
- If the elements at index $i$, $i+1$ and $i+2$ increase by $1$ in turn, we can choose to make $i$, $i+1$ and $i+2$ a subarray, and recursively call $\textit{dfs}(i+3)$.
- If none of the above conditions are met, return $\textit{false}$, otherwise return $\textit{true}$.

That is:

$$
dfs(i) = \textit{OR}
\begin{cases}
\textit{true},&i \ge n\\
dfs(i+2),&i+1 < n\ \text{and}\ \textit{nums}[i] = \textit{nums}[i+1]\\
dfs(i+3),&i+2 < n\ \text{and}\ \textit{nums}[i] = \textit{nums}[i+1] = \textit{nums}[i+2]\\
dfs(i+3),&i+2 < n\ \text{and}\ \textit{nums}[i+1] - \textit{nums}[i] = 1\ \text{and}\ \textit{nums}[i+2] - \textit{nums}[i+1] = 1
\end{cases}
$$

To avoid repeated calculations, we use the method of memoization search.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["初始化记忆化数组 f, 调用 dfs(0)"]
    A --> B{"下标 i ≥ n?"}
    B -->|"是"| C(["返回 true"])
    B -->|"否"| D{"检查前缀长 2 相等, 或长 3 相等/递增?"}
    D -->|"可取长 2"| E["递归检验 dfs(i + 2)"]
    D -->|"可取长 3"| F["递归检验 dfs(i + 3)"]
    E --> G["记录备忘录 f[i] 并返回布尔结果"]
    F --> G
    D -->|"均不满足"| G
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2369 Check if There is a Valid Partition For The Array.js](./2369%20Check%20if%20There%20is%20a%20Valid%20Partition%20For%20The%20Array.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/check-if-there-is-a-valid-partition-for-the-array/description/
 */

/**
 * @param {number[]} nums
 * @return {boolean}
 */
function validPartition(nums) {
    const n = nums.length;
    const f = Array(n).fill(-1);
    const dfs = (i)=>{
        if (i >= n) {
            return true;
        }
        if (f[i] !== -1) {
            return f[i] === 1;
        }
        const a = i + 1 < n && nums[i] == nums[i + 1];
        const b = i + 2 < n && nums[i] == nums[i + 1] && nums[i + 1] == nums[i + 2];
        const c = i + 2 < n && nums[i + 1] - nums[i] == 1 && nums[i + 2] - nums[i + 1] == 1;
        f[i] = a && dfs(i + 2) || (b || c) && dfs(i + 3) ? 1 : 0;
        return f[i] == 1;
    };
    return dfs(0);
}
```

### Go

> 源码：[2369 Check if There is a Valid Partition For The Array.go](./2369%20Check%20if%20There%20is%20a%20Valid%20Partition%20For%20The%20Array.go)

```go
// @desc see:https://leetcode.com/problems/check-if-there-is-a-valid-partition-for-the-array/description/

func validPartition(nums []int) bool {
	n := len(nums)
	f := make([]int, n)
	for i := range f {
		f[i] = -1
	}
	var dfs func(int) bool
	dfs = func(i int) bool {
		if i == n {
			return true
		}
		if f[i] != -1 {
			return f[i] == 1
		}
		a := i+1 < n && nums[i] == nums[i+1]
		b := i+2 < n && nums[i] == nums[i+1] && nums[i+1] == nums[i+2]
		c := i+2 < n && nums[i+1]-nums[i] == 1 && nums[i+2]-nums[i+1] == 1
		f[i] = 0
		if a && dfs(i+2) || b && dfs(i+3) || c && dfs(i+3) {
			f[i] = 1
		}
		return f[i] == 1
	}
	return dfs(0)
}
```

### Rust

> 源码：[2369 Check if There is a Valid Partition For The Array.rs](./2369%20Check%20if%20There%20is%20a%20Valid%20Partition%20For%20The%20Array.rs)

```rust
// @desc see:https://leetcode.com/problems/check-if-there-is-a-valid-partition-for-the-array/description/

impl Solution {
    pub fn valid_partition(nums: Vec<i32>) -> bool {
        let mut cache = (false, false, true);
        let mut prev = (0, 0);

        for num in nums {
            cache = (
                cache.1,
                cache.2,
                (cache.1 && prev.1 == num)
                    || (cache.0
                        && ((prev.0 == prev.1 && prev.1 == num) || (prev.0 + 1 == prev.1 && prev.1 + 1 == num))),
            );

            prev = (prev.1, num);
        }

        cache.2
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2369](https://leetcode.cn/problems/check-if-there-is-a-valid-partition-for-the-array/description/) · [LeetCode #2369](https://leetcode.com/problems/check-if-there-is-a-valid-partition-for-the-array/description/)。
