# [2231. 按奇偶性交换后的最大数字 (Largest Number After Digit Swaps by Parity)](https://leetcode.cn/problems/largest-number-after-digit-swaps-by-parity/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`排序`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/largest-number-after-digit-swaps-by-parity/description/) · [LeetCode 英文题面](https://leetcode.com/problems/largest-number-after-digit-swaps-by-parity/description/) | 源码：[JavaScript](./2231%20Largest%20Number%20After%20Digit%20Swaps%20by%20Parity.js) · [Go](./2231%20Largest%20Number%20After%20Digit%20Swaps%20by%20Parity.go) · [Rust](./2231%20Largest%20Number%20After%20Digit%20Swaps%20by%20Parity.rs)

## 题目描述

<p>给你一个正整数 <code>num</code> 。你可以交换 <code>num</code> 中 <strong>奇偶性</strong> 相同的任意两位数字（即，都是奇数或者偶数）。</p>

<p>返回交换 <strong>任意</strong> 次之后 <code>num</code> 的 <strong>最大</strong> 可能值<em>。</em></p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>num = 1234
<strong>输出：</strong>3412
<strong>解释：</strong>交换数字 3 和数字 1 ，结果得到 3214 。
交换数字 2 和数字 4 ，结果得到 3412 。
注意，可能存在其他交换序列，但是可以证明 3412 是最大可能值。
注意，不能交换数字 4 和数字 1 ，因为它们奇偶性不同。
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>num = 65875
<strong>输出：</strong>87655
<strong>解释：</strong>交换数字 8 和数字 6 ，结果得到 85675 。
交换数字 5 和数字 7 ，结果得到 87655 。
注意，可能存在其他交换序列，但是可以证明 87655 是最大可能值。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= num &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：计数

> **思考**
>
> 只允许交换奇偶性相同的数位，要使十进制值最大。 $\textit{num} \le 10^9$，数位很少，但若搜索所有合法排列仍显多余。同一奇偶类内部可以任意重排，因此每位应换成该类中尚未使用的最大数码。
>
> 先统计 $0$ 到 $9$ 的出现次数。从左到右看原数每一位的奇偶，从 $9$ 或 $8$ 起向下找仍有剩余的同奇偶数码写入答案。按位重构即可。

我们可以用一个长度为 $10$ 的数组 $\textit{cnt}$ 统计整数 $\textit{num}$ 中所有数字出现的次数，用一个下标数组 $\textit{idx}$ 记录当前最大可用偶数和奇数，初始时 $\textit{idx}$ 为 $[8, 9]$。

接下来，我们依次遍历整数 $\textit{num}$ 的每个数字，如果数字为奇数，则取 $\textit{idx}$ 下标为 $1$ 对应的数字，否则取下标为 $0$ 对应的数字。如果该数字出现的次数为 $0$，则需要将数字减 $2$，继续判断，直到存在满足条件的数。然后，我们更新答案，以及数字出现的次数，继续遍历，直到遍历到整数 $\textit{num}$。

时间复杂度 $O(\log \textit{num})$，空间复杂度 $O(\log \textit{num})$。

## Solution Explanation (English)

### Solution 1: Counting

> **Thinking**
>
> We may swap digits of the same parity and want the largest decimal value. $\textit{num} \le 10^9$ has few digits, yet searching permutations is unnecessary: digits of one parity may be rearranged freely, so each position should take the largest remaining digit of that parity.
>
> Count digits $0$ through $9$. Walking the original number left to right, pick the next unused even or odd digit starting from $8$ or $9$.

We can use an array $\textit{cnt}$ of length $10$ to count the occurrences of each digit in the integer $\textit{num}$. We also use an index array $\textit{idx}$ to record the largest available even and odd digits, initially set to $[8, 9]$.

Next, we traverse each digit of the integer $\textit{num}$. If the digit is odd, we take the digit corresponding to index $1$ in $\textit{idx}$; otherwise, we take the digit corresponding to index $0$. If the count of the digit is $0$, we decrement the digit by $2$ and continue checking until we find a digit that meets the condition. Then, we update the answer and the count of the digit, and continue traversing until we have processed all digits of the integer $\textit{num}$.

The time complexity is $O(\log \textit{num})$, and the space complexity is $O(\log \textit{num})$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入正整数 num"]) --> A["统计 0 至 9 各数码频次 cnt，置奇偶指针 idx = [8, 9]"]
    A --> B["从左到右遍历 num 的每一位数字 x"]
    B --> C{"cnt[idx[x mod 2]] = 0?"}
    C -->|"是"| D["指针 idx[x mod 2] 减 2"]
    D --> C
    C -->|"否"| E["将当前最大同奇偶数码拼入 ans 并扣减 cnt"]
    E --> B
    B -->|"遍历结束"| Z(["返回重构最大数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2231 Largest Number After Digit Swaps by Parity.js](./2231%20Largest%20Number%20After%20Digit%20Swaps%20by%20Parity.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/largest-number-after-digit-swaps-by-parity/description/
 */

/**
 * @param {number} num
 * @return {number}
 */
function largestInteger(num) {
    const s = num.toString().split('');
    const cnt = Array(10).fill(0);
    for (const c of s){
        cnt[+c]++;
    }
    const idx = [
        8,
        9
    ];
    let ans = 0;
    for (const c of s){
        const x = +c;
        while(cnt[idx[x % 2]] === 0){
            idx[x % 2] -= 2;
        }
        ans = ans * 10 + idx[x % 2];
        cnt[idx[x % 2]]--;
    }
    return ans;
}
```

### Go

> 源码：[2231 Largest Number After Digit Swaps by Parity.go](./2231%20Largest%20Number%20After%20Digit%20Swaps%20by%20Parity.go)

```go
// @desc see:https://leetcode.com/problems/largest-number-after-digit-swaps-by-parity/description/

func largestInteger(num int) int {
	s := []byte(fmt.Sprint(num))
	cnt := [10]int{}

	for _, c := range s {
		cnt[c-'0']++
	}

	idx := [2]int{8, 9}
	ans := 0

	for _, c := range s {
		x := int(c - '0')
		for cnt[idx[x&1]] == 0 {
			idx[x&1] -= 2
		}
		ans = ans*10 + idx[x&1]
		cnt[idx[x&1]]--
	}

	return ans
}
```

### Rust

> 源码：[2231 Largest Number After Digit Swaps by Parity.rs](./2231%20Largest%20Number%20After%20Digit%20Swaps%20by%20Parity.rs)

```rust
// @desc see:https://leetcode.com/problems/largest-number-after-digit-swaps-by-parity/description/

use std::cmp::Reverse;

impl Solution {
    pub fn largest_integer(num: i32) -> i32 {
        let mut num = num.cast_unsigned();
        let mut digits = [0; 10];
        let mut digits_len = 0;
        let mut even_digits = ([0; 10], 0);
        let mut odd_digits = ([0; 10], 0);

        while num != 0 {
            let digit = (num % 10) as u8;

            num /= 10;

            digits[digits_len] = digit;
            digits_len += 1;

            let digits = if digit.is_multiple_of(2) {
                &mut even_digits
            } else {
                &mut odd_digits
            };

            digits.0[digits.1] = digit;
            digits.1 += 1;
        }

        let digits = &digits[..digits_len];
        let even_digits = &mut even_digits.0[..even_digits.1];
        let odd_digits = &mut odd_digits.0[..odd_digits.1];
        let reverse = |&x: &_| Reverse(x);

        even_digits.sort_unstable_by_key(reverse);
        odd_digits.sort_unstable_by_key(reverse);

        let mut even_iter = even_digits.iter().copied().map(u32::from);
        let mut odd_iter = odd_digits.iter().copied().map(u32::from);

        let mut result = 0;

        for &digit in digits.iter().rev() {
            let iter = if digit % 2 == 0 {
                even_iter.by_ref()
            } else {
                odd_iter.by_ref()
            };

            result = result * 10 + iter.next().unwrap();
        }

        result as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2231](https://leetcode.cn/problems/largest-number-after-digit-swaps-by-parity/description/) · [LeetCode #2231](https://leetcode.com/problems/largest-number-after-digit-swaps-by-parity/description/)。
