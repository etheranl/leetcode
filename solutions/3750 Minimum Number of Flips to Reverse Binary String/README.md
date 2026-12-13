# [3750. 最少翻转次数得到反转二进制字符串 (Minimum Number of Flips to Reverse Binary String)](https://leetcode.cn/problems/minimum-number-of-flips-to-reverse-binary-string/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`位运算`、`数学`、`双指针`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-number-of-flips-to-reverse-binary-string/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-number-of-flips-to-reverse-binary-string/description/) | 源码：[JavaScript](./3750%20Minimum%20Number%20of%20Flips%20to%20Reverse%20Binary%20String.js) · [Go](./3750%20Minimum%20Number%20of%20Flips%20to%20Reverse%20Binary%20String.go) · [Rust](./3750%20Minimum%20Number%20of%20Flips%20to%20Reverse%20Binary%20String.rs)

## 题目描述

<p>给你一个 <strong>正</strong> 整数 <code>n</code>。</p>

<p>令 <code>s</code> 为 <code>n</code> 的 <strong>二进制表示</strong>（不含前导零）。</p>

<p>二进制字符串 <code>s</code> 的 <strong>反转</strong> 是指将 <code>s</code> 中的字符按相反顺序排列得到的字符串。</p>

<p>你可以翻转 <code>s</code> 中的任意一位（将 <code>0 → 1</code> 或 <code>1 → 0</code>）。每次翻转 <strong>仅</strong> 影响一位。</p>

<p>请返回使 <code>s</code> 等于其原始形式的反转所需的 <strong>最少</strong> 翻转次数。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 7</span></p>

<p><strong>输出：</strong> <span class="example-io">0</span></p>

<p><strong>解释：</strong></p>

<p>7 的二进制表示为 <code>"111"</code>。其反转也是 <code>"111"</code>，两者相同。因此，不需要翻转。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 10</span></p>

<p><strong>输出：</strong> <span class="example-io">4</span></p>

<p><strong>解释：</strong></p>

<p>10 的二进制表示为 <code>"1010"</code>。其反转为 <code>"0101"</code>。必须翻转所有四位才能使它们相等。因此，所需的最少翻转次数为 4。</p>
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
> 要使二进制串等于其反转，对应位置必须相同。 $n$ 的二进制长度只有 $O(\log n)$，把 $n$ 转成二进制后比较对称位置，每一位不同需要翻转两端各一次，故答案是不同对数的两倍。

我们首先将整数 $n$ 转换成二进制字符串 $s$，然后我们使用双指针分别从字符串的两端向中间遍历，统计对应位置字符不同的个数 $\textit{cnt}$。由于每次翻转只能影响一位，因此总的翻转次数为 $\textit{cnt} \times 2$。

时间复杂度 $O(\log n)$，空间复杂度 $O(\log n)$。其中 $n$ 是输入的整数。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> A binary string equals its reverse iff mirrored positions match. $n$ has only $O(\log n)$ bits, so we convert it and compare symmetric positions; each mismatch requires flipping both ends, and the answer is twice the number of mismatched pairs.

We first convert the integer $n$ into a binary string $s$. Then we use two pointers to traverse from both ends of the string towards the center, counting the number of positions where the characters differ, denoted as $\textit{cnt}$. Since each flip can only affect one bit, the total number of flips is $\textit{cnt} \times 2$.

The time complexity is $O(\log n)$, and the space complexity is $O(\log n)$, where $n$ is the input integer.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数 n"]) --> A["将 n 转为二进制字符串 s，设长度 m"]
    A --> B{"双指针对比对称位 s[i] 与 s[m - 1 - i]?"}
    B -->|"是"| C{"两对称位字符不同?"}
    C -->|"是"| D["不等对数 cnt 加 1"]
    D --> B
    C -->|"否"| B
    B -->|"结束"| Z(["返回最少翻转次数 cnt * 2"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3750 Minimum Number of Flips to Reverse Binary String.js](./3750%20Minimum%20Number%20of%20Flips%20to%20Reverse%20Binary%20String.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-number-of-flips-to-reverse-binary-string/description/
 */

/**
 * @param {number} n
 * @return {number}
 */
function minimumFlips(n) {
    const s = n.toString(2);
    const m = s.length;
    let cnt = 0;
    for(let i = 0; i < m / 2; i++){
        if (s[i] !== s[m - i - 1]) {
            cnt++;
        }
    }
    return cnt * 2;
}
```

### Go

> 源码：[3750 Minimum Number of Flips to Reverse Binary String.go](./3750%20Minimum%20Number%20of%20Flips%20to%20Reverse%20Binary%20String.go)

```go
// @desc see:https://leetcode.com/problems/minimum-number-of-flips-to-reverse-binary-string/description/

func minimumFlips(n int) int {
    s := strconv.FormatInt(int64(n), 2)
    m := len(s)
    cnt := 0
    for i := 0; i < m/2; i++ {
        if s[i] != s[m-i-1] {
            cnt++
        }
    }
    return cnt * 2
}
```

### Rust

> 源码：[3750 Minimum Number of Flips to Reverse Binary String.rs](./3750%20Minimum%20Number%20of%20Flips%20to%20Reverse%20Binary%20String.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-number-of-flips-to-reverse-binary-string/description/

impl Solution {
    pub fn minimum_flips(n: i32) -> i32 {
        let mut reversed = 0;
        let mut x = n;

        while x != 0 {
            reversed = (reversed << 1) | (x & 1);
            x >>= 1;
        }

        (n ^ reversed).count_ones().cast_signed()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3750](https://leetcode.cn/problems/minimum-number-of-flips-to-reverse-binary-string/description/) · [LeetCode #3750](https://leetcode.com/problems/minimum-number-of-flips-to-reverse-binary-string/description/)。
