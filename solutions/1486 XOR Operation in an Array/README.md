# [1486. 数组异或操作 (XOR Operation in an Array)](https://leetcode.cn/problems/xor-operation-in-an-array/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`位运算`、`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/xor-operation-in-an-array/description/) · [LeetCode 英文题面](https://leetcode.com/problems/xor-operation-in-an-array/description/) | 源码：[JavaScript](./1486%20XOR%20Operation%20in%20an%20Array.js) · [Go](./1486%20XOR%20Operation%20in%20an%20Array.go) · [Rust](./1486%20XOR%20Operation%20in%20an%20Array.rs)

## 题目描述

<p>给你两个整数，<code>n</code> 和 <code>start</code> 。</p>

<p>数组 <code>nums</code> 定义为：<code>nums[i] = start + 2*i</code>（下标从 0 开始）且 <code>n == nums.length</code> 。</p>

<p>请返回 <code>nums</code> 中所有元素按位异或（<strong>XOR</strong>）后得到的结果。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>n = 5, start = 0
<strong>输出：</strong>8
<strong>解释：</strong>数组 nums 为 [0, 2, 4, 6, 8]，其中 (0 ^ 2 ^ 4 ^ 6 ^ 8) = 8 。
     &quot;^&quot; 为按位异或 XOR 运算符。
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>n = 4, start = 3
<strong>输出：</strong>8
<strong>解释：</strong>数组 nums 为 [3, 5, 7, 9]，其中 (3 ^ 5 ^ 7 ^ 9) = 8.</pre>

<p><strong>示例 3：</strong></p>

<pre><strong>输入：</strong>n = 1, start = 7
<strong>输出：</strong>7
</pre>

<p><strong>示例 4：</strong></p>

<pre><strong>输入：</strong>n = 10, start = 5
<strong>输出：</strong>2
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 1000</code></li>
	<li><code>0 &lt;= start &lt;= 1000</code></li>
	<li><code>n == nums.length</code></li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> $n\le 1000$，按下标生成 $\textit{start}+2i$ 并依次异或即可。

我们可以直接模拟算出数组中所有元素的异或结果。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为数组长度。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> $n\le 1000$. Emit $\textit{start}+2i$ and XOR the values together.

We can directly simulate to calculate the XOR result of all elements in the array.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 n 与 start"]) --> A["初始化 ans = 0，i = 0"]
    A --> B{"i 小于 n?"}
    B -->|"是"| C["ans ^= start + 2 * i 并令 i++"]
    C --> B
    B -->|"否"| Z(["返回异或结果 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1486 XOR Operation in an Array.js](./1486%20XOR%20Operation%20in%20an%20Array.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/xor-operation-in-an-array/description/
 */

/**
 * @param {number} n
 * @param {number} start
 * @return {number}
 */
function xorOperation(n, start) {
    let ans = 0;
    for(let i = 0; i < n; ++i){
        ans ^= start + 2 * i;
    }
    return ans;
}
```

### Go

> 源码：[1486 XOR Operation in an Array.go](./1486%20XOR%20Operation%20in%20an%20Array.go)

```go
// @desc see:https://leetcode.com/problems/xor-operation-in-an-array/description/

func xorOperation(n int, start int) (ans int) {
	for i := 0; i < n; i++ {
		ans ^= start + 2*i
	}
	return
}
```

### Rust

> 源码：[1486 XOR Operation in an Array.rs](./1486%20XOR%20Operation%20in%20an%20Array.rs)

```rust
// @desc see:https://leetcode.com/problems/xor-operation-in-an-array/description/

impl Solution {
    fn cumulative_xor(n: i32) -> i32 {
        // This function calculates:
        //
        // ```rust
        // match n & 3 {
        //     0 => n,
        //     1 => 1,
        //     2 => n + 1,
        //     _ => 0
        // }
        // ```

        let maybe_n = n & (n & 1).wrapping_sub(1);
        let maybe_1 = (n ^ (n >> 1)) & 1;

        maybe_n + maybe_1
    }

    pub fn xor_operation(n: i32, start: i32) -> i32 {
        let i = (start >> 1) - 1;
        let j = i + n;
        let high = Self::cumulative_xor(i) ^ Self::cumulative_xor(j);
        let low = start & n & 1;

        (high << 1) | low
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1486](https://leetcode.cn/problems/xor-operation-in-an-array/description/) · [LeetCode #1486](https://leetcode.com/problems/xor-operation-in-an-array/description/)。
