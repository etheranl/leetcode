# [1616. 分割两个字符串得到回文串 (Split Two Strings to Make Palindrome)](https://leetcode.cn/problems/split-two-strings-to-make-palindrome/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`双指针`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/split-two-strings-to-make-palindrome/description/) · [LeetCode 英文题面](https://leetcode.com/problems/split-two-strings-to-make-palindrome/description/) | 源码：[JavaScript](./1616%20Split%20Two%20Strings%20to%20Make%20Palindrome.js) · [Go](./1616%20Split%20Two%20Strings%20to%20Make%20Palindrome.go) · [Rust](./1616%20Split%20Two%20Strings%20to%20Make%20Palindrome.rs)

## 题目描述

<p>给你两个字符串&nbsp;<code>a</code> 和&nbsp;<code>b</code>&nbsp;，它们长度相同。请你选择一个下标，将两个字符串都在&nbsp;<strong>相同的下标 </strong>分割开。由&nbsp;<code>a</code>&nbsp;可以得到两个字符串：&nbsp;<code>a<sub>prefix</sub></code>&nbsp;和&nbsp;<code>a<sub>suffix</sub></code>&nbsp;，满足&nbsp;<code>a = a<sub>prefix</sub> + a<sub>suffix</sub></code><sub>&nbsp;</sub>，同理，由&nbsp;<code>b</code> 可以得到两个字符串&nbsp;<code>b<sub>prefix</sub></code> 和&nbsp;<code>b<sub>suffix</sub></code>&nbsp;，满足&nbsp;<code>b = b<sub>prefix</sub> + b<sub>suffix</sub></code>&nbsp;。请你判断&nbsp;<code>a<sub>prefix</sub> + b<sub>suffix</sub></code> 或者&nbsp;<code>b<sub>prefix</sub> + a<sub>suffix</sub></code>&nbsp;能否构成回文串。</p>

<p>当你将一个字符串&nbsp;<code>s</code>&nbsp;分割成&nbsp;<code>s<sub>prefix</sub></code> 和&nbsp;<code>s<sub>suffix</sub></code>&nbsp;时，&nbsp;<code>s<sub>suffix</sub></code> 或者&nbsp;<code>s<sub>prefix</sub></code> 可以为空。比方说，&nbsp;<code>s = "abc"</code>&nbsp;那么&nbsp;<code>"" + "abc"</code>&nbsp;，&nbsp;<code>"a" + "bc"&nbsp;</code>，&nbsp;<code>"ab" + "c"</code>&nbsp;和&nbsp;<code>"abc" + ""</code>&nbsp;都是合法分割。</p>

<p>如果 <strong>能构成回文字符串</strong> ，那么请返回&nbsp;<code>true</code>，否则返回<em>&nbsp;</em><code>false</code>&nbsp;。</p>

<p><strong>注意</strong>，&nbsp;<code>x + y</code>&nbsp;表示连接字符串&nbsp;<code>x</code> 和&nbsp;<code>y</code>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>a = "x", b = "y"
<b>输出：</b>true
<b>解释：</b>如果 a 或者 b 是回文串，那么答案一定为 true ，因为你可以如下分割：
a<sub>prefix</sub> = "", a<sub>suffix</sub> = "x"
b<sub>prefix</sub> = "", b<sub>suffix</sub> = "y"
那么 a<sub>prefix</sub> + b<sub>suffix</sub> = "" + "y" = "y" 是回文串。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>a = "xbdef", b = "xecab"
<strong>输出：</strong>false
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<b>输入：</b>a = "ulacfd", b = "jizalu"
<b>输出：</b>true
<b>解释：</b>在下标为 3 处分割：
a<sub>prefix</sub> = "ula", a<sub>suffix</sub> = "cfd"
b<sub>prefix</sub> = "jiz", b<sub>suffix</sub> = "alu"
那么 a<sub>prefix</sub> + b<sub>suffix</sub> = "ula" + "alu" = "ulaalu" 是回文串。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= a.length, b.length &lt;= 10<sup>5</sup></code></li>
	<li><code>a.length == b.length</code></li>
	<li><code>a</code> 和&nbsp;<code>b</code>&nbsp;都只包含小写英文字母</li>
</ul>

## 解题思路（中文）

### 方法一：双指针

> **思考**
>
> 分割点可以有 $n$ 种， $n$ 达 $10^5$，不能对每个分割点再花线性时间验回文。
>
> 若 $a$ 的前缀与 $b$ 的后缀尽量配对，剩余中间段必须本身是回文，且该中间段只能完全来自 $a$ 或完全来自 $b$。对称地交换 $a,b$ 再做一次。
>
> 双指针从两端向内，相等则收缩；停下后检查 $a[i..j]$ 或 $b[i..j]$ 是否回文，两方向任一成功即可。

我们可以使用双指针，其中一个指针 $i$ 从字符串 $a$ 的头部开始，另一个指针 $j$ 从字符串 $b$ 的尾部开始，如果两个指针指向的字符相等，那么两个指针同时往中间移动，直到遇到不同的字符或两指针交叉。

如果两指针交叉，即 $i \geq j$，说明 $\textit{prefix}$ 和 $\textit{suffix}$ 已经可以得到回文串，返回 `true`；否则，我们还需要判断 $a[i,...j]$ 或者 $b[i,...j]$ 是否是回文串，若是，返回 `true`。

否则，我们尝试交换两个字符串 $a$ 和 $b$，重复上述同样的过程。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是字符串 $a$ 或 $b$ 的长度。

## Solution Explanation (English)

### Solution 1: Two Pointers

> **Thinking**
>
> There are $n$ split positions and $n$ can be $10^5$, so we cannot re-check a palindrome from scratch at every split.
>
> Match a prefix of $a$ with a suffix of $b$ as far as possible; the leftover middle must itself be a palindrome and must come entirely from $a$ or entirely from $b$. Then swap the two strings and repeat.
>
> Two pointers shrink while the ends match; afterwards test whether $a[i..j]$ or $b[i..j]$ is a palindrome. Either pairing direction may succeed.

We can use two pointers, where one pointer $i$ starts from the beginning of string $a$, and the other pointer $j$ starts from the end of string $b$. If the characters pointed to by the two pointers are equal, then both pointers move towards the center until they encounter different characters or the two pointers cross.

If the two pointers cross, i.e., $i \geq j$, it means that $\textit{prefix}$ and $\textit{suffix}$ can already form a palindrome, and we return `true`. Otherwise, we need to check if $a[i,...j]$ or $b[i,...j]$ is a palindrome. If so, return `true`.

Otherwise, we try swapping the two strings $a$ and $b$ and repeat the same process.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of string $a$ or $b$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入等长字符串 a 与 b"]) --> A["定义 check1(x, y): 头尾双指针向内匹配"]
    A --> B{"x[i] 等于 y[j]?"}
    B -->|"是"| C["i 加 1, j 减 1 继续收缩"]
    C --> B
    B -->|"否或 i ≥ j"| D{"x[i..j] 或 y[i..j] 是回文?"}
    D -->|"是"| E(["返回 true"])
    D -->|"否"| F["交换位置调用 check1(b, a) 仍不成立则返回 false"]
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1616 Split Two Strings to Make Palindrome.js](./1616%20Split%20Two%20Strings%20to%20Make%20Palindrome.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/split-two-strings-to-make-palindrome/description/
 */

/**
 * @param {string} a
 * @param {string} b
 * @return {boolean}
 */
function checkPalindromeFormation(a, b) {
    const check1 = (a, b)=>{
        let i = 0;
        let j = b.length - 1;
        while(i < j && a.charAt(i) === b.charAt(j)){
            i++;
            j--;
        }
        return i >= j || check2(a, i, j) || check2(b, i, j);
    };
    const check2 = (a, i, j)=>{
        while(i < j && a.charAt(i) === a.charAt(j)){
            i++;
            j--;
        }
        return i >= j;
    };
    return check1(a, b) || check1(b, a);
}
```

### Go

> 源码：[1616 Split Two Strings to Make Palindrome.go](./1616%20Split%20Two%20Strings%20to%20Make%20Palindrome.go)

```go
// @desc see:https://leetcode.com/problems/split-two-strings-to-make-palindrome/description/

func checkPalindromeFormation(a string, b string) bool {
	return check1(a, b) || check1(b, a)
}

func check1(a, b string) bool {
	i, j := 0, len(b)-1
	for i < j && a[i] == b[j] {
		i++
		j--
	}
	return i >= j || check2(a, i, j) || check2(b, i, j)
}

func check2(a string, i, j int) bool {
	for i < j && a[i] == a[j] {
		i++
		j--
	}
	return i >= j
}
```

### Rust

> 源码：[1616 Split Two Strings to Make Palindrome.rs](./1616%20Split%20Two%20Strings%20to%20Make%20Palindrome.rs)

```rust
// @desc see:https://leetcode.com/problems/split-two-strings-to-make-palindrome/description/

impl Solution {
    pub fn check_palindrome_formation(a: String, b: String) -> bool {
        fn check1(a: &[u8], b: &[u8]) -> bool {
            let (mut i, mut j) = (0, b.len() - 1);
            while i < j && a[i] == b[j] {
                i += 1;
                j -= 1;
            }
            if i >= j {
                return true;
            }
            check2(a, i, j) || check2(b, i, j)
        }

        fn check2(a: &[u8], mut i: usize, mut j: usize) -> bool {
            while i < j && a[i] == a[j] {
                i += 1;
                j -= 1;
            }
            i >= j
        }

        let a = a.as_bytes();
        let b = b.as_bytes();
        check1(a, b) || check1(b, a)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1616](https://leetcode.cn/problems/split-two-strings-to-make-palindrome/description/) · [LeetCode #1616](https://leetcode.com/problems/split-two-strings-to-make-palindrome/description/)。
