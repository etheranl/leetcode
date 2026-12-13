# [456. 132 模式 (132 Pattern)](https://leetcode.cn/problems/132-pattern/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`栈`、`数组`、`二分查找`、`有序集合`、`单调栈`
>
> [力扣中文题面](https://leetcode.cn/problems/132-pattern/description/) · [LeetCode 英文题面](https://leetcode.com/problems/132-pattern/description/) | 源码：[JavaScript](./456%20132%20Pattern.js) · [Go](./456%20132%20Pattern.go) · [Rust](./456%20132%20Pattern.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code> ，数组中共有 <code>n</code> 个整数。<strong>132 模式的子序列</strong> 由三个整数 <code>nums[i]</code>、<code>nums[j]</code> 和 <code>nums[k]</code> 组成，并同时满足：<code>i < j < k</code> 和 <code>nums[i] < nums[k] < nums[j]</code> 。</p>

<p>如果 <code>nums</code> 中存在 <strong>132 模式的子序列</strong> ，返回 <code>true</code> ；否则，返回 <code>false</code> 。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,2,3,4]
<strong>输出：</strong>false
<strong>解释：</strong>序列中不存在 132 模式的子序列。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [3,1,4,2]
<strong>输出：</strong>true
<strong>解释：</strong>序列中有 1 个 132 模式的子序列： [1, 4, 2] 。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>nums = [-1,3,2,0]
<strong>输出：</strong>true
<strong>解释：</strong>序列中有 3 个 132 模式的的子序列：[-1, 3, 2]、[-1, 3, 0] 和 [-1, 2, 0] 。
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == nums.length</code></li>
	<li><code>1 <= n <= 2 * 10<sup>5</sup></code></li>
	<li><code>-10<sup>9</sup> <= nums[i] <= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：单调栈

> **思考**
>
> 要找 $i<j<k$ 且 $\textit{nums}[i]<\textit{nums}[k]<\textit{nums}[j]$。枚举三下标是 $O(n^3)$；枚举 $j$ 再左右扫描仍是 $O(n^2)$。
>
> 从右向左维护单调递减栈，并用 $vk$ 记录栈中弹出的、小于当前值的最大数，即目前最好的 $\textit{nums}[k]$。当前值若小于 $vk$，它就可以当 $\textit{nums}[i]$。
>
> 栈里是候选的 $\textit{nums}[j]$（更大的峰）。先更新 $vk$ 再入栈，保证 $k$ 在 $j$ 右侧。

我们可以枚举从右往左枚举整数 $\textit{nums}[i]$，并维护一个单调栈，栈中的元素从栈底到栈顶单调递减。维护一个变量 $vk$，表示 $\textit{nums}[i]$ 右侧且小于 $\textit{nums}[i]$ 的最大值。初始时， $vk$ 的值为 $-\infty$。

我们从右往左遍历数组，对于遍历到的每个元素 $\textit{nums}[i]$，如果 $\textit{nums}[i]$ 小于 $vk$，则说明我们找到了一个满足 $\textit{nums}[i] \lt \textit{nums}[k] \lt \textit{nums}[j]$ 的三元组，返回 `true`。否则，如果栈顶元素小于 $\textit{nums}[i]$，则我们循环将栈顶元素出栈，并且更新 $vk$ 的值为出栈元素，直到栈为空或者栈顶元素大于等于 $\textit{nums}[i]$。最后，我们将 $\textit{nums}[i]$ 入栈。

如果遍历结束后仍未找到满足条件的三元组，说明不存在这样的三元组，返回 `false`。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为数组的长度。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> We need $i<j<k$ with $\textit{nums}[i]<\textit{nums}[k]<\textit{nums}[j]$. Triple loops are $O(n^3)$; fixing $j$ and scanning both sides is still $O(n^2)$.
>
> Walk right to left with a decreasing stack. $vk$ is the largest value popped (a candidate $\textit{nums}[k]$ below the current peak). If the current value is less than $vk$, it can be $\textit{nums}[i]$.
>
> The stack holds candidate peaks $\textit{nums}[j]$. Update $vk$ before pushing so $k$ stays to the right of $j$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["初始化单调递减栈 stack 与次大值 third = 负无穷"]
    A --> B["从右向左遍历每个元素 nums[i]"]
    B --> C{"nums[i] 小于 third?"}
    C -->|"是"| Z(["找到 132 模式返回 true"])
    C -->|"否"| D{"栈非空且栈顶小于 nums[i]?"}
    D -->|"是"| E["弹栈更新 third 并重复检查"]
    D -->|"否"| F["将 nums[i] 压栈继续左移"]
    E --> D
    F --> B
    B -->|"遍历结束未命中"| G(["返回 false"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[456 132 Pattern.js](./456%20132%20Pattern.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/132-pattern/description/
 */

/**
 * @param {number[]} nums
 * @return {boolean}
 */
var find132pattern = function (nums) {
  const stack = [];
  let third = -Infinity;
  for (let i = nums.length - 1; i >= 0; i--) {
    if (nums[i] < third) return true;
    while (stack.length && stack[stack.length - 1] < nums[i]) third = stack.pop();
    stack.push(nums[i]);
  }
  return false;
};
```

### Go

> 源码：[456 132 Pattern.go](./456%20132%20Pattern.go)

```go
// @desc see:https://leetcode.com/problems/132-pattern/description/

func find132pattern(nums []int) bool {
	vk := -(1 << 30)
	stk := []int{}
	for i := len(nums) - 1; i >= 0; i-- {
		if nums[i] < vk {
			return true
		}
		for len(stk) > 0 && stk[len(stk)-1] < nums[i] {
			vk = stk[len(stk)-1]
			stk = stk[:len(stk)-1]
		}
		stk = append(stk, nums[i])
	}
	return false
}
```

### Rust

> 源码：[456 132 Pattern.rs](./456%20132%20Pattern.rs)

```rust
// @desc see:https://leetcode.com/problems/132-pattern/description/

impl Solution {
    pub fn find132pattern(nums: Vec<i32>) -> bool {
        let n = nums.len();
        let mut vk = i32::MIN;
        let mut stk = vec![];
        for i in (0..n).rev() {
            if nums[i] < vk {
                return true;
            }
            while !stk.is_empty() && stk.last().unwrap() < &nums[i] {
                vk = stk.pop().unwrap();
            }
            stk.push(nums[i]);
        }
        false
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #456](https://leetcode.cn/problems/132-pattern/description/) · [LeetCode #456](https://leetcode.com/problems/132-pattern/description/)。
