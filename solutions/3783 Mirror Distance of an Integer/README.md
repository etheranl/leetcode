# [3783. 整数的镜像距离 (Mirror Distance of an Integer)](https://leetcode.cn/problems/mirror-distance-of-an-integer/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/mirror-distance-of-an-integer/description/) · [LeetCode 英文题面](https://leetcode.com/problems/mirror-distance-of-an-integer/description/) | 源码：[JavaScript](./3783%20Mirror%20Distance%20of%20an%20Integer.js) · [Go](./3783%20Mirror%20Distance%20of%20an%20Integer.go) · [Rust](./3783%20Mirror%20Distance%20of%20an%20Integer.rs)

## 题目描述

<p>给你一个整数 <code>n</code>。</p>

<p>定义它的&nbsp;<strong>镜像距离</strong>&nbsp;为：<code>abs(n - reverse(n))</code>​​​​​​​，其中 <code>reverse(n)</code> 表示将 <code>n</code> 的数字反转后形成的整数。</p>

<p>返回表示 <code>n</code> 的镜像距离的整数。</p>

<p>其中，<code>abs(x)</code> 表示 <code>x</code> 的绝对值。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 25</span></p>

<p><strong>输出：</strong> <span class="example-io">27</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li><code>reverse(25) = 52</code>。</li>
	<li>因此，答案为 <code>abs(25 - 52) = 27</code>。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 10</span></p>

<p><strong>输出：</strong> <span class="example-io">9</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li><code>reverse(10) = 01</code>，即 1。</li>
	<li>因此，答案为 <code>abs(10 - 1) = 9</code>。</li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 7</span></p>

<p><strong>输出：</strong> <span class="example-io">0</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li><code>reverse(7) = 7</code>。</li>
	<li>因此，答案为 <code>abs(7 - 7) = 0</code>。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 镜像距离就是 $n$ 与其数字反转之差的绝对值。反转去掉前导零，把 $n$ 转成字符串再反转，或按位弹出最低位拼成新整数，二者等价。

我们定义一个函数 $\textit{reverse}(x)$ 来反转整数 $x$ 的数字。具体地，我们初始化一个变量 $y$ 为 $0$，然后不断地将 $x$ 的最后一位数字添加到 $y$ 的末尾，并将 $x$ 去掉最后一位，直到 $x$ 变为 $0$。最终 $y$ 即为反转后的整数。

接下来，我们计算整数 $n$ 的镜像距离，即 $\textit{abs}(n - \textit{reverse}(n))$，并返回结果。

时间复杂度 $O(\log n)$，空间复杂度 $O(1)$。其中 $n$ 是输入整数的大小。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> The mirror distance is the absolute difference between $n$ and the integer obtained by reversing its digits (leading zeros vanish). Reversing the decimal string, or peeling the lowest digit into a new integer, both implement that reverse.

We define a function $\textit{reverse}(x)$ to reverse the digits of integer $x$. Specifically, we initialize a variable $y$ to $0$, then repeatedly append the last digit of $x$ to the end of $y$, and remove the last digit from $x$, until $x$ becomes $0$. Finally, $y$ is the reversed integer.

Next, we compute the mirror distance of integer $n$, which is $\textit{abs}(n - \textit{reverse}(n))$, and return the result.

The time complexity is $O(\log n)$, and the space complexity is $O(1)$, where $n$ is the size of the input integer.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数 n"]) --> A["设原值副本 x = n 与反转数 y = 0"]
    A --> B{"x 大于 0?"}
    B -->|"是"| C["弹出末位拼接 y = y * 10 + x % 10"]
    C --> D["x = floor(x / 10)"]
    D --> B
    B -->|"否"| E["计算镜像差值 |n - y|"]
    E --> Z(["返回镜像距离"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3783 Mirror Distance of an Integer.js](./3783%20Mirror%20Distance%20of%20an%20Integer.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/mirror-distance-of-an-integer/description/
 */

/**
 * @param {number} n
 * @return {number}
 */
function mirrorDistance(n) {
    const reverse = (x)=>{
        let y = 0;
        for(; x > 0; x = Math.floor(x / 10)){
            y = y * 10 + x % 10;
        }
        return y;
    };
    return Math.abs(n - reverse(n));
}
```

### Go

> 源码：[3783 Mirror Distance of an Integer.go](./3783%20Mirror%20Distance%20of%20an%20Integer.go)

```go
// @desc see:https://leetcode.com/problems/mirror-distance-of-an-integer/description/

func mirrorDistance(n int) int {
	reverse := func(x int) int {
		y := 0
		for ; x > 0; x /= 10 {
			y = y*10 + x%10
		}
		return y
	}
	return abs(n - reverse(n))
}

func abs(x int) int {
	if x < 0 {
		return -x
	}
	return x
}
```

### Rust

> 源码：[3783 Mirror Distance of an Integer.rs](./3783%20Mirror%20Distance%20of%20an%20Integer.rs)

```rust
// @desc see:https://leetcode.com/problems/mirror-distance-of-an-integer/description/

impl Solution {
    pub fn mirror_distance(n: i32) -> i32 {
        let n = n.cast_unsigned();
        let mut x = n;
        let mut reversed = 0;

        while x != 0 {
            let digit = x % 10;

            x /= 10;
            reversed = reversed * 10 + digit;
        }

        reversed.abs_diff(n).cast_signed()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3783](https://leetcode.cn/problems/mirror-distance-of-an-integer/description/) · [LeetCode #3783](https://leetcode.com/problems/mirror-distance-of-an-integer/description/)。
