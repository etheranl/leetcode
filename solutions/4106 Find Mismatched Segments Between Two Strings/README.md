# [4106. 找出两个字符串的不匹配片段 (Find Mismatched Segments Between Two Strings)](https://leetcode.cn/problems/find-mismatched-segments-between-two-strings/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/find-mismatched-segments-between-two-strings/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-mismatched-segments-between-two-strings/description/) | 源码：[JavaScript](./4106%20Find%20Mismatched%20Segments%20Between%20Two%20Strings.js) · [Go](./4106%20Find%20Mismatched%20Segments%20Between%20Two%20Strings.go) · [Rust](./4106%20Find%20Mismatched%20Segments%20Between%20Two%20Strings.rs)

## 题目描述

<p>给你两个长度相同的字符串 <code>s1</code> 和 <code>s2</code>。</p>

<p><strong>不匹配片段</strong>&nbsp;是一个&nbsp;<strong>极大连续</strong>&nbsp;下标区间，其中每个下标处 <code>s1</code> 和 <code>s2</code> 的字符都不相同。</p>

<p>返回一个二维数组，其中包含每个不匹配片段对应的 <code>[sub1, sub2]</code>，<code>sub1</code> 和 <code>sub2</code> 分别是 <code>s1</code> 和 <code>s2</code> 中对应的&nbsp;<strong><span data-keyword="substring-nonempty">子字符串</span></strong>。请按片段起始下标的&nbsp;<strong>递增</strong>&nbsp;顺序返回。如果没有不匹配片段，则返回一个空数组。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s1 = "earth", s2 = "empty"</span></p>

<p><strong>输出：</strong> <span class="example-io">[["ar","mp"],["h","y"]]</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>下标 1 和 2 处的字符不同，形成不匹配片段 <code>["ar","mp"]</code>。</li>
	<li>下标 4 处的字符不同，形成不匹配片段 <code>["h","y"]</code>。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s1 = "action", s2 = "nation"</span></p>

<p><strong>输出：</strong> <span class="example-io">[["ac","na"]]</span></p>

<p><strong>解释：</strong></p>

<p>下标 0 和 1 处的字符不同，形成不匹配片段 <code>["ac","na"]</code>。两个字符串中其余位置的字符均相同。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s1 = "hot", s2 = "hot"</span></p>

<p><strong>输出：</strong> <span class="example-io">[]</span></p>

<p><strong>解释：</strong></p>

<p>两个字符串完全相同，因此没有不匹配片段。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s1.length == s2.length &lt;= 100</code></li>
	<li><code>s1</code> 和 <code>s2</code> 仅由小写英文字母组成。</li>
</ul>

## 解题思路（中文）

### 方法一：双指针

> **思考**
>
> $n$ 不超过 $100$，从每个起点向右找出连续不同的一段也能得到全部片段。这些片段互不重叠，相邻起点会重复扫到同一段。
>
> 片段必须是极大区间。某个位置一旦相同，当前片段就在这里结束，下一段只能从它的右侧开始。
>
> 相同字符把两个字符串切成互不交叉的若干段。从左到右用两个指针一起走一遍即可：先跳过相同字符，再把随后整段不同字符一次性取出。

我们从左到右同时扫描 $\textit{s1}$ 与 $\textit{s2}$，用指针 $i$ 表示当前下标。若 $\textit{s1}[i]=\textit{s2}[i]$，则把 $i$ 右移一位。否则令 $j=i+1$，并在 $j<n$ 且 $\textit{s1}[j]\neq\textit{s2}[j]$ 时持续右移 $j$。区间 $[i,j)$ 上每个位置的字符都不同，且 $i=0$ 或 $\textit{s1}[i-1]=\textit{s2}[i-1]$，同时 $j=n$ 或 $\textit{s1}[j]=\textit{s2}[j]$，因此这是一个极大不匹配片段。把 $\textit{s1}[i..j)$ 和 $\textit{s2}[i..j)$ 加入答案，再令 $i=j$。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是字符串的长度。

## Solution Explanation (English)

### Solution 1: Two Pointers

> **Thinking**
>
> $n$ is at most $100$, so extending a run of mismatches from every start also finds every segment. The segments do not overlap, and adjacent starts rescan the same run.
>
> A segment has to be maximal. As soon as one index matches, the current segment ends, and the next segment can begin only to its right.
>
> Matching characters split the two strings into disjoint pieces. One left-to-right pass with two pointers is enough: skip equal characters, then take the whole following run of unequal characters at once.

We scan $\textit{s1}$ and $\textit{s2}$ from left to right, and let $i$ be the current index. If $\textit{s1}[i]=\textit{s2}[i]$, move $i$ one step to the right. Otherwise set $j=i+1$ and keep moving $j$ while $j<n$ and $\textit{s1}[j]\neq\textit{s2}[j]$. Every index in $[i,j)$ differs, and the range is maximal: either $i=0$ or $\textit{s1}[i-1]=\textit{s2}[i-1]$, and either $j=n$ or $\textit{s1}[j]=\textit{s2}[j]$. Append $\textit{s1}[i..j)$ and $\textit{s2}[i..j)$ to the answer, then set $i=j$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the strings.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入等长字符串 s1 与 s2"]) --> A["初始化指针 i = 0 与结果数组 ans"]
    A --> B{"i 小于 n?"}
    B -->|"是"| C{"s1[i] == s2[i]?"}
    C -->|"是"| D["i 自增 1 跳过相同字符"]
    D --> B
    C -->|"否"| E["令 j = i+1 向右扩展至 s1[j] == s2[j] 或结尾"]
    E --> F["截取 [s1[i..j), s2[i..j)] 存入 ans 并置 i = j"]
    F --> B
    B -->|"否"| Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[4106 Find Mismatched Segments Between Two Strings.js](./4106%20Find%20Mismatched%20Segments%20Between%20Two%20Strings.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-mismatched-segments-between-two-strings/description/
 */

/**
 * @param {string} s1
 * @param {string} s2
 * @return {string[][]}
 */
function findMismatchedSegments(s1, s2) {
    const ans = [];
    const n = s1.length;
    let i = 0;
    while(i < n){
        if (s1[i] === s2[i]) {
            i++;
            continue;
        }
        let j = i + 1;
        while(j < n && s1[j] !== s2[j]){
            j++;
        }
        ans.push([
            s1.slice(i, j),
            s2.slice(i, j)
        ]);
        i = j;
    }
    return ans;
}
```

### Go

> 源码：[4106 Find Mismatched Segments Between Two Strings.go](./4106%20Find%20Mismatched%20Segments%20Between%20Two%20Strings.go)

```go
// @desc see:https://leetcode.com/problems/find-mismatched-segments-between-two-strings/description/

func findMismatchedSegments(s1 string, s2 string) [][]string {
	ans := [][]string{}
	n := len(s1)
	i := 0
	for i < n {
		if s1[i] == s2[i] {
			i++
			continue
		}
		j := i + 1
		for j < n && s1[j] != s2[j] {
			j++
		}
		ans = append(ans, []string{s1[i:j], s2[i:j]})
		i = j
	}
	return ans
}
```

### Rust

> 源码：[4106 Find Mismatched Segments Between Two Strings.rs](./4106%20Find%20Mismatched%20Segments%20Between%20Two%20Strings.rs)

```rust
// @desc see:https://leetcode.com/problems/find-mismatched-segments-between-two-strings/description/

impl Solution {
    pub fn find_mismatched_segments(s1: String, s2: String) -> Vec<Vec<String>> {
        let mut result = Vec::new();
        let mut start = 0;
        let mut i = 0;

        s1.bytes().zip(s2.bytes()).for_each(|(x, y)| {
            if x == y {
                if start < i {
                    result.push(vec![s1[start..i].to_string(), s2[start..i].to_string()]);
                }

                i += 1;
                start = i;
            } else {
                i += 1;
            }
        });

        if start < i {
            result.push(vec![s1[start..i].to_string(), s2[start..i].to_string()]);
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #4106](https://leetcode.cn/problems/find-mismatched-segments-between-two-strings/description/) · [LeetCode #4106](https://leetcode.com/problems/find-mismatched-segments-between-two-strings/description/)。
