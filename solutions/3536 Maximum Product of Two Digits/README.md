# [3536. 两个数字的最大乘积 (Maximum Product of Two Digits)](https://leetcode.cn/problems/maximum-product-of-two-digits/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数学`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-product-of-two-digits/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-product-of-two-digits/description/) | 源码：[JavaScript](./3536%20Maximum%20Product%20of%20Two%20Digits.js) · [Go](./3536%20Maximum%20Product%20of%20Two%20Digits.go) · [Rust](./3536%20Maximum%20Product%20of%20Two%20Digits.rs)

## 题目描述

<p>给定一个正整数 <code>n</code>。</p>

<p>返回 <strong>任意两位数字&nbsp;</strong>相乘所得的&nbsp;<strong>最大&nbsp;</strong>乘积。</p>

<p><strong>注意：</strong>如果某个数字在 <code>n</code> 中出现多次，你可以多次使用该数字。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 31</span></p>

<p><strong>输出：</strong> <span class="example-io">3</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li><code>n</code> 的数字是 <code>[3, 1]</code>。</li>
	<li>任意两位数字相乘的结果为：<code>3 * 1 = 3</code>。</li>
	<li>最大乘积为 3。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 22</span></p>

<p><strong>输出：</strong> <span class="example-io">4</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li><code>n</code> 的数字是 <code>[2, 2]</code>。</li>
	<li>任意两位数字相乘的结果为：<code>2 * 2 = 4</code>。</li>
	<li>最大乘积为 4。</li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 124</span></p>

<p><strong>输出：</strong> <span class="example-io">8</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li><code>n</code> 的数字是 <code>[1, 2, 4]</code>。</li>
	<li>任意两位数字相乘的结果为：<code>1 * 2 = 2</code>, <code>1 * 4 = 4</code>, <code>2 * 4 = 8</code>。</li>
	<li>最大乘积为 8。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>10 &lt;= n &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：找到最大和次大数字

> **思考**
>
> 两位数字之积在选取最大与次大时最大，与数位顺序无关。拆位维护 $a \ge b$ 两个变量即可，不必把数字存进数组再排序。
>
> 遍历 $O(\log n)$ 位后返回 $a \cdot b$。

我们用两个变量 $a$ 和 $b$ 来记录当前最大的数字和次大的数字。我们遍历 $n$ 的每一位数字，如果当前数字大于 $a$，则将 $b$ 赋值为 $a$，然后将 $a$ 赋值为当前数字；否则，如果当前数字大于 $b$，则将 $b$ 赋值为当前数字。最后返回 $a \times b$ 即可。

时间复杂度 $O(\log n)$，空间复杂度 $O(1)$。其中 $n$ 是输入数字的大小。

## Solution Explanation (English)

### Solution 1: Find the Largest and Second Largest Digits

> **Thinking**
>
> The product of two digits is maximized by the largest and second-largest digits, independent of order. Track $a \ge b$ while peeling digits; there is no need to store and sort them.
>
> After $O(\log n)$ digits, return $a \cdot b$.

We keep two variables, $a$ and $b$, to record the current largest and second‑largest digits, respectively. We iterate over every digit of $n$; if the current digit is larger than $a$, we assign $b$ the value of $a$ and then set $a$ to the current digit. Otherwise, if the current digit is larger than $b$, we set $b$ to the current digit. Finally, we return $a \times b$.

The time complexity is $O(\log n)$, and the space complexity is $O(1)$, where $n$ is the input number.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入正整数 n"]) --> A["初始化最大位 a = 0 与次大位 b = 0"]
    A --> B{"n 大于 0?"}
    B -->|"否"| Z(["返回乘积 a × b"])
    B -->|"是"| C["取末位 x = n mod 10 并令 n 整除 10"]
    C --> D["比较 x 与 a、b 更新最大与次大值"]
    D --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3536 Maximum Product of Two Digits.js](./3536%20Maximum%20Product%20of%20Two%20Digits.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-product-of-two-digits/description/
 */

/**
 * @param {number} n
 * @return {number}
 */
function maxProduct(n) {
    let [a, b] = [
        0,
        0
    ];
    for(; n; n = Math.floor(n / 10)){
        const x = n % 10;
        if (a < x) {
            [a, b] = [
                x,
                a
            ];
        } else if (b < x) {
            b = x;
        }
    }
    return a * b;
}
```

### Go

> 源码：[3536 Maximum Product of Two Digits.go](./3536%20Maximum%20Product%20of%20Two%20Digits.go)

```go
// @desc see:https://leetcode.com/problems/maximum-product-of-two-digits/description/

func maxProduct(n int) int {
	a, b := 0, 0
	for ; n > 0; n /= 10 {
		x := n % 10
		if a < x {
			b, a = a, x
		} else if b < x {
			b = x
		}
	}
	return a * b
}
```

### Rust

> 源码：[3536 Maximum Product of Two Digits.rs](./3536%20Maximum%20Product%20of%20Two%20Digits.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-product-of-two-digits/description/

impl Solution {
    pub fn max_product(mut n: i32) -> i32 {
        let (mut a, mut b) = (0, 0);

        while n > 0 {
            let x = n % 10;
            if a < x {
                b = a;
                a = x;
            } else if b < x {
                b = x;
            }
            n /= 10;
        }

        a * b
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3536](https://leetcode.cn/problems/maximum-product-of-two-digits/description/) · [LeetCode #3536](https://leetcode.com/problems/maximum-product-of-two-digits/description/)。
