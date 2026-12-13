# [1147. 段式回文 (Longest Chunked Palindrome Decomposition)](https://leetcode.cn/problems/longest-chunked-palindrome-decomposition/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`贪心`、`双指针`、`字符串`、`动态规划`、`哈希函数`、`滚动哈希`
>
> [力扣中文题面](https://leetcode.cn/problems/longest-chunked-palindrome-decomposition/description/) · [LeetCode 英文题面](https://leetcode.com/problems/longest-chunked-palindrome-decomposition/description/) | 源码：[JavaScript](./1147%20Longest%20Chunked%20Palindrome%20Decomposition.js) · [Go](./1147%20Longest%20Chunked%20Palindrome%20Decomposition.go) · [Rust](./1147%20Longest%20Chunked%20Palindrome%20Decomposition.rs)

## 题目描述

<p>你会得到一个字符串&nbsp;<code>text</code>&nbsp;。你应该把它分成 <code>k</code>&nbsp;个子字符串&nbsp;<code>(subtext1, subtext2，…， subtextk)</code>&nbsp;，要求满足:</p>

<ul>
	<li><code>subtext<sub>i</sub></code><sub>&nbsp;</sub>是 <strong>非空&nbsp;</strong>字符串</li>
	<li>所有子字符串的连接等于 <code>text</code> ( 即<code>subtext<sub>1</sub>&nbsp;+ subtext<sub>2</sub>&nbsp;+ ... + subtext<sub>k</sub>&nbsp;== text</code>&nbsp;)</li>
	<li>对于所有 <font color="#c7254e"><font face="Menlo, Monaco, Consolas, Courier New, monospace"><span style="font-size:12.6px"><span style="background-color:#f9f2f4">i</span></span></font></font>&nbsp;的有效值( 即&nbsp;<code>1 &lt;= i&nbsp;&lt;= k</code> ) ，<code>subtext<sub>i</sub>&nbsp;== subtext<sub>k - i + 1</sub></code> 均成立</li>
</ul>

<p>返回<code>k</code>可能最大值。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>text = "ghiabcdefhelloadamhelloabcdefghi"
<strong>输出：</strong>7
<strong>解释：</strong>我们可以把字符串拆分成 "(ghi)(abcdef)(hello)(adam)(hello)(abcdef)(ghi)"。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>text = "merchant"
<strong>输出：</strong>1
<strong>解释：</strong>我们可以把字符串拆分成 "(merchant)"。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>text = "antaprezatepzapreanta"
<strong>输出：</strong>11
<strong>解释：</strong>我们可以把字符串拆分成 "(a)(nt)(a)(pre)(za)(tep)(za)(pre)(a)(nt)(a)"。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= text.length &lt;= 1000</code></li>
	<li><code>text</code>&nbsp;仅由小写英文字符组成</li>
</ul>

## 解题思路（中文）

### 方法一：贪心 + 双指针

> **思考**
>
> 段式回文要求左右段文字相等。为使段数最多，应尽量切出最短的一对相等前后缀：更长的一对总可以再拆。双指针从两端增长长度 $k$，一旦 `text[i:i+k]` 与右端对应串相等就切下并各进 $2$，中间剩一段则再加 $1$。

我们可以从字符串的两端开始，寻找长度最短的、相同且不重叠的前后缀：

- 如果找不到这样的前后缀，那么整个字符串作为一个段式回文，答案加 $1$；
- 如果找到了这样的前后缀，那么这个前后缀作为一个段式回文，答案加 $2$，然后继续寻找剩下的字符串的前后缀。

以上贪心策略的证明如下：

假设有一个前后缀 $A_1$ 和 $A_2$ 满足条件，又有一个前后缀 $B_1$ 和 $B_4$ 满足条件，由于 $A_1 = A_2$，且 $B_1=B_4$，那么有 $B_3=B_1=B_4=B_2$，并且 $C_1 = C_2$，因此，如果我们贪心地将 $B_1$ 和 $B_4$ 分割出来，那么剩下的 $C_1$ 和 $C_2$，以及 $B_2$ 和 $B_3$ 也能成功分割。因此我们应该贪心地选择长度最短的相同前后缀进行分割，这样剩余的字符串中，将可能分割出更多的段式回文串。

<p><img alt="" src="./images/demo.png" style="width: 300px;" /></p>

时间复杂度 $O(n^2)$，空间复杂度 $O(n)$ 或 $O(1)$。其中 $n$ 为字符串的长度。

## Solution Explanation (English)

### Solution 1: Greedy + Two Pointers

> **Thinking**
>
> A chunked palindrome needs equal left and right chunks. The maximum number of chunks comes from always cutting the shortest matching prefix/suffix; a longer pair can be split further. Two pointers grow $k$ until `text[i:i+k]` matches the right end, then advance by $k$ on both sides and add $2$, or add $1$ for a leftover middle.

We can start from both ends of the string, looking for the shortest, identical, and non-overlapping prefixes and suffixes:

- If such prefixes and suffixes cannot be found, then the entire string is treated as a segmented palindrome, and the answer is incremented by $1$;
- If such prefixes and suffixes are found, then this prefix and suffix are treated as a segmented palindrome, and the answer is incremented by $2$, then continue to find the prefixes and suffixes of the remaining string.

The proof of the above greedy strategy is as follows:

Suppose there is a prefix $A_1$ and a suffix $A_2$ that meet the conditions, and there is a prefix $B_1$ and a suffix $B_4$ that meet the conditions. Since $A_1 = A_2$ and $B_1=B_4$, then $B_3=B_1=B_4=B_2$, and $C_1 = C_2$. Therefore, if we greedily split $B_1$ and $B_4$, then the remaining $C_1$ and $C_2$, and $B_2$ and $B_3$ can also be successfully split. Therefore, we should greedily choose the shortest identical prefix and suffix to split, so that in the remaining string, more segmented palindromes may be split.

<p><img alt="" src="./images/demo.png" style="width: 300px;" /></p>

The time complexity is $O(n^2)$, and the space complexity is $O(n)$ or $O(1)$, where $n$ is the length of the string.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 text"]) --> A["双指针 i=0, j=n-1 从两端向中间匹配"]
    A --> B{"i ≤ j?"}
    B -->|"是"| C["从小到大枚举长度 k 检查左右子串相等"]
    C --> D{"找到最短相等前后缀?"}
    D -->|"是"| E["段数 ans + 2, 内缩指针 i+=k, j-=k"]
    D -->|"否"| F["剩余整段不可拆, ans + 1 并终止"]
    E --> B
    B -->|"否"| Z(["返回最大段数 ans"])
    F --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1147 Longest Chunked Palindrome Decomposition.js](./1147%20Longest%20Chunked%20Palindrome%20Decomposition.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/longest-chunked-palindrome-decomposition/description/
 */

/**
 * @param {string} text
 * @return {number}
 */
function longestDecomposition(text) {
    let ans = 0;
    for(let i = 0, j = text.length - 1; i <= j;){
        let ok = false;
        for(let k = 1; i + k - 1 < j - k + 1; ++k){
            if (text.slice(i, i + k) === text.slice(j - k + 1, j + 1)) {
                ans += 2;
                i += k;
                j -= k;
                ok = true;
                break;
            }
        }
        if (!ok) {
            ++ans;
            break;
        }
    }
    return ans;
}
```

### Go

> 源码：[1147 Longest Chunked Palindrome Decomposition.go](./1147%20Longest%20Chunked%20Palindrome%20Decomposition.go)

```go
// @desc see:https://leetcode.com/problems/longest-chunked-palindrome-decomposition/description/

func longestDecomposition(text string) (ans int) {
	for i, j := 0, len(text)-1; i <= j; {
		ok := false
		for k := 1; i+k-1 < j-k+1; k++ {
			if text[i:i+k] == text[j-k+1:j+1] {
				ans += 2
				i += k
				j -= k
				ok = true
				break
			}
		}
		if !ok {
			ans++
			break
		}
	}
	return
}
```

### Rust

> 源码：[1147 Longest Chunked Palindrome Decomposition.rs](./1147%20Longest%20Chunked%20Palindrome%20Decomposition.rs)

```rust
// @desc see:https://leetcode.com/problems/longest-chunked-palindrome-decomposition/description/

impl Solution {
    fn helper(text: &[u8]) -> i32 {
        const D: u64 = 26;
        const MODULUS: u64 = 0x_09D8_9D89_D89D_89AD;

        let n = text.len();
        let mut iter = text.iter().copied().map(|c| u64::from(c - b'a'));
        let mut start = 0;
        let mut length = 0;
        let mut base_hash = 1;
        let mut left_hash = 0;
        let mut right_hash = 0;
        let mut result = 0;

        loop {
            if let Some(left) = iter.next() {
                if let Some(right) = iter.next_back() {
                    length += 1;
                    left_hash = (left_hash * D + left) % MODULUS;
                    right_hash = (base_hash * right + right_hash) % MODULUS;
                    base_hash = (base_hash * D) % MODULUS;

                    if left_hash == right_hash && text[start..start + length] == text[n - start - length..n - start] {
                        result += 2;

                        start += length;
                        length = 0;
                        base_hash = 1;
                        left_hash = 0;
                        right_hash = 0;
                    }
                } else {
                    result += 1;

                    break;
                }
            } else {
                if length != 0 {
                    result += 1;
                }

                break;
            }
        }

        result
    }

    pub fn longest_decomposition(text: String) -> i32 {
        Self::helper(text.as_bytes())
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1147](https://leetcode.cn/problems/longest-chunked-palindrome-decomposition/description/) · [LeetCode #1147](https://leetcode.com/problems/longest-chunked-palindrome-decomposition/description/)。
