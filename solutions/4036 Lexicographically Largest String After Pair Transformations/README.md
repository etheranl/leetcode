# [4036. 字符对转换后字典序最大的字符串 (Lexicographically Largest String After Pair Transformations)](https://leetcode.cn/problems/lexicographically-largest-string-after-pair-transformations/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`位运算`、`数组`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/lexicographically-largest-string-after-pair-transformations/description/) · [LeetCode 英文题面](https://leetcode.com/problems/lexicographically-largest-string-after-pair-transformations/description/) | 源码：[JavaScript](./4036%20Lexicographically%20Largest%20String%20After%20Pair%20Transformations.js) · [Go](./4036%20Lexicographically%20Largest%20String%20After%20Pair%20Transformations.go) · [Rust](./4036%20Lexicographically%20Largest%20String%20After%20Pair%20Transformations.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code>。</p>

<p>对于 <code>nums</code> 中的每个整数 <code>x</code>，首先生成一个由&nbsp;<code>x</code> 个小写字母 <code>'a'</code> 组成的字符串。</p>

<p>你可以执行以下操作任意次（包括零次）：</p>

<ul>
	<li>选择两个&nbsp;<strong>相邻且相同&nbsp;</strong>的字母，并将它们替换为字母表中的下一个字母。</li>
</ul>

<p>例如，<code>"aa"</code> 可以替换为 <code>"b"</code>，<code>"bb"</code> 可以替换为 <code>"c"</code>。对 <code>"zz"</code> 则无法进行替换。</p>

<p>对于每个 <code>x</code>，请你确定可以获得的&nbsp;<strong>字典序最大&nbsp;</strong>的字符串。</p>

<p>返回一个字符串数组，其中第 <code>i</code> 个字符串是 <code>nums[i]</code> 的答案。</p>

<p>在两个字符串不同处的第一个位置，如果字符串 <code>a</code> 包含的字母在字母表中的顺序晚于 <code>b</code> 中的相应字母，则字符串 <code>a</code> <strong>字典序大于&nbsp;</strong>字符串 <code>b</code>。如果前 <code>min(a.length, b.length)</code> 个字符相同，则较长的字符串字典序更大。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [2,5,7]</span></p>

<p><strong>输出：</strong> <span class="example-io">["b","ca","cba"]</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li><code>nums[0] = 2</code>：<code>"aa"</code> → <code>"b"</code>。</li>
	<li><code>nums[1] = 5</code>：<code>"aaaaa"</code> → <code>"baaa"</code> → <code>"bba"</code> → <code>"ca"</code>。</li>
	<li><code>nums[2] = 7</code>：<code>"aaaaaaa"</code> → <code>"baaaaa"</code> → <code>"bbaaa"</code> → <code>"bbba"</code> → <code>"cba"</code>。</li>
	<li>因此，<code>ans = ["b", "ca", "cba"]</code>。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [3,9,1]</span></p>

<p><strong>输出：</strong> <span class="example-io">["ba","da","a"]</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li><code>nums[0] = 3</code>：<code>"aaa"</code> → <code>"ba"</code>。</li>
	<li><code>nums[1] = 9</code>：<code>"aaaaaaaaa"</code> → <code>"baaaaaaa"</code> → <code>"bbaaaaa"</code> → <code>"bbbaaa"</code> → <code>"bbbba"</code> → <code>"cbba"</code> → <code>"cca"</code> → <code>"da"</code>。</li>
	<li><code>nums[2] = 1</code>：无法进行任何转换，因此结果为 <code>"a"</code>。</li>
	<li>因此，<code>ans = ["ba", "da", "a"]</code>。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>8</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：贪心 + 二进制拆分

> **思考**
>
> 两个相邻且相同的字母可以合成字母表中的下一个，故 $\texttt{'a'}+j$ 等价于 $2^j$ 个 $\texttt{'a'}$。由 $x$ 个 $\texttt{'a'}$ 能得到的串，恰为权值和等于 $x$ 的串。
>
> 字典序最大应优先使用权值大的字母。从 $j=25$ 倒序取出 $t=\lfloor x/2^j\rfloor$ 个对应字母，并令 $x\leftarrow x\bmod 2^j$。
>
> 当 $j<25$ 时必有 $t\in\{0,1\}$，答案里只有 $\texttt{'z'}$ 可能相邻，而 $\texttt{"zz"}$ 无法再合并，因此得到的串合法且字典序最大。

由于两个相邻且相同的字母可以合并成字母表中的下一个字母，因此字母 $\texttt{'a'} + j$ 等价于 $2^j$ 个 $\texttt{'a'}$。也就是说，由 $x$ 个 $\texttt{'a'}$ 出发能够得到的字符串，恰好是那些字母权值之和等于 $x$ 的字符串。

要使字典序最大，我们贪心地优先使用权值大的字母。字母表中最大的字母是 $\texttt{'z'}$，权值为 $2^{25}$，因此从 $j = 25$ 开始倒序枚举，每次取出 $t = \left\lfloor x / 2^j \right\rfloor$ 个字母 $\texttt{'a'} + j$ 追加到答案末尾，并令 $x \leftarrow x \bmod 2^j$。

注意到当 $j \lt 25$ 时必有 $t \in \{0, 1\}$，所以答案中只有 $\texttt{'z'}$ 可能连续出现，而 $\texttt{"zz"}$ 无法继续合并，因此得到的字符串是合法且字典序最大的。

时间复杂度 $O(n \log M)$，空间复杂度 $O(\log M)$。其中 $n$ 是数组 $\textit{nums}$ 的长度，而 $M$ 是数组 $\textit{nums}$ 中的最大值。这里不计入答案数组的空间消耗。

## Solution Explanation (English)

### Solution 1: Greedy + Binary Decomposition

> **Thinking**
>
> Two adjacent equal letters merge into the next letter, so $\texttt{'a'}+j$ is worth $2^j$ letters $\texttt{'a'}$. Strings reachable from $x$ copies of $\texttt{'a'}$ are exactly those whose letter weights sum to $x$.
>
> The lexicographically largest string uses heavier letters first. From $j=25$ downward we take $t=\lfloor x/2^j\rfloor$ copies of that letter and set $x\leftarrow x\bmod 2^j$.
>
> For $j<25$ we have $t\in\{0,1\}$, so only $\texttt{'z'}$ can repeat, and $\texttt{"zz"}$ cannot merge further. The string is therefore legal and maximal.

Since two adjacent identical letters merge into the next letter of the alphabet, the letter $\texttt{'a'} + j$ is equivalent to $2^j$ copies of $\texttt{'a'}$. In other words, the strings reachable from $x$ copies of $\texttt{'a'}$ are exactly those whose letter weights sum to $x$.

To maximize the lexicographical order, we greedily use the heaviest letters first. The largest letter is $\texttt{'z'}$ with weight $2^{25}$, so we iterate $j$ from $25$ down to $0$, append $t = \left\lfloor x / 2^j \right\rfloor$ copies of the letter $\texttt{'a'} + j$ to the answer, and set $x \leftarrow x \bmod 2^j$.

Note that $t \in \{0, 1\}$ whenever $j \lt 25$, so only $\texttt{'z'}$ can appear consecutively in the answer, and $\texttt{"zz"}$ cannot be merged any further. Therefore the resulting string is valid and lexicographically largest.

The time complexity is $O(n \log M)$, and the space complexity is $O(\log M)$, where $n$ is the length of the array $\textit{nums}$, and $M$ is the maximum value in the array $\textit{nums}$. The space for the answer is not counted.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入非负整数数组 nums"]) --> A["遍历数组元素 x, 准备构造对应字符串"]
    A --> B["从高位 j = 25 倒序遍历至 0"]
    B --> C["计算该位对应字母数 t = x 右移 j 位"]
    C --> D["向当前串追加 t 个 'a'+j, 并令 x 取模 2^j"]
    D --> E{"位 j 是否降至 0?"}
    E -->|"否"| B
    E -->|"是"| Z(["收集全部字典序最大字符串返回"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[4036 Lexicographically Largest String After Pair Transformations.js](./4036%20Lexicographically%20Largest%20String%20After%20Pair%20Transformations.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/lexicographically-largest-string-after-pair-transformations/description/
 */

/**
 * @param {number[]} nums
 * @return {string[]}
 */
function largestString(nums) {
    const ans = [];
    for (let x of nums){
        const s = [];
        for(let j = 25; j >= 0; --j){
            const t = x >> j;
            s.push(String.fromCharCode(97 + j).repeat(t));
            x &= (1 << j) - 1;
        }
        ans.push(s.join(''));
    }
    return ans;
}
```

### Go

> 源码：[4036 Lexicographically Largest String After Pair Transformations.go](./4036%20Lexicographically%20Largest%20String%20After%20Pair%20Transformations.go)

```go
// @desc see:https://leetcode.com/problems/lexicographically-largest-string-after-pair-transformations/description/

func largestString(nums []int) []string {
	ans := make([]string, 0, len(nums))
	for _, x := range nums {
		s := []byte{}
		for j := 25; j >= 0; j-- {
			for t := x >> j; t > 0; t-- {
				s = append(s, byte('a'+j))
			}
			x &= (1 << j) - 1
		}
		ans = append(ans, string(s))
	}
	return ans
}
```

### Rust

> 源码：[4036 Lexicographically Largest String After Pair Transformations.rs](./4036%20Lexicographically%20Largest%20String%20After%20Pair%20Transformations.rs)

```rust
// @desc see:https://leetcode.com/problems/lexicographically-largest-string-after-pair-transformations/description/

impl Solution {
    pub fn largest_string(nums: Vec<i32>) -> Vec<String> {
        let mut ans = Vec::with_capacity(nums.len());
        for mut x in nums {
            let mut s = Vec::new();
            for j in (0..26).rev() {
                let t = x >> j;
                for _ in 0..t {
                    s.push(b'a' + j as u8);
                }
                x &= (1 << j) - 1;
            }
            ans.push(String::from_utf8(s).unwrap());
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #4036](https://leetcode.cn/problems/lexicographically-largest-string-after-pair-transformations/description/) · [LeetCode #4036](https://leetcode.com/problems/lexicographically-largest-string-after-pair-transformations/description/)。
