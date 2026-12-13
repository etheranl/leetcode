# [3117. 划分数组得到最小的值之和 (Minimum Sum of Values by Dividing Array)](https://leetcode.cn/problems/minimum-sum-of-values-by-dividing-array/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`位运算`、`线段树`、`队列`、`数组`、`二分查找`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-sum-of-values-by-dividing-array/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-sum-of-values-by-dividing-array/description/) | 源码：[JavaScript](./3117%20Minimum%20Sum%20of%20Values%20by%20Dividing%20Array.js) · [Go](./3117%20Minimum%20Sum%20of%20Values%20by%20Dividing%20Array.go) · [Rust](./3117%20Minimum%20Sum%20of%20Values%20by%20Dividing%20Array.rs)

## 题目描述

<p>给你两个数组 <code>nums</code> 和 <code>andValues</code>，长度分别为 <code>n</code> 和 <code>m</code>。</p>

<p>数组的 <strong>值 </strong>等于该数组的 <strong>最后一个 </strong>元素。</p>

<p>你需要将 <code>nums</code> 划分为 <code>m</code> 个 <strong>不相交的连续 </strong><span data-keyword="subarray-nonempty">子数组</span>，对于第 <code>i<sup>th</sup></code> 个子数组 <code>[l<sub>i</sub>, r<sub>i</sub>]</code>，子数组元素的按位&nbsp;<code>AND</code>&nbsp;运算结果等于 <code>andValues[i]</code>，换句话说，对所有的 <code>1 &lt;= i &lt;= m</code>，<code>nums[l<sub>i</sub>] &amp; nums[l<sub>i</sub> + 1] &amp; ... &amp; nums[r<sub>i</sub>] == andValues[i]</code> ，其中 <code>&amp;</code> 表示按位&nbsp;<code>AND</code>&nbsp;运算符。</p>

<p>返回将 <code>nums</code> 划分为 <code>m</code> 个子数组所能得到的可能的 <strong>最小 </strong>子数组 <strong>值</strong> 之和。如果无法完成这样的划分，则返回 <code>-1</code> 。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,4,3,3,2], andValues = [0,3,3,2]</span></p>

<p><strong>输出：</strong> <span class="example-io">12</span></p>

<p><strong>解释：</strong></p>

<p>唯一可能的划分方法为：</p>

<ol>
	<li><code>[1,4]</code> 因为 <code>1 &amp; 4 == 0</code></li>
	<li><code>[3]</code> 因为单元素子数组的按位 <code>AND</code> 结果就是该元素本身</li>
	<li><code>[3]</code> 因为单元素子数组的按位 <code>AND</code> 结果就是该元素本身</li>
	<li><code>[2]</code> 因为单元素子数组的按位 <code>AND</code> 结果就是该元素本身</li>
</ol>

<p>这些子数组的值之和为 <code>4 + 3 + 3 + 2 = 12</code></p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [2,3,5,7,7,7,5], andValues = [0,7,5]</span></p>

<p><strong>输出：</strong> <span class="example-io">17</span></p>

<p><strong>解释：</strong></p>

<p>划分 <code>nums</code> 的三种方式为：</p>

<ol>
	<li><code>[[2,3,5],[7,7,7],[5]]</code> 其中子数组的值之和为 <code>5 + 7 + 5 = 17</code></li>
	<li><code>[[2,3,5,7],[7,7],[5]]</code> 其中子数组的值之和为 <code>7 + 7 + 5 = 19</code></li>
	<li><code>[[2,3,5,7,7],[7],[5]]</code> 其中子数组的值之和为 <code>7 + 7 + 5 = 19</code></li>
</ol>

<p>子数组值之和的最小可能值为 <code>17</code></p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,2,3,4], andValues = [2]</span></p>

<p><strong>输出：</strong> <span class="example-io">-1</span></p>

<p><strong>解释：</strong></p>

<p>整个数组 <code>nums</code> 的按位 <code>AND</code> 结果为 <code>0</code>。由于无法将 <code>nums</code> 划分为单个子数组使得元素的按位 <code>AND</code> 结果为 <code>2</code>，因此返回 <code>-1</code>。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n == nums.length &lt;= 10<sup>4</sup></code></li>
	<li><code>1 &lt;= m == andValues.length &lt;= min(n, 10)</code></li>
	<li><code>1 &lt;= nums[i] &lt; 10<sup>5</sup></code></li>
	<li><code>0 &lt;= andValues[j] &lt; 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：记忆化搜索

> **思考**
>
> 需要把数组划成 $m$ 段，使第 $j$ 段的按位与恰为 $\textit{andValues}[j]$，并最小化各段右端元素之和。枚举所有分割点是指数级的。
>
> 按位与只减不增，一旦当前段的与值已经小于目标便可剪枝。状态可由「当前位置、已完成段数、当前段累积与」唯一确定，且与值种类约为 $O(\log M)$。
>
> 因此记忆化 $\textit{dfs}(i,j,a)$：将 $a$ 与 $\textit{nums}[i]$ 相与后，或继续延长本段，或在与值恰好等于目标时截断并加上 $\textit{nums}[i]$。剩余长度不足或越界则返回无穷大。

我们设计一个函数 $\textit{dfs}(i, j, a)$，表示从第 $i$ 个元素开始，当前已经划分了 $j$ 个子数组，且当前待划分的子数组的按位与结果为 $a$ 的情况下，所能得到的可能的最小子数组值之和。那么答案就是 $\textit{dfs}(0, 0, -1)$。

函数 $\textit{dfs}(i, j, a)$ 的执行过程如下：

- 如果 $n - i < m - j$，那么说明剩下的元素不足以划分出 $m - j$ 个子数组，返回 $+\infty$。
- 如果 $j = m$，那么说明已经划分出了 $m$ 个子数组，此时判断 $i = n$ 是否成立，如果成立返回 $0$，否则返回 $+\infty$。
- 否则，我们将 $a$ 与 $\textit{nums}[i]$ 进行按位与操作，得到新的 $a$。如果 $a < \textit{andValues}[j]$，那么说明当前待划分的子数组的按位与结果不满足要求，返回 $+\infty$。否则，我们有两种选择：
    - 不划分当前元素，即 $\textit{dfs}(i + 1, j, a)$。
    - 划分当前元素，即 $\textit{dfs}(i + 1, j + 1, -1) + \textit{nums}[i]$。
- 返回上述两种选择的最小值。

为了避免重复计算，我们使用记忆化搜索的方法，将 $\textit{dfs}(i, j, a)$ 的结果存储在一个哈希表中。

时间复杂度 $O(nm \log M)$，空间复杂度 $O(nm \log M)$。其中 $n$ 和 $m$ 分别是数组 $\textit{nums}$ 和 $\textit{andValues}$ 的长度；而 $M$ 是数组 $\textit{nums}$ 中的最大值，本题中 $M \leq 10^5$。

## Solution Explanation (English)

### Solution 1: Memoization Search

> **Thinking**
>
> The array must be split into $m$ segments whose AND equals $\textit{andValues}[j]$, minimizing the sum of segment endpoints. Enumerating every cut is exponential.
>
> AND only loses bits, so a segment can be abandoned once it drops below the target. The state (index, finished segments, running AND) is unique, and distinct AND values are $O(\log M)$.
>
> Memoize $\textit{dfs}(i,j,a)$: AND in $\textit{nums}[i]$, then either extend the segment or, when the AND matches the target, cut and add $\textit{nums}[i]$. Return infinity when too few elements remain or the AND undershoots.

We design a function $\textit{dfs}(i, j, a)$, which represents the possible minimum sum of subarray values that can be obtained starting from the $i$-th element, with $j$ subarrays already divided, and the bitwise AND result of the current subarray to be divided is $a$. The answer is $\textit{dfs}(0, 0, -1)$.

The execution process of the function $\textit{dfs}(i, j, a)$ is as follows:

- If $n - i < m - j$, it means that the remaining elements are not enough to divide into $m - j$ subarrays, return $+\infty$.
- If $j = m$, it means that $m$ subarrays have been divided. At this time, check whether $i = n$ holds. If it holds, return $0$, otherwise return $+\infty$.
- Otherwise, we perform a bitwise AND operation on $a$ and $\textit{nums}[i]$ to get a new $a$. If $a < \textit{andValues}[j]$, it means that the bitwise AND result of the current subarray to be divided does not meet the requirements, return $+\infty$. Otherwise, we have two choices:
    - Do not divide the current element, i.e., $\textit{dfs}(i + 1, j, a)$.
    - Divide the current element, i.e., $\textit{dfs}(i + 1, j + 1, -1) + \textit{nums}[i]$.
- Return the minimum of the above two choices.

To avoid repeated calculations, we use the method of memoization search and store the result of $\textit{dfs}(i, j, a)$ in a hash table.

The time complexity is $O(nm \log M)$, and the space complexity is $O(nm \log M)$, where $n$ and $m$ are the lengths of the arrays $\textit{nums}$ and $\textit{andValues}$ respectively; and $M$ is the maximum value in the array $\textit{nums}$, in this problem $M \leq 10^5$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums 与目标与值 andValues"]) --> A["记忆化 dfs(i, j, a) 处理位置 i 与第 j 段"]
    A --> B["更新当前段累积按位与 a &= nums[i]"]
    B --> C{"当前段长度或越界剪枝?"}
    C -->|"否"| D["分支一: 不截断继续延长 dfs(i+1, j, a)"]
    D --> E{"a 恰好等于 andValues[j]?"}
    E -->|"是"| F["分支二: 截断并加 nums[i] 转移 dfs(i+1, j+1, 全1)"]
    E -->|"否"| G["仅取分支一结果"]
    F --> Z(["取两分支最小值记忆化返回"])
    G --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3117 Minimum Sum of Values by Dividing Array.js](./3117%20Minimum%20Sum%20of%20Values%20by%20Dividing%20Array.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-sum-of-values-by-dividing-array/description/
 */

/**
 * @param {number[]} nums
 * @param {number[]} andValues
 * @return {number}
 */
function minimumValueSum(nums, andValues) {
    const [n, m] = [
        nums.length,
        andValues.length
    ];
    const f = new Map();
    const dfs = (i, j, a)=>{
        if (n - i < m - j) {
            return Infinity;
        }
        if (j === m) {
            return i === n ? 0 : Infinity;
        }
        a &= nums[i];
        if (a < andValues[j]) {
            return Infinity;
        }
        const key = BigInt(i) << 36n | BigInt(j) << 32n | BigInt(a);
        if (f.has(key)) {
            return f.get(key);
        }
        let ans = dfs(i + 1, j, a);
        if (a === andValues[j]) {
            ans = Math.min(ans, dfs(i + 1, j + 1, -1) + nums[i]);
        }
        f.set(key, ans);
        return ans;
    };
    const ans = dfs(0, 0, -1);
    return ans >= Infinity ? -1 : ans;
}
```

### Go

> 源码：[3117 Minimum Sum of Values by Dividing Array.go](./3117%20Minimum%20Sum%20of%20Values%20by%20Dividing%20Array.go)

```go
// @desc see:https://leetcode.com/problems/minimum-sum-of-values-by-dividing-array/description/

func minimumValueSum(nums []int, andValues []int) int {
	n, m := len(nums), len(andValues)
	f := map[int]int{}
	const inf int = 1 << 29
	var dfs func(i, j, a int) int
	dfs = func(i, j, a int) int {
		if n-i < m-j {
			return inf
		}
		if j == m {
			if i == n {
				return 0
			}
			return inf
		}
		a &= nums[i]
		if a < andValues[j] {
			return inf
		}
		key := i<<36 | j<<32 | a
		if v, ok := f[key]; ok {
			return v
		}
		ans := dfs(i+1, j, a)
		if a == andValues[j] {
			ans = min(ans, dfs(i+1, j+1, -1)+nums[i])
		}
		f[key] = ans
		return ans
	}
	if ans := dfs(0, 0, -1); ans < inf {
		return ans
	}
	return -1
}
```

### Rust

> 源码：[3117 Minimum Sum of Values by Dividing Array.rs](./3117%20Minimum%20Sum%20of%20Values%20by%20Dividing%20Array.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-sum-of-values-by-dividing-array/description/

use std::collections::HashMap;

impl Solution {
    pub fn minimum_value_sum(nums: Vec<i32>, and_values: Vec<i32>) -> i32 {
        const INF: i32 = 1 << 29;
        let mut memo: HashMap<u64, i32> = HashMap::new();

        fn dfs(
            i: usize,
            j: usize,
            mut a: i32,
            nums: &[i32],
            and_values: &[i32],
            memo: &mut HashMap<u64, i32>,
        ) -> i32 {
            let (n, m) = (nums.len(), and_values.len());
            if n - i < m - j {
                return INF;
            }
            if j == m {
                return if i == n { 0 } else { INF };
            }
            a &= nums[i];
            if a < and_values[j] {
                return INF;
            }
            let key = ((i as u64) << 36) | ((j as u64) << 32) | (a as u32 as u64);
            if let Some(&v) = memo.get(&key) {
                return v;
            }
            let mut ans = dfs(i + 1, j, a, nums, and_values, memo);
            if a == and_values[j] {
                ans = ans.min(dfs(i + 1, j + 1, -1, nums, and_values, memo) + nums[i]);
            }
            memo.insert(key, ans);
            ans
        }

        let ans = dfs(0, 0, -1, &nums, &and_values, &mut memo);
        if ans < INF { ans } else { -1 }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3117](https://leetcode.cn/problems/minimum-sum-of-values-by-dividing-array/description/) · [LeetCode #3117](https://leetcode.com/problems/minimum-sum-of-values-by-dividing-array/description/)。
