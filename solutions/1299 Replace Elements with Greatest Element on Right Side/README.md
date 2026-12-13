# [1299. 将每个元素替换为右侧最大元素 (Replace Elements with Greatest Element on Right Side)](https://leetcode.cn/problems/replace-elements-with-greatest-element-on-right-side/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`
>
> [力扣中文题面](https://leetcode.cn/problems/replace-elements-with-greatest-element-on-right-side/description/) · [LeetCode 英文题面](https://leetcode.com/problems/replace-elements-with-greatest-element-on-right-side/description/) | 源码：[JavaScript](./1299%20Replace%20Elements%20with%20Greatest%20Element%20on%20Right%20Side.js) · [Go](./1299%20Replace%20Elements%20with%20Greatest%20Element%20on%20Right%20Side.go) · [Rust](./1299%20Replace%20Elements%20with%20Greatest%20Element%20on%20Right%20Side.rs)

## 题目描述

<p>给你一个数组 <code>arr</code> ，请你将每个元素用它右边最大的元素替换，如果是最后一个元素，用 <code>-1</code> 替换。</p>

<p>完成所有替换操作后，请你返回这个数组。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>arr = [17,18,5,4,6,1]
<strong>输出：</strong>[18,6,6,6,1,-1]
<strong>解释：</strong>
- 下标 0 的元素 --> 右侧最大元素是下标 1 的元素 (18)
- 下标 1 的元素 --> 右侧最大元素是下标 4 的元素 (6)
- 下标 2 的元素 --> 右侧最大元素是下标 4 的元素 (6)
- 下标 3 的元素 --> 右侧最大元素是下标 4 的元素 (6)
- 下标 4 的元素 --> 右侧最大元素是下标 5 的元素 (1)
- 下标 5 的元素 --> 右侧没有其他元素，替换为 -1
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>arr = [400]
<strong>输出：</strong>[-1]
<strong>解释：</strong>下标<strong> </strong>0 的元素右侧没有其他元素。
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 <= arr.length <= 10<sup>4</sup></code></li>
	<li><code>1 <= arr[i] <= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：逆序遍历

> **思考**
>
> 每位要换成右侧最大值，末位为 $-1$。从左再扫右侧会重复工作。自右向左维护后缀最大值 $mx$，先把当前位置写成旧的 $mx$，再用当前原值更新 $mx$。一遍逆序， $O(1)$ 额外空间。

我们用一个变量 $mx$ 记录当前位置右侧的最大值，初始时 $mx = -1$。

然后我们从右向左遍历数组，对于每个位置 $i$，我们记当前位置的值为 $x$，将当前位置的值更新为 $mx$，然后更新 $mx = \max(mx, x)$。

最后返回原数组即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为数组长度。

## Solution Explanation (English)

### Solution 1: Reverse Traversal

> **Thinking**
>
> Each index becomes the maximum to its right; the last is $-1$. Scanning the suffix from the left repeats work. Walking right to left, we keep a suffix max $mx$, write the old $mx$ into the cell, then update $mx$ with the original value. One reverse pass, $O(1)$ extra space.

We use a variable $mx$ to record the maximum value to the right of the current position, initially $mx = -1$.

Then we traverse the array from right to left. For each position $i$, we denote the current value as $x$, update the current position's value to $mx$, and then update $mx = \max(mx, x)$.

Finally, return the original array.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 arr"]) --> A["初始化右侧最大值 mx = -1"]
    A --> B["下标 i 从 n-1 逆序遍历到 0"]
    B --> C["暂存 x = arr[i], 令 arr[i] = mx"]
    C --> D["更新后缀最大值 mx = max(mx, x)"]
    D --> E{"i ≥ 0?"}
    E -->|"是"| B
    E -->|"否"| Z(["返回原位修改后的 arr"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1299 Replace Elements with Greatest Element on Right Side.js](./1299%20Replace%20Elements%20with%20Greatest%20Element%20on%20Right%20Side.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/replace-elements-with-greatest-element-on-right-side/description/
 */

/**
 * @param {number[]} arr
 * @return {number[]}
 */
function replaceElements(arr) {
    for(let i = arr.length - 1, mx = -1; ~i; --i){
        const x = arr[i];
        arr[i] = mx;
        mx = Math.max(mx, x);
    }
    return arr;
}
```

### Go

> 源码：[1299 Replace Elements with Greatest Element on Right Side.go](./1299%20Replace%20Elements%20with%20Greatest%20Element%20on%20Right%20Side.go)

```go
// @desc see:https://leetcode.com/problems/replace-elements-with-greatest-element-on-right-side/description/

func replaceElements(arr []int) []int {
	for i, mx := len(arr)-1, -1; i >= 0; i-- {
		x := arr[i]
		arr[i] = mx
		mx = max(mx, x)
	}
	return arr
}
```

### Rust

> 源码：[1299 Replace Elements with Greatest Element on Right Side.rs](./1299%20Replace%20Elements%20with%20Greatest%20Element%20on%20Right%20Side.rs)

```rust
// @desc see:https://leetcode.com/problems/replace-elements-with-greatest-element-on-right-side/description/

use std::mem;

impl Solution {
    pub fn replace_elements(arr: Vec<i32>) -> Vec<i32> {
        let mut arr = arr;
        let mut max = -1;

        for value in arr.iter_mut().rev() {
            max = max.max(mem::replace(value, max));
        }

        arr
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1299](https://leetcode.cn/problems/replace-elements-with-greatest-element-on-right-side/description/) · [LeetCode #1299](https://leetcode.com/problems/replace-elements-with-greatest-element-on-right-side/description/)。
