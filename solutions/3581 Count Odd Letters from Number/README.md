# [3581. 计算数字中的奇数字母数量 (Count Odd Letters from Number) 🔒](https://leetcode.cn/problems/count-odd-letters-from-number/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`哈希表`、`字符串`、`计数`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/count-odd-letters-from-number/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-odd-letters-from-number/description/) | 源码：[JavaScript](./3581%20Count%20Odd%20Letters%20from%20Number.js) · [Go](./3581%20Count%20Odd%20Letters%20from%20Number.go) · [Rust](./3581%20Count%20Odd%20Letters%20from%20Number.rs)

## 题目描述

<p>你被给定一个整数 <code>n</code>，执行以下步骤：</p>

<ul>
	<li>将&nbsp;<code>n</code>&nbsp;的每个数位转换为它的小写英文单词（例如 4 → "four", 1 → "one"）。</li>
	<li>将那些单词按照 <strong>原始数字顺序</strong> <strong>连接</strong> 起来形成一个字符串 <code>s</code>。</li>
</ul>

<p>返回字符串 <code>s</code> 中出现 <strong>奇数</strong> 次的 <strong>不同</strong> 字符的数量。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>n = 41</span></p>

<p><span class="example-io"><b>输出：</b>5</span></p>

<p><strong>解释：</strong></p>

<p>41 → <code>"fourone"</code></p>

<p>出现奇数次的字母：<code>'f'</code>，<code>'u'</code>，<code>'r'</code>，<code>'n'</code>，<code>'e'</code>。因此，答案为 5。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>n = 20</span></p>

<p><span class="example-io"><b>输出：</b>5</span></p>

<p><strong>解释：</strong></p>

<p>20 → <code>"twozero"</code></p>

<p>出现奇数次的字母：<code>'t'</code>，<code>'w'</code>，<code>'z'</code>，<code>'e'</code>，<code>'r'</code>。因此，答案为 5。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：模拟 + 位运算

> **思考**
>
> 把 $n$ 的各位写成英文后，统计出现奇数次的字母种数。字母只有 $26$ 个，可用一个整数位掩码表示奇偶。
>
> 每读入一个字母就异或对应位，最后 $\textit{popcount}$ 即奇数次字母个数。不必真正拼接长串。

我们可以将每个数字转换为对应的英文单词，然后统计每个字母出现的次数。由于字母的数量有限，我们可以使用一个整数 $\textit{mask}$ 来表示每个字母的出现情况。具体地，我们可以将字母映射到整数的二进制位上，如果某个字母出现了奇数次，则对应的二进制位为 1，否则为 0。最后，我们只需要统计 $\textit{mask}$ 中为 1 的位数，即为答案。

时间复杂度 $O(\log n)$，空间复杂度 $O(1)$。其中 $n$ 是输入的整数。

## Solution Explanation (English)

### Solution 1: Simulation + Bit Manipulation

> **Thinking**
>
> Spell each digit of $n$ in English and count letters that occur an odd number of times. Twenty-six letters fit in a bit mask of parities.
>
> XOR the bit of every letter; the popcount is the number of odd letters. The words need not be concatenated into one string.

We can convert each number into its corresponding English word, then count the frequency of each letter. Since the number of letters is limited, we can use an integer $\textit{mask}$ to represent the occurrence of each letter. Specifically, we can map each letter to a binary bit of the integer. If a letter appears an odd number of times, the corresponding binary bit is 1; otherwise, it's 0. Finally, we only need to count the number of bits that are 1 in $\textit{mask}$, which is the answer.

The time complexity is $O(\log n)$, and the space complexity is $O(1)$, where $n$ is the input integer.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入正整数 n"]) --> A["初始化位掩码 mask = 0 与数字英文映射表"]
    A --> B{"n 大于 0?"}
    B -->|"是"| C["取末位 d = n % 10 并令 n = n / 10"]
    C --> D["遍历 d 的英文字符并异或对应比特位"]
    D --> B
    B -->|"否"| E["统计 mask 中二进制 1 的个数"]
    E --> Z(["返回奇数频次字母种数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3581 Count Odd Letters from Number.js](./3581%20Count%20Odd%20Letters%20from%20Number.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-odd-letters-from-number/description/
 */

function countOddLetters(n) {
    const d = {
        0: 'zero',
        1: 'one',
        2: 'two',
        3: 'three',
        4: 'four',
        5: 'five',
        6: 'six',
        7: 'seven',
        8: 'eight',
        9: 'nine'
    };
    let mask = 0;
    while(n > 0){
        const x = n % 10;
        n = Math.floor(n / 10);
        for (const c of d[x]){
            mask ^= 1 << c.charCodeAt(0) - 'a'.charCodeAt(0);
        }
    }
    return bitCount(mask);
}
function bitCount(i) {
    i = i - (i >>> 1 & 0x55555555);
    i = (i & 0x33333333) + (i >>> 2 & 0x33333333);
    i = i + (i >>> 4) & 0x0f0f0f0f;
    i = i + (i >>> 8);
    i = i + (i >>> 16);
    return i & 0x3f;
}
```

### Go

> 源码：[3581 Count Odd Letters from Number.go](./3581%20Count%20Odd%20Letters%20from%20Number.go)

```go
// @desc see:https://leetcode.com/problems/count-odd-letters-from-number/description/

func countOddLetters(n int) int {
	d := map[int]string{
		0: "zero",
		1: "one",
		2: "two",
		3: "three",
		4: "four",
		5: "five",
		6: "six",
		7: "seven",
		8: "eight",
		9: "nine",
	}

	mask := 0
	for n > 0 {
		x := n % 10
		n /= 10
		for _, c := range d[x] {
			mask ^= 1 << (c - 'a')
		}
	}

	return bits.OnesCount32(uint32(mask))
}
```

### Rust

> 源码：[3581 Count Odd Letters from Number.rs](./3581%20Count%20Odd%20Letters%20from%20Number.rs)

```rust
// @desc see:https://leetcode.com/problems/count-odd-letters-from-number/description/

impl Solution {
    pub fn count_odd_letters(mut n: i32) -> i32 {
        use std::collections::HashMap;

        let d: HashMap<i32, &str> = [
            (0, "zero"),
            (1, "one"),
            (2, "two"),
            (3, "three"),
            (4, "four"),
            (5, "five"),
            (6, "six"),
            (7, "seven"),
            (8, "eight"),
            (9, "nine"),
        ]
        .iter()
        .cloned()
        .collect();

        let mut mask: u32 = 0;

        while n > 0 {
            let x = n % 10;
            n /= 10;
            if let Some(word) = d.get(&x) {
                for c in word.chars() {
                    let bit = 1 << (c as u8 - b'a');
                    mask ^= bit as u32;
                }
            }
        }

        mask.count_ones() as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3581](https://leetcode.cn/problems/count-odd-letters-from-number/description/) · [LeetCode #3581](https://leetcode.com/problems/count-odd-letters-from-number/description/)。
