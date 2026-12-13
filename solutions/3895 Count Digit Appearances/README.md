# [3895. 统计数字出现总次数 (Count Digit Appearances)](https://leetcode.cn/problems/count-digit-appearances/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/count-digit-appearances/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-digit-appearances/description/) | 源码：[JavaScript](./3895%20Count%20Digit%20Appearances.js) · [Go](./3895%20Count%20Digit%20Appearances.go) · [Rust](./3895%20Count%20Digit%20Appearances.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code> 和一个整数 <code>digit</code>。</p>

<p>返回在 <code>nums</code> 所有元素的十进制表示中 <code>digit</code> 出现的总次数。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [12,54,32,22], digit = 2</span></p>

<p><strong>输出：</strong> <span class="example-io">4</span></p>

<p><strong>解释：</strong></p>

<p>数字 2 在 12 和 32 中出现一次，在 22 中出现两次。因此，数字 2 出现的总次数为 4。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,34,7], digit = 9</span></p>

<p><strong>输出：</strong> <span class="example-io">0</span></p>

<p><strong>解释：</strong></p>

<p>数字 9 没有出现在 <code>nums</code> 中任何元素的十进制表示中，所以数字 9 出现的总次数为 0。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 1000</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>6</sup></code></li>
	<li><code>0 &lt;= digit &lt;= 9</code></li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 统计数组十进制写法中数字 $\textit{digit}$ 出现次数。长度与值均不大，对每个数除十取模。
>
> 与数位顺序无关，不必转字符串。
>
> 注意循环在 $x$ 变为 $0$ 时停止；题目保证 $\textit{nums}[i] \ge 1$，不会漏计前导零。
>
> 累加相等次数。

我们遍历数组中的每个元素，并统计其中 $\textit{digit}$ 出现的次数。对于每个元素，我们可以通过不断取模和除以 10 来获取其每一位上的数字，并与 $\textit{digit}$ 进行比较。如果相等，则将答案加 1。

最后返回答案即可。

时间复杂度 $O(n \log_{10} M)$，空间复杂度 $O(1)$。其中 $n$ 和 $M$ 分别是数组的长度和数组中元素的最大值。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> Count how often $\textit{digit}$ appears in the decimals of $\textit{nums}$. Length and values are modest; divide by ten and take remainders.
>
> Order of digits does not matter, so no string conversion is needed.
>
> The loop stops at $0$; $\textit{nums}[i] \ge 1$ so leading zeros are not an issue.
>
> Accumulate matches.

We traverse each element in the array and count how many times $\textit{digit}$ appears. For each element, we can obtain each of its digits by repeatedly taking the modulo and dividing by 10, and compare each digit with $\textit{digit}$. If they are equal, we increment the answer by 1.

Finally, return the answer.

The time complexity is $O(n \log_{10} M)$, and the space complexity is $O(1)$, where $n$ and $M$ are the length of the array and the maximum value in the array, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums 与目标数字 digit"]) --> A["初始化出现次数 ans = 0"]
    A --> B["遍历数组中每个元素 x"]
    B --> C{"x 大于 0?"}
    C -->|"是"| D["取末位 x % 10 若等于 digit 则 ans 加 1，x = floor(x / 10)"]
    D --> C
    C -->|"否"| B
    B -->|"遍历完成"| Z(["返回数字出现总次数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3895 Count Digit Appearances.js](./3895%20Count%20Digit%20Appearances.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-digit-appearances/description/
 */

/**
 * @param {number[]} nums
 * @param {number} digit
 * @return {number}
 */
function countDigitOccurrences(nums, digit) {
    let ans = 0;
    for (let x of nums){
        for(; x; x = Math.floor(x / 10)){
            if (x % 10 === digit) {
                ++ans;
            }
        }
    }
    return ans;
}
```

### Go

> 源码：[3895 Count Digit Appearances.go](./3895%20Count%20Digit%20Appearances.go)

```go
// @desc see:https://leetcode.com/problems/count-digit-appearances/description/

func countDigitOccurrences(nums []int, digit int) (ans int) {
	for _, x := range nums {
		for ; x > 0; x /= 10 {
			if x%10 == digit {
				ans++
			}
		}
	}
	return
}
```

### Rust

> 源码：[3895 Count Digit Appearances.rs](./3895%20Count%20Digit%20Appearances.rs)

```rust
// @desc see:https://leetcode.com/problems/count-digit-appearances/description/

impl Solution {
    pub fn count_digit_occurrences(nums: Vec<i32>, digit: i32) -> i32 {
        let mut result = 0;

        for num in nums {
            let mut num = num.cast_unsigned();

            while num != 0 {
                let d = num % 10;

                num /= 10;
                result += i32::from(d == digit.cast_unsigned());
            }
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3895](https://leetcode.cn/problems/count-digit-appearances/description/) · [LeetCode #3895](https://leetcode.com/problems/count-digit-appearances/description/)。
