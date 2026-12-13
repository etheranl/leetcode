# [896. 单调数列 (Monotonic Array)](https://leetcode.cn/problems/monotonic-array/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`
>
> [力扣中文题面](https://leetcode.cn/problems/monotonic-array/description/) · [LeetCode 英文题面](https://leetcode.com/problems/monotonic-array/description/) | 源码：[JavaScript](./896%20Monotonic%20Array.js) · [Go](./896%20Monotonic%20Array.go) · [Rust](./896%20Monotonic%20Array.rs)

## 题目描述

<p>如果数组是单调递增或单调递减的，那么它是&nbsp;<strong>单调 </strong><em>的</em>。</p>

<p>如果对于所有 <code>i &lt;= j</code>，<code>nums[i] &lt;= nums[j]</code>，那么数组 <code>nums</code> 是单调递增的。 如果对于所有 <code>i &lt;= j</code>，<code>nums[i] &gt;= nums[j]</code>，那么数组 <code>nums</code>&nbsp;是单调递减的。</p>

<p>当给定的数组 <code>nums</code>&nbsp;是单调数组时返回 <code>true</code>，否则返回 <code>false</code>。</p>

<p>&nbsp;</p>

<ol>
</ol>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,2,2,3]
<strong>输出：</strong>true
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [6,5,4,4]
<strong>输出：</strong>true
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,3,2]
<strong>输出：</strong>false
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>-10<sup>5</sup>&nbsp;&lt;= nums[i] &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：一次遍历

> **思考**
>
> 判断数组是否单调不降或不升。 $n\le 10^5$，一次遍历同时检查两种方向即可。
>
> 相邻两两比较，分别验证是否全 $\le$ 或全 $\ge$，满足其一即为单调。

遍历数组，如果出现递增或递减的情况，记录下来。判断是否出现过递增和递减的情况，如果都出现过，说明不是单调数组，返回 `false`。

否则遍历结束，说明是单调数组，返回 `true`。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为数组长度。

## Solution Explanation (English)

### Solution 1: Single Traversal

> **Thinking**
>
> Decide whether the array is monotone non-decreasing or non-increasing. $n\le 10^5$, so one pass can test both directions.
>
> Compare adjacent pairs for all $\le$ and all $\ge$; either holds iff the array is monotonic.

We traverse the array, and if an increasing or decreasing situation occurs, we record it. We then check whether both increasing and decreasing situations have occurred. If both have occurred, it means that the array is not monotonic, and we return `false`.

Otherwise, if we reach the end of the traversal, it means that the array is monotonic, and we return `true`.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数数组 nums，设 asc = false, desc = false"]) --> A["遍历相邻元素 nums[i-1] 与 nums[i]"]
    A --> B{"发现递增或递减?"}
    B -->|"nums[i-1] 小于 nums[i]"| C["置 asc = true"]
    B -->|"nums[i-1] 大于 nums[i]"| D["置 desc = true"]
    C --> E{"asc 与 desc 同时为 true?"}
    D --> E
    E -->|"是"| F(["非单调数列，返回 false"])
    E -->|"否"| Z(["遍历结束，返回 true"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[896 Monotonic Array.js](./896%20Monotonic%20Array.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/monotonic-array/description/
 */

/**
 * @param {number[]} nums
 * @return {boolean}
 */
var isMonotonic = function (nums) {
    let [asc, desc] = [false, false];
    for (let i = 1; i < nums.length; ++i) {
        if (nums[i - 1] < nums[i]) {
            asc = true;
        } else if (nums[i - 1] > nums[i]) {
            desc = true;
        }
        if (asc && desc) {
            return false;
        }
    }
    return true;
};
```

### Go

> 源码：[896 Monotonic Array.go](./896%20Monotonic%20Array.go)

```go
// @desc see:https://leetcode.com/problems/monotonic-array/description/

func isMonotonic(nums []int) bool {
	asc, desc := false, false
	for i, x := range nums[1:] {
		if nums[i] < x {
			asc = true
		} else if nums[i] > x {
			desc = true
		}
		if asc && desc {
			return false
		}
	}
	return true
}
```

### Rust

> 源码：[896 Monotonic Array.rs](./896%20Monotonic%20Array.rs)

```rust
// @desc see:https://leetcode.com/problems/monotonic-array/description/

impl Solution {
    pub fn is_monotonic(nums: Vec<i32>) -> bool {
        let mut asc = false;
        let mut desc = false;
        for i in 1..nums.len() {
            if nums[i - 1] < nums[i] {
                asc = true;
            } else if nums[i - 1] > nums[i] {
                desc = true;
            }
            if asc && desc {
                return false;
            }
        }
        true
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #896](https://leetcode.cn/problems/monotonic-array/description/) · [LeetCode #896](https://leetcode.com/problems/monotonic-array/description/)。
