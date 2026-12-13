# [1165. 单行键盘 (Single-Row Keyboard) 🔒](https://leetcode.cn/problems/single-row-keyboard/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`哈希表`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/single-row-keyboard/description/) · [LeetCode 英文题面](https://leetcode.com/problems/single-row-keyboard/description/) | 源码：[JavaScript](./1165%20Single-Row%20Keyboard.js) · [Go](./1165%20Single-Row%20Keyboard.go) · [Rust](./1165%20Single-Row%20Keyboard.rs)

## 题目描述

<p>我们定制了一款特殊的键盘，所有的键都 <strong>排列在一行上</strong>&nbsp;。</p>

<p>给定一个长度为 <code>26</code> 的字符串&nbsp;<code>keyboard</code>&nbsp;，来表示键盘的布局(索引从 <code>0</code> 到 <code>25</code> )。一开始，你的手指在索引 <code>0</code> 处。要输入一个字符，你必须把你的手指移动到所需字符的索引处。手指从索引&nbsp;<code>i</code>&nbsp;移动到索引&nbsp;<code>j</code>&nbsp;所需要的时间是&nbsp;<code>|i - j|</code>。</p>

<p>您需要输入一个字符串&nbsp;<code>word</code>&nbsp;。写一个函数来计算用一个手指输入需要多少时间。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>keyboard = "abcdefghijklmnopqrstuvwxyz", word = "cba"
<strong>输出：</strong>4
<strong>解释：</strong>从 0 号键移动到 2 号键来输出 'c'，又移动到 1 号键来输出 'b'，接着移动到 0 号键来输出 'a'。
总用时 = 2 + 1 + 1 = 4. 
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>keyboard = "pqrstuvwxyzabcdefghijklmno", word = "leetcode"
<strong>输出：</strong>73
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>keyboard.length == 26</code></li>
	<li><code>keyboard</code>&nbsp;按某种特定顺序排列，并包含每个小写英文字母一次。</li>
	<li><code>1 &lt;= word.length &lt;= 10<sup>4</sup></code></li>
	<li><code>word[i]</code>&nbsp;为小写英文字母</li>
</ul>

## 解题思路（中文）

### 方法一：哈希表或数组

> **思考**
>
> 每次移动代价是键盘上两字符下标之差的绝对值。先把键盘字符映射到位置，再从下标 $0$ 起依次累加 $|\textit{pos}[c]-i|$ 并更新手指位置。不必每次在键盘串里线性查找。

我们可以用哈希表或者一个长度为 $26$ 的数组 $\textit{pos}$ 来存储每个字符在键盘上的位置，其中 $\textit{pos}[c]$ 表示字符 $c$ 在键盘上的位置。

然后我们遍历字符串 $\textit{word}$，用一个变量 $i$ 记录当前手指所在的位置，初始时 $i = 0$。每次计算当前字符 $c$ 在键盘上的位置 $j$，并将答案增加 $|i - j|$，然后将 $i$ 更新为 $j$。继续遍历下一个字符，直到遍历完整个字符串 $\textit{word}$。

遍历完字符串 $\textit{word}$ 之后，即可得到答案。

时间复杂度 $O(n)$，空间复杂度 $O(C)$。其中 $n$ 为字符串 $\textit{word}$ 的长度；而 $C$ 为字符集大小，本题中 $C = 26$。

## Solution Explanation (English)

### Solution 1: Hash Table or Array

> **Thinking**
>
> Each move costs the absolute index difference on the keyboard. Map characters to positions, start at index $0$, add $|\textit{pos}[c]-i|$ and move the finger. There is no need to scan the keyboard string on every letter.

We can use a hash table or an array $\textit{pos}$ of length $26$ to store the position of each character on the keyboard, where $\textit{pos}[c]$ represents the position of character $c$ on the keyboard.

Then we traverse the string $\textit{word}$, using a variable $i$ to record the current position of the finger, initially $i = 0$. Each time, we calculate the position $j$ of the current character $c$ on the keyboard, and increase the answer by $|i - j|$, then update $i$ to $j$. Continue to traverse the next character until the entire string $\textit{word}$ is traversed.

After traversing the string $\textit{word}$, we can get the answer.

The time complexity is $O(n)$, and the space complexity is $O(C)$, where $n$ is the length of the string $\textit{word}$, and $C$ is the size of the character set. In this problem, $C = 26$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入键盘布局 keyboard 与单词 word"]) --> A["数组 pos 记录 26 个字母在键盘的下标"]
    A --> B["初始化当前位置 i=0 与总耗时 ans=0"]
    B --> C["遍历 word 中每个字符 c"]
    C --> D["累加移动距离 |pos[c] - i|"]
    D --> E["更新当前手指位置 i = pos[c]"]
    E --> F{"遍历完 word?"}
    F -->|"否"| C
    F -->|"是"| Z(["返回总移动时间 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1165 Single-Row Keyboard.js](./1165%20Single-Row%20Keyboard.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/single-row-keyboard/description/
 */

function calculateTime(keyboard, word) {
    const pos = Array(26).fill(0);
    for(let i = 0; i < 26; ++i){
        pos[keyboard.charCodeAt(i) - 97] = i;
    }
    let ans = 0;
    let i = 0;
    for (const c of word){
        const j = pos[c.charCodeAt(0) - 97];
        ans += Math.abs(i - j);
        i = j;
    }
    return ans;
}
```

### Go

> 源码：[1165 Single-Row Keyboard.go](./1165%20Single-Row%20Keyboard.go)

```go
// @desc see:https://leetcode.com/problems/single-row-keyboard/description/

func calculateTime(keyboard string, word string) (ans int) {
	pos := [26]int{}
	for i, c := range keyboard {
		pos[c-'a'] = i
	}
	i := 0
	for _, c := range word {
		j := pos[c-'a']
		ans += abs(i - j)
		i = j
	}
	return
}

func abs(x int) int {
	if x < 0 {
		return -x
	}
	return x
}
```

### Rust

> 源码：[1165 Single-Row Keyboard.rs](./1165%20Single-Row%20Keyboard.rs)

```rust
// @desc see:https://leetcode.com/problems/single-row-keyboard/description/

impl Solution {
    pub fn calculate_time(keyboard: String, word: String) -> i32 {
        let mut indexes: Vec<i32> = vec![0; 26];
        for (i, b) in keyboard.bytes().enumerate() {
            indexes[(b - b'a') as usize] = i as i32;
        }
        let mut prev = 0;
        let mut sum = 0;
        for b in word.bytes() {
            let index = indexes[(b - b'a') as usize];
            sum += (index - prev).abs();
            prev = index;
        }
        sum
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #1165](https://leetcode.cn/problems/single-row-keyboard/description/) · [LeetCode #1165](https://leetcode.com/problems/single-row-keyboard/description/)。
