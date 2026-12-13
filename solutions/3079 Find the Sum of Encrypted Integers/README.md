# [3079. 求出加密整数的和 (Find the Sum of Encrypted Integers)](https://leetcode.cn/problems/find-the-sum-of-encrypted-integers/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/find-the-sum-of-encrypted-integers/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-the-sum-of-encrypted-integers/description/) | 源码：[JavaScript](./3079%20Find%20the%20Sum%20of%20Encrypted%20Integers.js) · [Go](./3079%20Find%20the%20Sum%20of%20Encrypted%20Integers.go) · [Rust](./3079%20Find%20the%20Sum%20of%20Encrypted%20Integers.rs)

## 题目描述

<p>给你一个整数数组&nbsp;<code>nums</code>&nbsp;，数组中的元素都是&nbsp;<strong>正</strong>&nbsp;整数。定义一个加密函数&nbsp;<code>encrypt</code>&nbsp;，<code>encrypt(x)</code>&nbsp;将一个整数 <code>x</code>&nbsp;中 <strong>每一个</strong>&nbsp;数位都用 <code>x</code>&nbsp;中的&nbsp;<strong>最大</strong>&nbsp;数位替换。比方说&nbsp;<code>encrypt(523) = 555</code> 且&nbsp;<code>encrypt(213) = 333</code>&nbsp;。</p>

<p>请你返回数组中所有元素加密后的 <strong>和</strong>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block" style="border-color: var(--border-tertiary); border-left-width: 2px; color: var(--text-secondary); font-size: .875rem; margin-bottom: 1rem; margin-top: 1rem; overflow: visible; padding-left: 1rem;">
<p><strong>输入：</strong><span class="example-io" style="font-family: Menlo,sans-serif; font-size: 0.85rem;">nums = [1,2,3]</span></p>

<p><strong>输出：</strong><span class="example-io" style="font-family: Menlo,sans-serif; font-size: 0.85rem;">6</span></p>

<p><b>解释：</b>加密后的元素位&nbsp;<code>[1,2,3]</code>&nbsp;。加密元素的和为&nbsp;<code>1 + 2 + 3 == 6</code>&nbsp;。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block" style="border-color: var(--border-tertiary); border-left-width: 2px; color: var(--text-secondary); font-size: .875rem; margin-bottom: 1rem; margin-top: 1rem; overflow: visible; padding-left: 1rem;">
<p><strong>输入：</strong><span class="example-io" style="font-family: Menlo,sans-serif; font-size: 0.85rem;">nums = [10,21,31]</span></p>

<p><strong>输出：</strong><span class="example-io" style="font-family: Menlo,sans-serif; font-size: 0.85rem;">66</span></p>

<p><b>解释：</b>加密后的元素为&nbsp;<code>[11,22,33]</code>&nbsp;。加密元素的和为&nbsp;<code>11 + 22 + 33 == 66</code> 。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 50</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 1000</code></li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 加密是把每个数的所有数位换成其中的最大数位。 $n \le 50$、 $x \le 1000$，对每个数模拟即可。
>
> 一边取模得到各位并维护最大值，一边用 $p=1,11,111,\ldots$ 记录位数，加密结果为 $mx \cdot p$。
>
> 对数组求和即答案。

我们直接模拟加密的过程，定义一个函数 $\textit{encrypt}(x)$，将一个整数 $x$ 中每一个数位都用 $x$ 中的最大数位替换。函数的实现如下：

我们可以通过不断地对 $x$ 取模和整除 $10$ 来得到 $x$ 的每一位数，找到最大的数位，记为 $mx$。在循环的过程中，我们还可以用一个变量 $p$ 来记录 $mx$ 的基础底数，即 $p = 1, 11, 111, \cdots$。最后返回 $mx \times p$ 即可。

时间复杂度 $O(n \log M)$，空间复杂度 $O(1)$。其中 $n$ 是数组的长度，而 $M$ 是数组中元素的最大值。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> Encryption replaces every digit of a number by its largest digit. $n \le 50$ and $x \le 1000$, so we simulate each value.
>
> While peeling digits we track the maximum and build $p=1,11,111,\ldots$; the encrypted value is $mx \cdot p$.
>
> Summing over the array is the answer.

We directly simulate the encryption process by defining a function $\textit{encrypt}(x)$, which replaces each digit in an integer $x$ with the maximum digit in $x$. The implementation of the function is as follows:

We can obtain each digit of $x$ by continuously taking the modulus and integer division of $x$ by $10$, and find the maximum digit, denoted as $mx$. During the loop, we can also use a variable $p$ to record the base number of $mx$, i.e., $p = 1, 11, 111, \cdots$. Finally, return $mx \times p$.

The time complexity is $O(n \log M)$, and the space complexity is $O(1)$, where $n$ is the length of the array, and $M$ is the maximum value in the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["遍历每个元素 x, 初始化 mx = 0, 位数全 1 因子 p = 0"]
    A --> B["循环取末位更新 mx = max(mx, x % 10), p = p * 10 + 1, x 整除 10"]
    B --> C{"x 大于 0?"}
    C -->|"是"| B
    C -->|"否"| D["累加加密值 mx * p 至总和 ans"]
    D --> E{"遍历完 nums?"}
    E -->|"否"| A
    E -->|"是"| Z(["返回总和 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3079 Find the Sum of Encrypted Integers.js](./3079%20Find%20the%20Sum%20of%20Encrypted%20Integers.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-the-sum-of-encrypted-integers/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function sumOfEncryptedInt(nums) {
    const encrypt = (x)=>{
        let [mx, p] = [
            0,
            0
        ];
        for(; x > 0; x = Math.floor(x / 10)){
            mx = Math.max(mx, x % 10);
            p = p * 10 + 1;
        }
        return mx * p;
    };
    return nums.reduce((acc, x)=>acc + encrypt(x), 0);
}
```

### Go

> 源码：[3079 Find the Sum of Encrypted Integers.go](./3079%20Find%20the%20Sum%20of%20Encrypted%20Integers.go)

```go
// @desc see:https://leetcode.com/problems/find-the-sum-of-encrypted-integers/description/

func sumOfEncryptedInt(nums []int) (ans int) {
	encrypt := func(x int) int {
		mx, p := 0, 0
		for ; x > 0; x /= 10 {
			mx = max(mx, x%10)
			p = p*10 + 1
		}
		return mx * p
	}
	for _, x := range nums {
		ans += encrypt(x)
	}
	return
}
```

### Rust

> 源码：[3079 Find the Sum of Encrypted Integers.rs](./3079%20Find%20the%20Sum%20of%20Encrypted%20Integers.rs)

```rust
// @desc see:https://leetcode.com/problems/find-the-sum-of-encrypted-integers/description/

impl Solution {
    pub fn sum_of_encrypted_int(nums: Vec<i32>) -> i32 {
        nums.iter()
            .map(|&num| {
                let mut num = num.cast_unsigned();
                let mut max_digit = 0;
                let mut digit_count = 0;

                while num != 0 {
                    let digit = num % 10;

                    num /= 10;

                    max_digit = max_digit.max(digit);
                    digit_count += 1;
                }

                ((u32::pow(10, digit_count) - 1) / 9 * max_digit).cast_signed()
            })
            .sum()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3079](https://leetcode.cn/problems/find-the-sum-of-encrypted-integers/description/) · [LeetCode #3079](https://leetcode.com/problems/find-the-sum-of-encrypted-integers/description/)。
