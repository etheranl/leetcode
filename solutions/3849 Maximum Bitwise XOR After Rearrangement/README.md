# [3849. 重新排列后的最大按位异或值 (Maximum Bitwise XOR After Rearrangement)](https://leetcode.cn/problems/maximum-bitwise-xor-after-rearrangement/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`位运算`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-bitwise-xor-after-rearrangement/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-bitwise-xor-after-rearrangement/description/) | 源码：[JavaScript](./3849%20Maximum%20Bitwise%20XOR%20After%20Rearrangement.js) · [Go](./3849%20Maximum%20Bitwise%20XOR%20After%20Rearrangement.go) · [Rust](./3849%20Maximum%20Bitwise%20XOR%20After%20Rearrangement.rs)

## 题目描述

<p>给你两个长度均为 <code>n</code> 的二进制字符串 <code>s</code> 和 <code>t</code>。</p>

<p>你可以按任意顺序 <strong>重新排列</strong> <code>t</code> 中的字符，但 <code>s</code> <strong>必须保持不变</strong>。</p>

<p>返回一个长度为 <code>n</code> 的 <strong>二进制字符串</strong>，表示将 <code>s</code> 与重新排列后的 <code>t</code> 进行按位 <strong>异或 (XOR)</strong> 运算所能获得的 <strong>最大</strong> 整数值。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">s = "101", t = "011"</span></p>

<p><strong>输出:</strong> <span class="example-io">"110"</span></p>

<p><strong>解释:</strong></p>

<ul>
	<li><code>t</code> 的一个最佳重新排列方式是 <code>"011"</code>。</li>
	<li><code>s</code> 与重新排列后的 <code>t</code> 进行按位异或的结果是 <code>"101" XOR "011" = "110"</code>，这是可能的最大值。</li>
</ul>
</div>

<p><strong class="example">示例 2:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">s = "0110", t = "1110"</span></p>

<p><strong>输出:</strong> <span class="example-io">"1101"</span></p>

<p><strong>解释:</strong></p>

<ul>
	<li><code>t</code> 的一个最佳重新排列方式是 <code>"1011"</code>。</li>
	<li><code>s</code> 与重新排列后的 <code>t</code> 进行按位异或的结果是 <code>"0110" XOR "1011" = "1101"</code>，这是可能的最大值。</li>
</ul>
</div>

<p><strong class="example">示例 3:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">s = "0101", t = "1001"</span></p>

<p><strong>输出:</strong> <span class="example-io">"1111"</span></p>

<p><strong>解释:</strong></p>

<ul>
	<li><code>t</code> 的一个最佳重新排列方式是 <code>"1010"</code>。</li>
	<li><code>s</code> 与重新排列后的 <code>t</code> 进行按位异或的结果是 <code>"0101" XOR "1010" = "1111"</code>，这是可能的最大值。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= n == s.length == t.length &lt;= 2 * 10<sup>5</sup></code></li>
	<li><code>s[i]</code> 和 <code>t[i]</code> 不是 <code>'0'</code> 就是 <code>'1'</code>。</li>
</ul>

## 解题思路（中文）

### 方法一：贪心

> **思考**
>
> 可重排 $t$ 使 $s \oplus t$ 的二进制值最大。 $s$ 固定，高位为 $1$ 更优。
>
> 第 $i$ 位若能配到与 $s[i]$ 相反的 $t$ 字符，该位即为 $1$。应优先把相反字符用在更靠左的位置。
>
> 统计 $t$ 中 $0,1$ 个数，从左到右：若相反字符仍有剩余则用掉并置 $1$，否则只能用相同字符，该位为 $0$。
>
> 贪心消耗保证高位优先取 $1$。

我们用一个长度为 $2$ 的数组 $\textit{cnt}$ 来统计字符串 $t$ 中字符 '0' 和字符 '1' 的数量。

然后我们遍历字符串 $s$，对于每个字符 $s[i]$，我们希望在字符串 $t$ 中找到一个与 $s[i]$ 不同的字符来进行异或运算，以获得更大的结果。如果找到了这样的字符，我们就将答案的第 $i$ 位设置为 '1'，并将该字符的数量减一；否则，我们只能使用与 $s[i]$ 相同的字符进行异或运算，答案的第 $i$ 位保持为 '0'，并将该字符的数量减一。最后返回答案即可。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1: Greedy

> **Thinking**
>
> We may reorder $t$ to maximize the integer $s \oplus t$. $s$ is fixed, so a $1$ in a higher bit is better.
>
> Bit $i$ becomes $1$ if we still have a $t$ character opposite $s[i]$. Those opposite characters should be spent on the leftmost bits.
>
> Count $0$s and $1$s in $t$. Left to right, spend an opposite character when one remains; otherwise spend a matching one and leave a $0$.
>
> Greedy consumption prefers $1$s in high positions.

We use an array $\textit{cnt}$ of length $2$ to count the number of character '0' and character '1' in string $t$.

Then we iterate through string $s$. For each character $s[i]$, we want to find a character in string $t$ that is different from $s[i]$ to perform the XOR operation, in order to get a larger result. If we find such a character, we set the $i$-th bit of the answer to '1' and decrement the count of that character by one; otherwise, we can only use a character that is the same as $s[i]$ for the XOR operation, the $i$-th bit of the answer remains '0', and we decrement the count of that character by one. Finally, we return the answer.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of string $s$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入等长二进制串 s 与 t"]) --> A["统计字符串 t 中 0 与 1 的可用个数 cnt"]
    A --> B["从高位到低位遍历 s[i]"]
    B --> C{"与 s[i] 相反的字符 cnt[x^1] 大于 0?"}
    C -->|"是"| D["消耗相反字符并置结果当前位为 1"]
    C -->|"否"| E["消耗相同字符并置结果当前位为 0"]
    D --> B
    E --> B
    B -->|"遍历结束"| Z(["返回最大异或二进制串"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3849 Maximum Bitwise XOR After Rearrangement.js](./3849%20Maximum%20Bitwise%20XOR%20After%20Rearrangement.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-bitwise-xor-after-rearrangement/description/
 */

/**
 * @param {string} s
 * @param {string} t
 * @return {string}
 */
function maximumXor(s, t) {
    const cnt = [
        0,
        0
    ];
    for (const c of t){
        cnt[Number(c)]++;
    }
    const ans = new Array(s.length).fill('0');
    for(let i = 0; i < s.length; i++){
        const x = Number(s[i]);
        if (cnt[x ^ 1] > 0) {
            cnt[x ^ 1]--;
            ans[i] = '1';
        } else {
            cnt[x]--;
        }
    }
    return ans.join('');
}
```

### Go

> 源码：[3849 Maximum Bitwise XOR After Rearrangement.go](./3849%20Maximum%20Bitwise%20XOR%20After%20Rearrangement.go)

```go
// @desc see:https://leetcode.com/problems/maximum-bitwise-xor-after-rearrangement/description/

func maximumXor(s string, t string) string {
	cnt := make([]int, 2)
	for _, c := range t {
		cnt[c-'0']++
	}

	ans := make([]byte, len(s))
	for i := 0; i < len(s); i++ {
		x := s[i] - '0'
		if cnt[x^1] > 0 {
			cnt[x^1]--
			ans[i] = '1'
		} else {
			cnt[x]--
			ans[i] = '0'
		}
	}

	return string(ans)
}
```

### Rust

> 源码：[3849 Maximum Bitwise XOR After Rearrangement.rs](./3849%20Maximum%20Bitwise%20XOR%20After%20Rearrangement.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-bitwise-xor-after-rearrangement/description/

impl Solution {
    pub fn maximum_xor(s: String, t: String) -> String {
        let mut result = s.into_bytes();
        let mut ones = t.bytes().map(|c| u32::from(c & 1)).sum::<u32>();
        let mut zeros = t.len() as u32 - ones;
        let mut iter = result.iter_mut();

        while let Some(c) = iter.next() {
            if *c == b'0' {
                if ones == 0 {
                    break;
                }

                *c = b'1';
                ones -= 1;
            } else {
                if zeros == 0 {
                    *c ^= 1;
                    iter.for_each(|c| *c ^= 1);

                    break;
                }

                zeros -= 1;
            }
        }

        String::from_utf8(result).unwrap()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3849](https://leetcode.cn/problems/maximum-bitwise-xor-after-rearrangement/description/) · [LeetCode #3849](https://leetcode.com/problems/maximum-bitwise-xor-after-rearrangement/description/)。
