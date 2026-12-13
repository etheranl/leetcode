# [2348. 全 0 子数组的数目 (Number of Zero-Filled Subarrays)](https://leetcode.cn/problems/number-of-zero-filled-subarrays/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/number-of-zero-filled-subarrays/description/) · [LeetCode 英文题面](https://leetcode.com/problems/number-of-zero-filled-subarrays/description/) | 源码：[JavaScript](./2348%20Number%20of%20Zero-Filled%20Subarrays.js) · [Go](./2348%20Number%20of%20Zero-Filled%20Subarrays.go) · [Rust](./2348%20Number%20of%20Zero-Filled%20Subarrays.rs)

## 题目描述

<p>给你一个整数数组&nbsp;<code>nums</code>&nbsp;，返回全部为&nbsp;<code>0</code>&nbsp;的&nbsp;<strong>子数组</strong>&nbsp;数目。</p>

<p><strong>子数组</strong>&nbsp;是一个数组中一段连续非空元素组成的序列。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><b>输入：</b>nums = [1,3,0,0,2,0,0,4]
<b>输出：</b>6
<b>解释：</b>
子数组 [0] 出现了 4 次。
子数组 [0,0] 出现了 2 次。
不存在长度大于 2 的全 0 子数组，所以我们返回 6 。</pre>

<p><strong>示例 2：</strong></p>

<pre><b>输入：</b>nums = [0,0,0,2,0,0]
<b>输出：</b>9
<strong>解释：
</strong>子数组 [0] 出现了 5 次。
子数组 [0,0] 出现了 3 次。
子数组 [0,0,0] 出现了 1 次。
不存在长度大于 3 的全 0 子数组，所以我们返回 9 。
</pre>

<p><strong>示例 3：</strong></p>

<pre><b>输入：</b>nums = [2,10,2019]
<b>输出：</b>0
<b>解释：</b>没有全 0 子数组，所以我们返回 0 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>-10<sup>9</sup> &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：遍历计数

> **思考**
>
> 全零子数组由连续零段决定。 $n \le 10^5$，应按段统计而非枚举两端。
>
> 扫过时维护当前连续零个数 $\textit{cnt}$：遇到 $0$ 则 $\textit{cnt}$ 加一并把 $\textit{cnt}$ 累入答案（以该位置结尾的全零段）；遇到非零则清零。

我们遍历数组 $\textit{nums}$，用变量 $\textit{cnt}$ 记录当前连续的 $0$ 的个数。那么对于当前遍历到的元素 $x$，如果 $x$ 为 $0$，则 $\textit{cnt}$ 自增 $1$，以当前 $x$ 为结尾的全 $0$ 子数组的个数为 $\textit{cnt}$，将其累加到答案中。否则，我们将 $\textit{cnt}$ 置为 $0$。

遍历结束后，返回答案即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

相似题目：

- [413. 等差数列划分](https://github.com/doocs/leetcode/blob/main/solution/0400-0499/0413.Arithmetic%20Slices/README.md)
- [1513. 仅含 1 的子串数](https://github.com/doocs/leetcode/blob/main/solution/1500-1599/1513.Number%20of%20Substrings%20With%20Only%201s/README.md)

## Solution Explanation (English)

### Solution 1: Traversal and Counting

> **Thinking**
>
> Zero-filled subarrays live inside runs of zeros. $n \le 10^5$, so we count by run instead of endpoints.
>
> Keep the current run length $\textit{cnt}$. A zero increments $\textit{cnt}$ and adds it to the answer (subarrays ending here); a nonzero resets $\textit{cnt}$.

We traverse the array $\textit{nums}$ and use a variable $\textit{cnt}$ to record the current number of consecutive $0$s. For the current element $x$ we are traversing, if $x$ is $0$, then $\textit{cnt}$ is incremented by $1$, and the number of all-zero subarrays ending with the current $x$ is $\textit{cnt}$, which we add to the answer. Otherwise, we set $\textit{cnt}$ to $0$.

After the traversal, we return the answer.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{nums}$.

Similar problems:

- [413. Arithmetic Slices](https://github.com/doocs/leetcode/blob/main/solution/0400-0499/0413.Arithmetic%20Slices/README_EN.md)
- [1513. Number of Substrings With Only 1s](https://github.com/doocs/leetcode/blob/main/solution/1500-1599/1513.Number%20of%20Substrings%20With%20Only%201s/README_EN.md)

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["初始化 ans = 0, 连续零计数 cnt = 0"]
    A --> B["遍历元素 x"]
    B --> C{"x 等于 0?"}
    C -->|"是"| D["cnt 加 1, ans 累加 cnt"]
    C -->|"否"| E["将 cnt 重置为 0"]
    D --> B
    E --> B
    B -->|"遍历结束"| Z(["返回全零子数组总数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2348 Number of Zero-Filled Subarrays.js](./2348%20Number%20of%20Zero-Filled%20Subarrays.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/number-of-zero-filled-subarrays/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function zeroFilledSubarray(nums) {
    let [ans, cnt] = [
        0,
        0
    ];
    for (const x of nums){
        if (!x) {
            ans += ++cnt;
        } else {
            cnt = 0;
        }
    }
    return ans;
}
```

### Go

> 源码：[2348 Number of Zero-Filled Subarrays.go](./2348%20Number%20of%20Zero-Filled%20Subarrays.go)

```go
// @desc see:https://leetcode.com/problems/number-of-zero-filled-subarrays/description/

func zeroFilledSubarray(nums []int) (ans int64) {
	cnt := 0
	for _, x := range nums {
		if x == 0 {
			cnt++
			ans += int64(cnt)
		} else {
			cnt = 0
		}
	}
	return
}
```

### Rust

> 源码：[2348 Number of Zero-Filled Subarrays.rs](./2348%20Number%20of%20Zero-Filled%20Subarrays.rs)

```rust
// @desc see:https://leetcode.com/problems/number-of-zero-filled-subarrays/description/

impl Solution {
    pub fn zero_filled_subarray(nums: Vec<i32>) -> i64 {
        let mut ans: i64 = 0;
        let mut cnt: i64 = 0;
        for x in nums {
            if x == 0 {
                cnt += 1;
                ans += cnt;
            } else {
                cnt = 0;
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2348](https://leetcode.cn/problems/number-of-zero-filled-subarrays/description/) · [LeetCode #2348](https://leetcode.com/problems/number-of-zero-filled-subarrays/description/)。
