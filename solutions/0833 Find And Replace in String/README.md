# [833. 字符串中的查找与替换 (Find And Replace in String)](https://leetcode.cn/problems/find-and-replace-in-string/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`字符串`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/find-and-replace-in-string/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-and-replace-in-string/description/) | 源码：[JavaScript](./833%20Find%20And%20Replace%20in%20String.js) · [Go](./833%20Find%20And%20Replace%20in%20String.go) · [Rust](./833%20Find%20And%20Replace%20in%20String.rs)

## 题目描述

<p>你会得到一个字符串 <code>s</code>&nbsp;(索引从 0 开始)，你必须对它执行 <code>k</code> 个替换操作。替换操作以三个长度均为 <code>k</code> 的并行数组给出：<code>indices</code>,&nbsp;<code>sources</code>,&nbsp;&nbsp;<code>targets</code>。</p>

<p>要完成第 <code>i</code> 个替换操作:</p>

<ol>
	<li>检查 <strong>子字符串</strong> &nbsp;<code>sources[i]</code>&nbsp;是否出现在 <strong>原字符串</strong> <code>s</code> 的索引&nbsp;<code>indices[i]</code>&nbsp;处。</li>
	<li>如果没有出现，&nbsp;<strong>什么也不做</strong>&nbsp;。</li>
	<li>如果出现，则用&nbsp;<code>targets[i]</code>&nbsp;<strong>替换</strong>&nbsp;该子字符串。</li>
</ol>

<p>例如，如果 <code>s = "abcd"</code>&nbsp;，&nbsp;<code>indices[i] = 0</code> ,&nbsp;<code>sources[i] = "ab"</code>， <code>targets[i] = "eee"</code> ，那么替换的结果将是 <code>"<u>eee</u>cd"</code> 。</p>

<p>所有替换操作必须 <strong>同时</strong> 发生，这意味着替换操作不应该影响彼此的索引。测试用例保证元素间<strong>不会重叠 </strong>。</p>

<ul>
	<li>例如，一个 <code>s = "abc"</code> ，&nbsp; <code>indices = [0,1]</code> ， <code>sources = ["ab"，"bc"]</code>&nbsp;的测试用例将不会生成，因为 <code>"ab"</code> 和 <code>"bc"</code> 替换重叠。</li>
</ul>

<p><em>在对 <code>s</code>&nbsp;执行所有替换操作后返回 <strong>结果字符串</strong> 。</em></p>

<p><strong>子字符串</strong> 是字符串中连续的字符序列。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img src="./images/833-ex1.png" /></p>

<pre>
<strong>输入：</strong>s = "abcd", indices = [0,2], sources = ["a","cd"], targets = ["eee","ffff"]
<strong>输出：</strong>"eeebffff"
<strong>解释：
</strong>"a" 从 s 中的索引 0 开始，所以它被替换为 "eee"。
"cd" 从 s 中的索引 2 开始，所以它被替换为 "ffff"。
</pre>

<p><strong>示例 2：</strong><img src="./images/833-ex2-1.png" /></p>

<pre>
<strong>输入：</strong>s = "abcd", indices = [0,2], sources = ["ab","ec"], targets = ["eee","ffff"]
<strong>输出：</strong>"eeecd"
<strong>解释：
</strong>"ab" 从 s 中的索引 0 开始，所以它被替换为 "eee"。
"ec" 没有从<strong>原始的</strong> S 中的索引 2 开始，所以它没有被替换。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 1000</code></li>
	<li><code>k == indices.length == sources.length == targets.length</code></li>
	<li><code>1 &lt;= k &lt;= 100</code></li>
	<li><code>0 &lt;= indices[i] &lt; s.length</code></li>
	<li><code>1 &lt;= sources[i].length, targets[i].length &lt;= 50</code></li>
	<li><code>s</code> 仅由小写英文字母组成</li>
	<li><code>sources[i]</code> 和 <code>targets[i]</code> 仅由小写英文字母组成</li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 多组替换同时生效，且只有 $\textit{source}$ 与 $s$ 在给定下标精确匹配才替换。从左扫描时若立即改写，后续下标会错位。
>
> 先在原串下标上标记哪些位置匹配成功，再从左到右拼接：命中则写入 $\textit{target}$ 并跳过 $\textit{source}$ 长度，否则抄原字符。

我们遍历每个替换操作，对于当前第 $k$ 个替换操作 $(i, \textit{src})$，如果 $s[i..i+|\textit{src}|-1]$ 与 $\textit{src}$ 相等，此时我们记录下标 $i$ 处需要替换的是 $\textit{targets}$ 的第 $k$ 个字符串，否则不需要替换。

接下来，我们只需要遍历原字符串 $s$，根据记录的信息进行替换即可。

时间复杂度 $O(L)$，空间复杂度 $O(n)$。其中 $L$ 是所有字符串的长度之和，而 $n$ 是字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> Replacements apply simultaneously, and only when $\textit{source}$ matches $s$ at the given index. Editing while scanning would shift later indices.
>
> Mark successful matches on the original indices, then build the result left to right: a hit writes $\textit{target}$ and skips $\textit{source}$; otherwise copy the character.

We iterate through each replacement operation. For the current $k$-th replacement operation $(i, \textit{src})$, if $s[i..i+|\textit{src}|-1]$ is equal to $\textit{src}$, we record that the string at index $i$ needs to be replaced with the $k$-th string in $\textit{targets}$; otherwise, no replacement is needed.

Next, we only need to iterate through the original string $s$ and perform the replacements based on the recorded information.

The time complexity is $O(L)$, and the space complexity is $O(n)$, where $L$ is the sum of the lengths of all strings, and $n$ is the length of the string $s$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 s, indices, sources, targets"]) --> A["初始化位置映射数组 d[0..n-1] = -1"]
    A --> B["逐个校验替换项 k，若 s 在 i 处匹配 sources[k] 则 d[i] = k"]
    B --> C["用指针 i 从 0 向右扫描原串 s"]
    C --> D{"d[i] ≥ 0?"}
    D -->|"是"| E["输出 targets[d[i]]，i 跳过 source 长度"]
    D -->|"否"| F["输出原字符 s[i]，i 前进 1"]
    E --> G{"i 小于 n?"}
    F --> G
    G -->|"是"| C
    G -->|"否"| Z(["拼接全部输出片段并返回"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[833 Find And Replace in String.js](./833%20Find%20And%20Replace%20in%20String.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-and-replace-in-string/description/
 */

/**
 * @param {string} s
 * @param {number[]} indices
 * @param {string[]} sources
 * @param {string[]} targets
 * @return {string}
 */
function findReplaceString(s, indices, sources, targets) {
    const n = s.length;
    const d = Array(n).fill(-1);
    for(let k = 0; k < indices.length; ++k){
        const [i, src] = [
            indices[k],
            sources[k]
        ];
        if (s.startsWith(src, i)) {
            d[i] = k;
        }
    }
    const ans = [];
    for(let i = 0; i < n;){
        if (d[i] >= 0) {
            ans.push(targets[d[i]]);
            i += sources[d[i]].length;
        } else {
            ans.push(s[i++]);
        }
    }
    return ans.join('');
}
```

### Go

> 源码：[833 Find And Replace in String.go](./833%20Find%20And%20Replace%20in%20String.go)

```go
// @desc see:https://leetcode.com/problems/find-and-replace-in-string/description/

func findReplaceString(s string, indices []int, sources []string, targets []string) string {
	n := len(s)
	d := make([]int, n)
	for k, i := range indices {
		if strings.HasPrefix(s[i:], sources[k]) {
			d[i] = k + 1
		}
	}
	ans := &strings.Builder{}
	for i := 0; i < n; {
		if d[i] > 0 {
			ans.WriteString(targets[d[i]-1])
			i += len(sources[d[i]-1])
		} else {
			ans.WriteByte(s[i])
			i++
		}
	}
	return ans.String()
}
```

### Rust

> 源码：[833 Find And Replace in String.rs](./833%20Find%20And%20Replace%20in%20String.rs)

```rust
// @desc see:https://leetcode.com/problems/find-and-replace-in-string/description/

impl Solution {
    pub fn find_replace_string(s: String, indices: Vec<i32>, sources: Vec<String>, targets: Vec<String>) -> String {
        let mut instructions = indices
            .iter()
            .zip(&sources)
            .zip(&targets)
            .map(|((&index, source), target)| (index as usize, source.as_str(), target.as_str()))
            .collect::<Vec<_>>();

        instructions.sort_unstable_by_key(|&(i, _, _)| i);

        let mut result = String::with_capacity(s.len());
        let mut i = 0;

        for &(index, source, target) in &instructions {
            if s[index..].starts_with(source) {
                result.push_str(&s[i..index]);
                result.push_str(target);
                i = index + source.len();
            }
        }

        result.push_str(&s[i..]);

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #833](https://leetcode.cn/problems/find-and-replace-in-string/description/) · [LeetCode #833](https://leetcode.com/problems/find-and-replace-in-string/description/)。
