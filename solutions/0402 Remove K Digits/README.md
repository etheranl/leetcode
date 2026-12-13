# [402. 移掉 K 位数字 (Remove K Digits)](https://leetcode.cn/problems/remove-k-digits/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`栈`、`贪心`、`字符串`、`单调栈`
>
> [力扣中文题面](https://leetcode.cn/problems/remove-k-digits/description/) · [LeetCode 英文题面](https://leetcode.com/problems/remove-k-digits/description/) | 源码：[JavaScript](./402%20Remove%20K%20Digits.js) · [Go](./402%20Remove%20K%20Digits.go) · [Rust](./402%20Remove%20K%20Digits.rs)

## 题目描述

<p>给你一个以字符串表示的非负整数 <code>num</code> 和一个整数 <code>k</code> ，移除这个数中的 <code>k</code><em> </em>位数字，使得剩下的数字最小。请你以字符串形式返回这个最小的数字。</p>
 

<p><strong>示例 1 ：</strong></p>

<pre>
<strong>输入：</strong>num = "1432219", k = 3
<strong>输出：</strong>"1219"
<strong>解释：</strong>移除掉三个数字 4, 3, 和 2 形成一个新的最小的数字 1219 。
</pre>

<p><strong>示例 2 ：</strong></p>

<pre>
<strong>输入：</strong>num = "10200", k = 1
<strong>输出：</strong>"200"
<strong>解释：</strong>移掉首位的 1 剩下的数字为 200. 注意输出不能有任何前导零。
</pre>

<p><strong>示例 3 ：</strong></p>

<pre>
<strong>输入：</strong>num = "10", k = 2
<strong>输出：</strong>"0"
<strong>解释：</strong>从原数字移除所有的数字，剩余为空就是 0 。
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 <= k <= num.length <= 10<sup>5</sup></code></li>
	<li><code>num</code> 仅由若干位数字（0 - 9）组成</li>
	<li>除了 <strong>0</strong> 本身之外，<code>num</code> 不含任何前导零</li>
</ul>

## 解题思路（中文）

### 方法一：贪心算法

> **思考**
>
> 删除 $k$ 位后希望剩下的数字最小。相同位数的大小由最高不同位决定，因此应从高位起尽量丢掉左侧偏大的数字。
>
> 从左到右维护单调不降栈：当前位更小则弹出栈顶，相当于删掉更高位的大数，并消耗一次删除额度。删满 $k$ 位后截取剩余长度，再去掉前导零。
>
> 扫描必须自左向右：只有先删掉左侧较大数字，右侧较小数字才能进入更高位。

前置知识：两个相同位数的数字大小关系取决于第一个不同位的数的大小。

基本的思路如下：

- 从左到右遍历数组元素；
- 对于遍历到的当前元素，选择保留；
- 但可以选择性丢弃前面的相邻元素，丢弃与否取决于当前元素和前面相邻元素的大小；
- 根据前置知识可知当当前元素小于前面相邻元素时可以移除前面相邻的元素。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。

## Solution Explanation (English)

### Solution 1: Greedy Algorithm

> **Thinking**
>
> After deleting $k$ digits we want the smallest remaining number. Equal-length integers are compared from the first differing digit, so larger digits on the left should be removed first.
>
> A non-decreasing stack from left to right pops the top whenever the current digit is smaller, spending one deletion. Then keep the leftover length and strip leading zeros.
>
> The scan has to go left to right: a smaller digit can occupy a higher place only after a larger left digit is gone.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数字字符串 num 与删除位数 k"]) --> A["初始化单调不降栈 stack"]
    A --> B["从左到右遍历每位数字 digit"]
    B --> C{"k 大于 0 且栈顶大于 digit?"}
    C -->|"是"| D["弹出栈顶大数并令 k 减 1"]
    D --> C
    C -->|"否"| E["将当前 digit 压入栈中"]
    E --> B
    B --> F["截取前 stack.length - k 位并去除前导零"]
    F --> Z(["若为空则返回 0，否则返回最小数串"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[402 Remove K Digits.js](./402%20Remove%20K%20Digits.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/remove-k-digits/description/
 */

/**
 * @param {string} num
 * @param {number} k
 * @return {string}
 */
var removeKdigits = function (num, k) {
  const stack = [];
  for (const digit of num) {
    while (k > 0 && stack.length && stack[stack.length - 1] > digit) {
      stack.pop();
      k--;
    }
    stack.push(digit);
  }
  return stack.slice(0, stack.length - k).join('').replace(/^0+/, '') || '0';
};
```

### Go

> 源码：[402 Remove K Digits.go](./402%20Remove%20K%20Digits.go)

```go
// @desc see:https://leetcode.com/problems/remove-k-digits/description/

func removeKdigits(num string, k int) string {
	stk, remain := make([]byte, 0), len(num)-k
	for i := 0; i < len(num); i++ {
		n := len(stk)
		for k > 0 && n > 0 && stk[n-1] > num[i] {
			stk = stk[:n-1]
			n, k = n-1, k-1
		}
		stk = append(stk, num[i])
	}

	for i := 0; i < len(stk) && i < remain; i++ {
		if stk[i] != '0' {
			return string(stk[i:remain])
		}
	}
	return "0"
}
```

### Rust

> 源码：[402 Remove K Digits.rs](./402%20Remove%20K%20Digits.rs)

```rust
// @desc see:https://leetcode.com/problems/remove-k-digits/description/

impl Solution {
    pub fn remove_kdigits(num: String, k: i32) -> String {
        let mut num = num;
        let n = num.len();
        let k = k as usize;

        if k == n {
            num.replace_range(.., "0");
        } else {
            let mut bytes = num.into_bytes();
            let length = n - k;

            let mut stack_top = bytes[..length]
                .iter()
                .zip(&bytes[1..])
                .position(|(lhs, rhs)| lhs > rhs)
                .unwrap_or(length);

            let mut i = stack_top + 1;

            while i - stack_top != k {
                let start = i.saturating_sub(k);
                let digit = bytes[i];
                let insertion_point = start + bytes[start..stack_top].partition_point(|&d| d <= digit);

                if insertion_point != length {
                    bytes[insertion_point] = digit;
                    stack_top = insertion_point + 1;
                }

                i += 1;
            }

            bytes.drain(stack_top..i);

            if let Some(i) = bytes.iter().position(|&d| d != b'0') {
                bytes.drain(..i);
            } else {
                bytes.truncate(1);
            }

            num = String::from_utf8(bytes).unwrap();
        }

        num
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #402](https://leetcode.cn/problems/remove-k-digits/description/) · [LeetCode #402](https://leetcode.com/problems/remove-k-digits/description/)。
