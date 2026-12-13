# [842. 将数组拆分成斐波那契序列 (Split Array into Fibonacci Sequence)](https://leetcode.cn/problems/split-array-into-fibonacci-sequence/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`字符串`、`回溯`
>
> [力扣中文题面](https://leetcode.cn/problems/split-array-into-fibonacci-sequence/description/) · [LeetCode 英文题面](https://leetcode.com/problems/split-array-into-fibonacci-sequence/description/) | 源码：[JavaScript](./842%20Split%20Array%20into%20Fibonacci%20Sequence.js) · [Go](./842%20Split%20Array%20into%20Fibonacci%20Sequence.go) · [Rust](./842%20Split%20Array%20into%20Fibonacci%20Sequence.rs)

## 题目描述

<p>给定一个数字字符串 <code>num</code>，比如 <code>"123456579"</code>，我们可以将它分成「斐波那契式」的序列 <code>[123, 456, 579]</code>。</p>

<p>形式上，<strong>斐波那契式&nbsp;</strong>序列是一个非负整数列表 <code>f</code>，且满足：</p>

<ul>
	<li><code>0 &lt;= f[i] &lt; 2<sup>31</sup></code>&nbsp;，（也就是说，每个整数都符合 <strong>32 位</strong>&nbsp;有符号整数类型）</li>
	<li><code>f.length &gt;= 3</code></li>
	<li>对于所有的<code>0 &lt;= i &lt; f.length - 2</code>，都有 <code>f[i] + f[i + 1] = f[i + 2]</code></li>
</ul>

<p>另外，请注意，将字符串拆分成小块时，每个块的数字一定不要以零开头，除非这个块是数字 <code>0</code> 本身。</p>

<p>返回从 <code>num</code> 拆分出来的任意一组斐波那契式的序列块，如果不能拆分则返回 <code>[]</code>。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>num = "1101111"
<strong>输出：</strong>[11,0,11,11]
<strong>解释：</strong>输出 [110,1,111] 也可以。</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入: </strong>num = "112358130"
<strong>输出: </strong>[]
<strong>解释: </strong>无法拆分。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>"0123"
<strong>输出：</strong>[]
<strong>解释：</strong>每个块的数字不能以零开头，因此 "01"，"2"，"3" 不是有效答案。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= num.length &lt;= 200</code></li>
	<li><code>num</code>&nbsp;中只含有数字</li>
</ul>

## 解题思路（中文）

### 方法一：回溯 + 剪枝

> **思考**
>
> 把数字串拆成至少三项的斐波那契序列，且每项为 $32$ 位整数。串长 $\le 200$，前两项确定后其余被完全决定，适合回溯。
>
> 枚举下一项的结束位置，禁止前导零，超上界或已大于前两项之和则剪枝。已有两项时必须恰好等于其和。搜到末尾且长度大于 $2$ 即成功。

我们设计一个函数 $\textit{dfs}(i)$，表示从字符串 $\textit{num}$ 的第 $i$ 个字符开始拆分，拆分出的斐波那契式序列是否满足题目要求。如果满足，我们就返回 $\textit{true}$，否则返回 $\textit{false}$。

函数 $\textit{dfs}(i)$ 的具体实现如下：

如果 $i$ 等于字符串 $\textit{num}$ 的长度，说明我们已经拆分完整个字符串，此时我们只需要判断拆分出的序列的长度是否大于 $2$ 即可。如果大于 $2$，说明我们找到了一组满足题目要求的斐波那契式序列，返回 $\textit{true}$；否则返回 $\textit{false}$。

如果 $i$ 小于字符串 $\textit{num}$ 的长度，我们需要枚举拆分出的第一个数 $x$，如果 $x$ 的长度大于 $1$，且以 $0$ 开头，说明 $x$ 不是一个合法的数，我们直接返回 $\textit{false}$。否则我们将 $x$ 转换成十进制数，如果 $x$ 大于 $2^{31} - 1$，或者 $x$ 大于 $\textit{ans}$ 的最后两个数之和，直接返回 $\textit{false}$。如果 $\textit{ans}$ 的长度小于 $2$，或者 $x$ 等于 $\textit{ans}$ 的最后两个数之和，我们将 $x$ 加入到 $\textit{ans}$ 中，然后继续拆分字符串 $\textit{num}$ 的后面的部分，如果返回 $\textit{true}$，说明我们找到了一组满足题目要求的斐波那契式序列，返回 $\textit{true}$；否则我们将 $x$ 从 $\textit{ans}$ 中移除，然后继续枚举拆分出的第一个数 $x$。

时间复杂度 $O(n \log^2 M)$，空间复杂度 $O(n)$。其中 $n$ 和 $M$ 分别是字符串 $\textit{num}$ 的长度和整型数的最大值。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> We split the digit string into a Fibonacci sequence of at least three 32-bit integers. Length $\le 200$: the first two terms determine the rest, so backtracking is natural.
>
> Try each end of the next term, forbid leading zeros, and prune when the value exceeds the 32-bit limit or the previous sum. With two terms already chosen, the next must match their sum. Success is reaching the end with more than two terms.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数字串 num，设上限 MAX_INT"]) --> A["从 index = 0 枚举下一段数字 val"]
    A --> B{"index == n 且序列长度 ≥ 3?"}
    B -->|"是"| Z(["成功返回序列 result"])
    B -->|"否"| C{"无前导零且 val ≤ MAX_INT?"}
    C -->|"否"| D["剪枝跳出当前循环"]
    C -->|"是"| E{"已有 ≥ 2 项时 val 与前两项和比较?"}
    E -->|"大于和"| D
    E -->|"小于和"| A
    E -->|"等于和或不足 2 项"| F["入栈 val 并递归 backtrack(next)"]
    F --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[842 Split Array into Fibonacci Sequence.js](./842%20Split%20Array%20into%20Fibonacci%20Sequence.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/split-array-into-fibonacci-sequence/description/
 */

/**
 * @param {string} num
 * @return {number[]}
 */
var splitIntoFibonacci = function(num) {
  const result = [];
  const MAX_INT = 2 ** 31 - 1;
  backtrack(0);
  return result;

  function backtrack(index) {
    if (index === num.length && result.length >= 3) return true;
    for (let length = 1; length <= num.length - index; length++) {
      if (num[index] === '0' && length > 1) break;
      const current = parseInt(num.substring(index, index + length));
      if (current > MAX_INT) break;
      if (result.length >= 2) {
        const sum = result[result.length - 1] + result[result.length - 2];
        if (current > sum) break;
        if (current < sum) continue;
      }
      result.push(current);
      if (backtrack(index + length)) return true;
      result.pop();
    }
    return false;
  }
};
```

### Go

> 源码：[842 Split Array into Fibonacci Sequence.go](./842%20Split%20Array%20into%20Fibonacci%20Sequence.go)

```go
// @desc see:https://leetcode.com/problems/split-array-into-fibonacci-sequence/description/

func splitIntoFibonacci(num string) []int {
	n := len(num)
	ans := []int{}
	var dfs func(int) bool
	dfs = func(i int) bool {
		if i == n {
			return len(ans) > 2
		}
		x := 0
		for j := i; j < n; j++ {
			if j > i && num[i] == '0' {
				break
			}
			x = x*10 + int(num[j]-'0')
			if x > math.MaxInt32 || (len(ans) > 1 && x > ans[len(ans)-1]+ans[len(ans)-2]) {
				break
			}
			if len(ans) < 2 || x == ans[len(ans)-1]+ans[len(ans)-2] {
				ans = append(ans, x)
				if dfs(j + 1) {
					return true
				}
				ans = ans[:len(ans)-1]
			}
		}
		return false
	}
	dfs(0)
	return ans
}
```

### Rust

> 源码：[842 Split Array into Fibonacci Sequence.rs](./842%20Split%20Array%20into%20Fibonacci%20Sequence.rs)

```rust
// @desc see:https://leetcode.com/problems/split-array-into-fibonacci-sequence/description/

impl Solution {
    fn iter_integer_prefixes(first: u8, s: &[u8], mut callback: impl FnMut(i32, &[u8]) -> bool) -> bool {
        if first == 0 {
            return callback(0, s);
        }

        let mut iter = s.iter();
        let mut value = i32::from(first);

        loop {
            if callback(value, iter.as_slice()) {
                return true;
            }

            if let Some(next_value) = iter
                .next()
                .and_then(|&digit| value.checked_mul(10)?.checked_add(digit.into()))
            {
                value = next_value;
            } else {
                break;
            }
        }

        false
    }

    fn get_digits(mut x: i32, buffer: &mut [u8; 10]) -> &[u8] {
        let mut i = 10;

        while x != 0 {
            i -= 1;
            buffer[i] = (x % 10) as _;
            x /= 10;
        }

        if i == 10 {
            i = 9;
            buffer[i] = 0;
        }

        &buffer[i..]
    }

    fn check(mut first: i32, mut second: i32, mut s: &[u8], buffer: &mut [u8; 10], result: &mut Vec<i32>) -> bool {
        if let Some(third) = first.checked_add(second) {
            let mut digits = Self::get_digits(third, buffer);

            if s.starts_with(digits) {
                result.push(third);
                first = second;
                second = third;
                s = &s[digits.len()..];

                loop {
                    if s.is_empty() {
                        return true;
                    }

                    if let Some(third) = first.checked_add(second) {
                        digits = Self::get_digits(third, buffer);

                        if s.starts_with(digits) {
                            result.push(third);
                            first = second;
                            second = third;
                            s = &s[digits.len()..];
                        } else {
                            break;
                        }
                    } else {
                        break;
                    }
                }
            }
        }

        result.truncate(2);

        false
    }

    pub fn split_into_fibonacci(num: String) -> Vec<i32> {
        let mut num = num.into_bytes();

        for digit in &mut num {
            *digit -= b'0';
        }

        let mut result = Vec::new();
        let mut buffer = [0_u8; 10];
        let (&digit_1, rest) = num.split_first().unwrap();

        Self::iter_integer_prefixes(digit_1, rest, |first, s| {
            s.split_first().is_some_and(|(&digit_2, rest)| {
                result.push(first);

                let success = Self::iter_integer_prefixes(digit_2, rest, |second, s| {
                    result.push(second);

                    let success = Self::check(first, second, s, &mut buffer, &mut result);

                    if !success {
                        result.pop();
                    }

                    success
                });

                if !success {
                    result.pop();
                }

                success
            })
        });

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #842](https://leetcode.cn/problems/split-array-into-fibonacci-sequence/description/) · [LeetCode #842](https://leetcode.com/problems/split-array-into-fibonacci-sequence/description/)。
