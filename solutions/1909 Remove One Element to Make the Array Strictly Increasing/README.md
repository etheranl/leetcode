# [1909. 删除一个元素使数组严格递增 (Remove One Element to Make the Array Strictly Increasing)](https://leetcode.cn/problems/remove-one-element-to-make-the-array-strictly-increasing/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`
>
> [力扣中文题面](https://leetcode.cn/problems/remove-one-element-to-make-the-array-strictly-increasing/description/) · [LeetCode 英文题面](https://leetcode.com/problems/remove-one-element-to-make-the-array-strictly-increasing/description/) | 源码：[JavaScript](./1909%20Remove%20One%20Element%20to%20Make%20the%20Array%20Strictly%20Increasing.js) · [Go](./1909%20Remove%20One%20Element%20to%20Make%20the%20Array%20Strictly%20Increasing.go) · [Rust](./1909%20Remove%20One%20Element%20to%20Make%20the%20Array%20Strictly%20Increasing.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong> 开始的整数数组 <code>nums</code> ，如果 <strong>恰好</strong> 删除 <strong>一个</strong> 元素后，数组 <strong>严格递增</strong> ，那么请你返回 <code>true</code> ，否则返回 <code>false</code> 。如果数组本身已经是严格递增的，请你也返回 <code>true</code> 。</p>

<p>数组 <code>nums</code> 是 <strong>严格递增</strong> 的定义为：对于任意下标的 <code>1 &lt;= i &lt; nums.length</code> 都满足 <code>nums[i - 1] &lt; nums[i]</code> 。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre><b>输入：</b>nums = [1,2,<strong>10</strong>,5,7]
<b>输出：</b>true
<b>解释：</b>从 nums 中删除下标 2 处的 10 ，得到 [1,2,5,7] 。
[1,2,5,7] 是严格递增的，所以返回 true 。
</pre>

<p><strong>示例 2：</strong></p>

<pre><b>输入：</b>nums = [2,3,1,2]
<b>输出：</b>false
<b>解释：</b>
[3,1,2] 是删除下标 0 处元素后得到的结果。
[2,1,2] 是删除下标 1 处元素后得到的结果。
[2,3,2] 是删除下标 2 处元素后得到的结果。
[2,3,1] 是删除下标 3 处元素后得到的结果。
没有任何结果数组是严格递增的，所以返回 false 。</pre>

<p><strong>示例 3：</strong></p>

<pre><b>输入：</b>nums = [1,1,1]
<b>输出：</b>false
<b>解释：</b>删除任意元素后的结果都是 [1,1] 。
[1,1] 不是严格递增的，所以返回 false 。
</pre>

<p><strong>示例 4：</strong></p>

<pre><b>输入：</b>nums = [1,2,3]
<b>输出：</b>true
<b>解释：</b>[1,2,3] 已经是严格递增的，所以返回 true 。
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= nums.length &lt;= 1000</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 1000</code></li>
</ul>

## 解题思路（中文）

### 方法一：遍历

> **思考**
>
> 枚举删除位置再检查严格递增需要 $O(n^2)$。 $n$ 通常不超过 $10^3$ 量级时尚可，但只需删除至多一个元素，破坏点至多一处。
>
> 从左扫描第一个满足 $\textit{nums}[i]\ge \textit{nums}[i+1]$ 的下标 $i$，此后只需验证「删 $i$」或「删 $i+1$」之一能使全数组严格递增。
>
> 线性检查跳过被删下标即可，不必真的改写数组。若无破坏点，删除任一端点仍成立。

我们可以遍历数组，找到第一个不满足 $\textit{nums}[i] < \textit{nums}[i+1]$ 的位置 $i$，然后检查删除 $i$ 或者 $i+1$ 后的数组是否严格递增，如果是则返回 $\textit{true}$，否则返回 $\textit{false}$。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Traversal

> **Thinking**
>
> Trying every deletion and rechecking order is $O(n^2)$. At most one deletion is allowed, so there is at most one descent.
>
> Scan to the first $i$ with $\textit{nums}[i]\ge \textit{nums}[i+1]$. It suffices to test deleting $i$ or deleting $i+1$.
>
> Each test walks the array once while skipping that index. If no descent exists either deletion still works.

We can traverse the array to find the first position $i$ where $\textit{nums}[i] < \textit{nums}[i+1]$ is not satisfied. Then, we check if the array is strictly increasing after removing either $i$ or $i+1$. If it is, we return $\textit{true}$; otherwise, we return $\textit{false}$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数数组 nums"]) --> A["从左向右扫描找到首个破坏点 nums[i] ≥ nums[i+1]"]
    A --> B{"是否存在破坏点?"}
    B -->|"否"| C(["数组已严格递增，返回 true"])
    B -->|"是"| D["定义 check(k): 跳过下标 k 验证其余元素是否严格递增"]
    D --> E{"check(i) 或 check(i+1) 成立?"}
    E -->|"是"| F(["返回 true"])
    E -->|"否"| Z(["返回 false"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1909 Remove One Element to Make the Array Strictly Increasing.js](./1909%20Remove%20One%20Element%20to%20Make%20the%20Array%20Strictly%20Increasing.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/remove-one-element-to-make-the-array-strictly-increasing/description/
 */

/**
 * @param {number[]} nums
 * @return {boolean}
 */
function canBeIncreasing(nums) {
    const n = nums.length;
    const check = (k)=>{
        let pre = 0;
        for(let i = 0; i < n; ++i){
            if (i === k) {
                continue;
            }
            if (pre >= nums[i]) {
                return false;
            }
            pre = nums[i];
        }
        return true;
    };
    let i = 0;
    while(i + 1 < n && nums[i] < nums[i + 1]){
        ++i;
    }
    return check(i) || check(i + 1);
}
```

### Go

> 源码：[1909 Remove One Element to Make the Array Strictly Increasing.go](./1909%20Remove%20One%20Element%20to%20Make%20the%20Array%20Strictly%20Increasing.go)

```go
// @desc see:https://leetcode.com/problems/remove-one-element-to-make-the-array-strictly-increasing/description/

func canBeIncreasing(nums []int) bool {
	check := func(k int) bool {
		pre := 0
		for i, x := range nums {
			if i == k {
				continue
			}
			if pre >= x {
				return false
			}
			pre = x
		}
		return true
	}
	i := 0
	for i+1 < len(nums) && nums[i] < nums[i+1] {
		i++
	}
	return check(i) || check(i+1)
}
```

### Rust

> 源码：[1909 Remove One Element to Make the Array Strictly Increasing.rs](./1909%20Remove%20One%20Element%20to%20Make%20the%20Array%20Strictly%20Increasing.rs)

```rust
// @desc see:https://leetcode.com/problems/remove-one-element-to-make-the-array-strictly-increasing/description/

impl Solution {
    pub fn can_be_increasing(nums: Vec<i32>) -> bool {
        let check = |k: usize| -> bool {
            let mut pre = 0;
            for (i, &x) in nums.iter().enumerate() {
                if i == k {
                    continue;
                }
                if pre >= x {
                    return false;
                }
                pre = x;
            }
            true
        };

        let mut i = 0;
        while i + 1 < nums.len() && nums[i] < nums[i + 1] {
            i += 1;
        }
        check(i) || check(i + 1)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1909](https://leetcode.cn/problems/remove-one-element-to-make-the-array-strictly-increasing/description/) · [LeetCode #1909](https://leetcode.com/problems/remove-one-element-to-make-the-array-strictly-increasing/description/)。
