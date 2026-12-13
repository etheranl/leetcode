# [2160. 拆分数位后四位数字的最小和 (Minimum Sum of Four Digit Number After Splitting Digits)](https://leetcode.cn/problems/minimum-sum-of-four-digit-number-after-splitting-digits/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`贪心`、`数学`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-sum-of-four-digit-number-after-splitting-digits/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-sum-of-four-digit-number-after-splitting-digits/description/) | 源码：[JavaScript](./2160%20Minimum%20Sum%20of%20Four%20Digit%20Number%20After%20Splitting%20Digits.js) · [Go](./2160%20Minimum%20Sum%20of%20Four%20Digit%20Number%20After%20Splitting%20Digits.go) · [Rust](./2160%20Minimum%20Sum%20of%20Four%20Digit%20Number%20After%20Splitting%20Digits.rs)

## 题目描述

<p>给你一个四位&nbsp;<strong>正</strong>&nbsp;整数&nbsp;<code>num</code>&nbsp;。请你使用 <code>num</code>&nbsp;中的 <strong>数位</strong> ，将&nbsp;<code>num</code>&nbsp;拆成两个新的整数&nbsp;<code>new1</code>&nbsp;和&nbsp;<code>new2</code>&nbsp;。<code>new1</code> 和&nbsp;<code>new2</code>&nbsp;中可以有&nbsp;<strong>前导 0</strong>&nbsp;，且&nbsp;<code>num</code>&nbsp;中 <strong>所有</strong>&nbsp;数位都必须使用。</p>

<ul>
	<li>比方说，给你&nbsp;<code>num = 2932</code>&nbsp;，你拥有的数位包括：两个&nbsp;<code>2</code>&nbsp;，一个&nbsp;<code>9</code>&nbsp;和一个&nbsp;<code>3</code>&nbsp;。一些可能的&nbsp;<code>[new1, new2]</code>&nbsp;数对为&nbsp;<code>[22, 93]</code>，<code>[23, 92]</code>，<code>[223, 9]</code> 和&nbsp;<code>[2, 329]</code>&nbsp;。</li>
</ul>

<p>请你返回可以得到的&nbsp;<code>new1</code>&nbsp;和 <code>new2</code>&nbsp;的 <strong>最小</strong>&nbsp;和。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><b>输入：</b>num = 2932
<b>输出：</b>52
<b>解释：</b>可行的 [new1, new2] 数对为 [29, 23] ，[223, 9] 等等。
最小和为数对 [29, 23] 的和：29 + 23 = 52 。
</pre>

<p><strong>示例 2：</strong></p>

<pre><b>输入：</b>num = 4009
<b>输出：</b>13
<b>解释：</b>可行的 [new1, new2] 数对为 [0, 49] ，[490, 0] 等等。
最小和为数对 [4, 9] 的和：4 + 9 = 13 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1000 &lt;= num &lt;= 9999</code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 四位数字拆成两个整数，要求和最小。前导零允许。枚举所有拆分方式数量很少，但更直接的是让两个数都尽量小，即较小的两个数字做十位。
>
> 取出四位排序后，十位取最小的两个，个位取剩下两个。
>
> 和为 $10(a+b)+c+d$。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Split four digits into two integers with minimum sum. Leading zeros are allowed. Trying all partitions is possible, but the optimum uses the two smallest digits as tens.
>
> Extract and sort the four digits; tens come from the two smallest, units from the rest.
>
> The sum is $10(a+b)+c+d$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入四位正整数 num"]) --> A["不断取模除 10 拆分出 4 个数位存入数组 d"]
    A --> B["将数组 d 按升序排序"]
    B --> C["选最小两位 d[0]、d[1] 作十位, 较大两位作个位"]
    C --> D["计算最小和 10 × (d[0] + d[1]) + d[2] + d[3]"]
    D --> Z(["返回两数最小和"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2160 Minimum Sum of Four Digit Number After Splitting Digits.js](./2160%20Minimum%20Sum%20of%20Four%20Digit%20Number%20After%20Splitting%20Digits.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-sum-of-four-digit-number-after-splitting-digits/description/
 */

/**
 * @param {number} num
 * @return {number}
 */
function minimumSum(num) {
    const nums = new Array(4).fill(0);
    for(let i = 0; i < 4; i++){
        nums[i] = num % 10;
        num = Math.floor(num / 10);
    }
    nums.sort((a, b)=>a - b);
    return 10 * (nums[0] + nums[1]) + nums[2] + nums[3];
}
```

### Go

> 源码：[2160 Minimum Sum of Four Digit Number After Splitting Digits.go](./2160%20Minimum%20Sum%20of%20Four%20Digit%20Number%20After%20Splitting%20Digits.go)

```go
// @desc see:https://leetcode.com/problems/minimum-sum-of-four-digit-number-after-splitting-digits/description/

func minimumSum(num int) int {
	var nums []int
	for num > 0 {
		nums = append(nums, num%10)
		num /= 10
	}
	sort.Ints(nums)
	return 10*(nums[0]+nums[1]) + nums[2] + nums[3]
}
```

### Rust

> 源码：[2160 Minimum Sum of Four Digit Number After Splitting Digits.rs](./2160%20Minimum%20Sum%20of%20Four%20Digit%20Number%20After%20Splitting%20Digits.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-sum-of-four-digit-number-after-splitting-digits/description/

impl Solution {
    pub fn minimum_sum(mut num: i32) -> i32 {
        let mut nums = [0; 4];
        for i in 0..4 {
            nums[i] = num % 10;
            num /= 10;
        }
        nums.sort();
        10 * (nums[0] + nums[1]) + nums[2] + nums[3]
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2160](https://leetcode.cn/problems/minimum-sum-of-four-digit-number-after-splitting-digits/description/) · [LeetCode #2160](https://leetcode.com/problems/minimum-sum-of-four-digit-number-after-splitting-digits/description/)。
