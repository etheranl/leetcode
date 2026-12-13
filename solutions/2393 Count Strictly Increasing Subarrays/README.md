# [2393. 严格递增的子数组个数 (Count Strictly Increasing Subarrays) 🔒](https://leetcode.cn/problems/count-strictly-increasing-subarrays/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`数学`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/count-strictly-increasing-subarrays/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-strictly-increasing-subarrays/description/) | 源码：[JavaScript](./2393%20Count%20Strictly%20Increasing%20Subarrays.js) · [Go](./2393%20Count%20Strictly%20Increasing%20Subarrays.go) · [Rust](./2393%20Count%20Strictly%20Increasing%20Subarrays.rs)

## 题目描述

<p>给定一个由&nbsp;<strong>正整数&nbsp;</strong>组成的数组 <code>nums</code> 。</p>

<p>返回&nbsp;<em><strong>严格递增&nbsp;</strong>顺序的 </em><code>nums</code><em>&nbsp;<strong>子数组&nbsp;</strong>的数目。</em></p>

<p data-group="1-1"><strong>子数组&nbsp;</strong>是数组的一部分，且是&nbsp;<strong>连续 </strong>的。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1:</strong></p>

<pre>
<strong>输入:</strong> nums = [1,3,5,4,4,6]
<strong>输出:</strong> 10
<strong>解释:</strong> 严格递增的子数组如下:
- 长度为 1 的子数组: [1], [3], [5], [4], [4], [6]。
- 长度为 2 的子数组: [1,3], [3,5], [4,6]。
- 长度为 3 的子数组: [1,3,5]。
子数组的总数是 6 + 3 + 1 = 10。
</pre>

<p><strong class="example">示例 2:</strong></p>

<pre>
<strong>输入:</strong> nums = [1,2,3,4,5]
<strong>输出:</strong> 15
<strong>解释:</strong> 每个子数组都严格递增。我们可以取 15 个子数组。
</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>6</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：枚举

> **思考**
>
> 统计严格递增的连续子数组。以右端点分类后，长度由当前递增段决定，不必枚举左端。
>
> 维护以当前元素结尾的递增长度 $\textit{cnt}$：比前一个大则加一，否则重置为 $1$，并累加 $\textit{cnt}$。

我们可以枚举以每个元素结尾的严格递增子数组的个数，然后将它们累加起来即可。

我们用一个变量 $\textit{cnt}$ 来记录以当前元素结尾的严格递增子数组的个数，初始时 $\textit{cnt} = 1$。然后我们从第二个元素开始遍历数组，如果当前元素大于前一个元素，那么 $\textit{cnt}$ 就可以加 $1$，否则 $\textit{cnt}$ 重置为 $1$。此时，以当前元素结尾的严格递增子数组的个数就是 $\textit{cnt}$，我们将其累加到答案中即可。

遍历结束后，返回答案即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为数组的长度。

## Solution Explanation (English)

### Solution 1: Enumeration

> **Thinking**
>
> Count contiguous strictly increasing subarrays. Grouped by the right end, the count is the current run length; left ends need not be enumerated.
>
> Keep the increasing length $\textit{cnt}$ ending here: grow it when the value rises, else reset to $1$, and add $\textit{cnt}$ to the answer.

We can enumerate the number of strictly increasing subarrays ending at each element and then sum them up.

We use a variable $\textit{cnt}$ to record the number of strictly increasing subarrays ending at the current element, initially $\textit{cnt} = 1$. Then we traverse the array starting from the second element. If the current element is greater than the previous element, then $\textit{cnt}$ can be incremented by $1$. Otherwise, $\textit{cnt}$ is reset to $1$. At this point, the number of strictly increasing subarrays ending at the current element is $\textit{cnt}$, and we add it to the answer.

After the traversal, return the answer.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["初始化总数 ans = 1，当前递增长度 cnt = 1"]
    A --> B["从下标 1 开始顺序遍历 nums[i]"]
    B --> C{"nums[i - 1] 小于 nums[i]?"}
    C -->|"是"| D["递增延续，cnt 加 1"]
    C -->|"否"| E["递增中断，重置 cnt = 1"]
    D --> F["累加结尾贡献 ans += cnt"]
    E --> F
    F --> Z(["遍历结束，返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2393 Count Strictly Increasing Subarrays.js](./2393%20Count%20Strictly%20Increasing%20Subarrays.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-strictly-increasing-subarrays/description/
 */

function countSubarrays(nums) {
    let [ans, cnt] = [
        1,
        1
    ];
    for(let i = 1; i < nums.length; ++i){
        if (nums[i - 1] < nums[i]) {
            ++cnt;
        } else {
            cnt = 1;
        }
        ans += cnt;
    }
    return ans;
}
```

### Go

> 源码：[2393 Count Strictly Increasing Subarrays.go](./2393%20Count%20Strictly%20Increasing%20Subarrays.go)

```go
// @desc see:https://leetcode.com/problems/count-strictly-increasing-subarrays/description/

func countSubarrays(nums []int) int64 {
	ans, cnt := 1, 1
	for i, x := range nums[1:] {
		if nums[i] < x {
			cnt++
		} else {
			cnt = 1
		}
		ans += cnt
	}
	return int64(ans)
}
```

### Rust

> 源码：[2393 Count Strictly Increasing Subarrays.rs](./2393%20Count%20Strictly%20Increasing%20Subarrays.rs)

```rust
// @desc see:https://leetcode.com/problems/count-strictly-increasing-subarrays/description/

impl Solution {
    pub fn count_subarrays(nums: Vec<i32>) -> i64 {
        let mut ans = 1i64;
        let mut cnt = 1i64;
        for i in 1..nums.len() {
            if nums[i - 1] < nums[i] {
                cnt += 1;
            } else {
                cnt = 1;
            }
            ans += cnt;
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2393](https://leetcode.cn/problems/count-strictly-increasing-subarrays/description/) · [LeetCode #2393](https://leetcode.com/problems/count-strictly-increasing-subarrays/description/)。
