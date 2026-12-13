# [1566. 重复至少 K 次且长度为 M 的模式 (Detect Pattern of Length M Repeated K or More Times)](https://leetcode.cn/problems/detect-pattern-of-length-m-repeated-k-or-more-times/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`枚举`
>
> [力扣中文题面](https://leetcode.cn/problems/detect-pattern-of-length-m-repeated-k-or-more-times/description/) · [LeetCode 英文题面](https://leetcode.com/problems/detect-pattern-of-length-m-repeated-k-or-more-times/description/) | 源码：[JavaScript](./1566%20Detect%20Pattern%20of%20Length%20M%20Repeated%20K%20or%20More%20Times.js) · [Go](./1566%20Detect%20Pattern%20of%20Length%20M%20Repeated%20K%20or%20More%20Times.go) · [Rust](./1566%20Detect%20Pattern%20of%20Length%20M%20Repeated%20K%20or%20More%20Times.rs)

## 题目描述

<p>给你一个正整数数组 <code>arr</code>，请你找出一个长度为 <code>m</code> 且在数组中至少重复 <code>k</code> 次的模式。</p>

<p><strong>模式</strong> 是由一个或多个值组成的子数组（连续的子序列），<strong>连续</strong> 重复多次但 <strong>不重叠</strong> 。 模式由其长度和重复次数定义。</p>

<p>如果数组中存在至少重复 <code>k</code> 次且长度为 <code>m</code> 的模式，则返回 <code>true</code> ，否则返回&nbsp; <code>false</code> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>arr = [1,2,4,4,4,4], m = 1, k = 3
<strong>输出：</strong>true
<strong>解释：</strong>模式 <strong>(4)</strong> 的长度为 1 ，且连续重复 4 次。注意，模式可以重复 k 次或更多次，但不能少于 k 次。
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>arr = [1,2,1,2,1,1,1,3], m = 2, k = 2
<strong>输出：</strong>true
<strong>解释：</strong>模式 <strong>(1,2)</strong> 长度为 2 ，且连续重复 2 次。另一个符合题意的模式是 <strong>(2,1) </strong>，同样重复 2 次。
</pre>

<p><strong>示例 3：</strong></p>

<pre><strong>输入：</strong>arr = [1,2,1,2,1,3], m = 2, k = 3
<strong>输出：</strong>false
<strong>解释：</strong>模式 <strong>(1,2)</strong> 长度为 2 ，但是只连续重复 2 次。不存在长度为 2 且至少重复 3 次的模式。
</pre>

<p><strong>示例 4：</strong></p>

<pre><strong>输入：</strong>arr = [1,2,3,1,2], m = 2, k = 2
<strong>输出：</strong>false
<strong>解释：</strong>模式 <strong>(1,2)</strong> 出现 2 次但并不连续，所以不能算作连续重复 2 次。
</pre>

<p><strong>示例 5：</strong></p>

<pre><strong>输入：</strong>arr = [2,2,2,2], m = 2, k = 3
<strong>输出：</strong>false
<strong>解释：</strong>长度为 2 的模式只有 <strong>(2,2)</strong> ，但是只连续重复 2 次。注意，不能计算重叠的重复次数。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= arr.length &lt;= 100</code></li>
	<li><code>1 &lt;= arr[i] &lt;= 100</code></li>
	<li><code>1 &lt;= m&nbsp;&lt;= 100</code></li>
	<li><code>2 &lt;= k&nbsp;&lt;= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：一次遍历

> **思考**
>
> 判断是否存在长度为 $m$ 且至少重复 $k$ 次的模式。 $n$ 很小，枚举起点再核对也可以，但可用一次扫描。
>
> 模式重复 $k$ 次，等价于存在连续 $(k-1)m$ 个位置满足 $a_i=a_{i-m}$。从下标 $m$ 起累计该相等关系，一旦达到目标长度即成功；不相等则清零。

首先，如果数组的长度小于 $m \times k$，那么肯定不存在长度为 $m$ 且至少重复 $k$ 次的模式，直接返回 $\textit{false}$。

接下来，我们定义一个变量 $\textit{cnt}$ 来记录当前连续重复的次数，如果数组存在连续的 $(k - 1) \times m$ 个元素 $a_i$，使得 $a_i = a_{i - m}$，那么我们就找到了一个长度为 $m$ 且至少重复 $k$ 次的模式，返回 $\textit{true}$。否则，我们将 $\textit{cnt}$ 置为 $0$，继续遍历数组。

最后，如果遍历完数组都没有找到符合条件的模式，返回 $\textit{false}$。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是数组的长度。

## Solution Explanation (English)

### Solution 1: Single Traversal

> **Thinking**
>
> Decide whether a pattern of length $m$ repeats at least $k$ times. $n$ is tiny, so trying every start would work, yet one scan is enough.
>
> $k$ repeats mean $(k-1)m$ consecutive indices satisfy $a_i=a_{i-m}$. From index $m$ onward accumulate that equality and succeed at the target count; a mismatch resets the counter.

First, if the length of the array is less than $m \times k$, then there is definitely no pattern of length $m$ that repeats at least $k$ times, so we directly return $\textit{false}$.

Next, we define a variable $\textit{cnt}$ to record the current count of consecutive repetitions. If there are $(k - 1) \times m$ consecutive elements $a_i$ in the array such that $a_i = a_{i - m}$, then we have found a pattern of length $m$ that repeats at least $k$ times, and we return $\textit{true}$. Otherwise, we reset $\textit{cnt}$ to $0$ and continue traversing the array.

Finally, if we finish traversing the array without finding a pattern that meets the conditions, we return $\textit{false}$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 arr、m 与 k"]) --> A{"数组长度 小于 m × k?"}
    A -->|"是"| B(["返回 false"])
    A -->|"否"| C["设目标计数 target = (k - 1) × m，cnt = 0"]
    C --> D["从 i = m 遍历，判断 arr[i] == arr[i - m]?"]
    D -->|"是"| E{"cnt 加 1 后等于 target?"}
    D -->|"否"| F["重置 cnt = 0，继续遍历"]
    E -->|"是"| G(["返回 true"])
    E -->|"否"| D
    F --> D
    D -->|"遍历结束"| Z(["返回 false"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1566 Detect Pattern of Length M Repeated K or More Times.js](./1566%20Detect%20Pattern%20of%20Length%20M%20Repeated%20K%20or%20More%20Times.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/detect-pattern-of-length-m-repeated-k-or-more-times/description/
 */

/**
 * @param {number[]} arr
 * @param {number} m
 * @param {number} k
 * @return {boolean}
 */
function containsPattern(arr, m, k) {
    if (arr.length < m * k) {
        return false;
    }
    const target = (k - 1) * m;
    let cnt = 0;
    for(let i = m; i < arr.length; ++i){
        if (arr[i] === arr[i - m]) {
            if (++cnt === target) {
                return true;
            }
        } else {
            cnt = 0;
        }
    }
    return false;
}
```

### Go

> 源码：[1566 Detect Pattern of Length M Repeated K or More Times.go](./1566%20Detect%20Pattern%20of%20Length%20M%20Repeated%20K%20or%20More%20Times.go)

```go
// @desc see:https://leetcode.com/problems/detect-pattern-of-length-m-repeated-k-or-more-times/description/

func containsPattern(arr []int, m int, k int) bool {
	cnt, target := 0, (k-1)*m
	for i := m; i < len(arr); i++ {
		if arr[i] == arr[i-m] {
			cnt++
			if cnt == target {
				return true
			}
		} else {
			cnt = 0
		}
	}
	return false
}
```

### Rust

> 源码：[1566 Detect Pattern of Length M Repeated K or More Times.rs](./1566%20Detect%20Pattern%20of%20Length%20M%20Repeated%20K%20or%20More%20Times.rs)

```rust
// @desc see:https://leetcode.com/problems/detect-pattern-of-length-m-repeated-k-or-more-times/description/

impl Solution {
    pub fn contains_pattern(arr: Vec<i32>, m: i32, k: i32) -> bool {
        let m = m.cast_unsigned();
        let k = k.cast_unsigned();
        let required = m * (k - 1);
        let mut length = 0;

        for (old, new) in arr.iter().zip(&arr[m as usize..]) {
            if old == new {
                length += 1;

                if length >= required {
                    return true;
                }
            } else {
                length = 0;
            }
        }

        false
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1566](https://leetcode.cn/problems/detect-pattern-of-length-m-repeated-k-or-more-times/description/) · [LeetCode #1566](https://leetcode.com/problems/detect-pattern-of-length-m-repeated-k-or-more-times/description/)。
