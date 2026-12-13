# [66. 加一 (Plus One)](https://leetcode.cn/problems/plus-one/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/plus-one/description/) · [LeetCode 英文题面](https://leetcode.com/problems/plus-one/description/) | 源码：[JavaScript](./66%20Plus%20One.js) · [Go](./66%20Plus%20One.go) · [Rust](./66%20Plus%20One.rs)

## 题目描述

<p>给定一个表示 <strong>大整数</strong> 的整数数组 <code>digits</code>，其中 <code>digits[i]</code> 是整数的第 <code>i</code> 位数字。这些数字按从左到右，从最高位到最低位排列。这个大整数不包含任何前导 <code>0</code>。</p>

<p>将大整数加 1，并返回结果的数字数组。</p>

<p>&nbsp;</p>

<p><strong>示例&nbsp;1：</strong></p>

<pre>
<strong>输入：</strong>digits = [1,2,3]
<strong>输出：</strong>[1,2,4]
<strong>解释：</strong>输入数组表示数字 123。
加 1 后得到 123 + 1 = 124。
因此，结果应该是 [1,2,4]。
</pre>

<p><strong>示例&nbsp;2：</strong></p>

<pre>
<strong>输入：</strong>digits = [4,3,2,1]
<strong>输出：</strong>[4,3,2,2]
<strong>解释：</strong>输入数组表示数字 4321。
加 1 后得到 4321 + 1 = 4322。
因此，结果应该是 [4,3,2,2]。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>digits = [9]
<strong>输出：</strong>[1,0]
<strong>解释：</strong>输入数组表示数字 9。
加 1 得到了 9 + 1 = 10。
因此，结果应该是 [1,0]。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= digits.length &lt;= 100</code></li>
	<li><code>0 &lt;= digits[i] &lt;= 9</code></li>
	<li><code>digits</code>&nbsp;不包含任何前导 <code>0</code>。</li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 数组表示的整数最长可达 $100$ 位，远超普通整型范围，不能拼成整数再加一。
>
> 加一产生的进位至多为 $1$，且只会从最低位向高位传播。因此从右向左模拟即可：若某位加一后不再进位，则后续高位不变，可以直接返回；若每一位都变为 $0$，再在开头补上 $1$。不必将整个大数转换成其他表示。

我们从数组的最后一个元素开始遍历，将当前元素加一，然后对 $10$ 取模，如果取模后的结果不为 $0$，说明当前元素没有进位，直接返回数组即可。否则，当前元素为 $0$，需要进位，继续遍历前一个元素，重复上述操作。如果遍历完数组后，仍然没有返回，说明数组中所有元素都为 $0$，需要在数组的头部插入一个 $1$。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是数组的长度。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> The first idea is to join the digits into an integer and add one. $n \le 100$, so the value overflows ordinary integer types.
>
> The bottleneck is a carry that may run all the way to the most significant digit. Adding one never produces a carry other than $1$: walk from the least significant digit; stop at the first digit that is not $9$; only an all-$9$s array needs a leading $1$.
>
> So we simulate from right to left and return as soon as a digit does not carry, without converting the whole number into another representation.

We start traversing from the last element of the array, add one to the current element, and then take the modulus by $10$. If the result is not $0$, it means that there is no carry for the current element, and we can directly return the array. Otherwise, the current element is $0$ and needs to be carried over. We continue to traverse the previous element and repeat the above operation. If we still haven't returned after traversing the array, it means that all elements in the array are $0$, and we need to insert a $1$ at the beginning of the array.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数字数组 digits"]) --> A["从末位下标 i = n - 1 向前遍历"]
    A --> B{"当前位 digits[i] 小于 9?"}
    B -->|"是"| C["digits[i] 加 1 并直接返回 digits"]
    B -->|"否"| D["将 digits[i] 置 0 并继续向前进位"]
    D --> A
    A -->|"全部位皆为 9 并归零"| E["在数组首位插入 1 后返回"]
```

## 代码实现 / Implementation

### JavaScript

> 源码：[66 Plus One.js](./66%20Plus%20One.js)

```javascript
/**
 * @author etheranl-haoran
 * @email imhaoran.wang@foxmail.com
 * @desc see:https://leetcode.com/problems/plus-one/description/
*/


/**
 * @param {number[]} digits
 * @return {number[]}
 */
var plusOne = function (digits) {
  for (i = digits.length - 1; i >= 0;) {
    if (digits[i] === 9) {
      if (i == 0) {
        digits[i] = 0
        digits.unshift(1)
        break
      }
      digits[i] = 0
      i--
      continue
    }
    digits[i] += 1
    break
  }
  return digits
};

console.log(plusOne([9, 9, 9, 9]));
```

### Go

> 源码：[66 Plus One.go](./66%20Plus%20One.go)

```go
// @desc see:https://leetcode.com/problems/plus-one/description/

func plusOne(digits []int) []int {
	n := len(digits)
	for i := n - 1; i >= 0; i-- {
		digits[i]++
		digits[i] %= 10
		if digits[i] != 0 {
			return digits
		}
	}
	return append([]int{1}, digits...)
}
```

### Rust

> 源码：[66 Plus One.rs](./66%20Plus%20One.rs)

```rust
// @desc see:https://leetcode.com/problems/plus-one/description/

impl Solution {
    pub fn plus_one(mut digits: Vec<i32>) -> Vec<i32> {
        let n = digits.len();
        for i in (0..n).rev() {
            digits[i] += 1;
            if 10 > digits[i] {
                return digits;
            }
            digits[i] %= 10;
        }
        digits.insert(0, 1);
        digits
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #66](https://leetcode.cn/problems/plus-one/description/) · [LeetCode #66](https://leetcode.com/problems/plus-one/description/)。
