# [3035. 回文字符串的最大数量 (Maximum Palindromes After Operations)](https://leetcode.cn/problems/maximum-palindromes-after-operations/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`哈希表`、`字符串`、`计数`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-palindromes-after-operations/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-palindromes-after-operations/description/) | 源码：[JavaScript](./3035%20Maximum%20Palindromes%20After%20Operations.js) · [Go](./3035%20Maximum%20Palindromes%20After%20Operations.go) · [Rust](./3035%20Maximum%20Palindromes%20After%20Operations.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong> 开始的字符串数组 <code>words</code> ，数组的长度为 <code>n</code> ，且包含下标从 <strong>0</strong> 开始的若干字符串。</p>

<p>你可以执行以下操作 <strong>任意 </strong>次数（<strong>包括零次</strong>）：</p>

<ul>
	<li>选择整数<code>i</code>、<code>j</code>、<code>x</code>和<code>y</code>，满足<code>0 &lt;= i, j &lt; n</code>，<code>0 &lt;= x &lt; words[i].length</code>，<code>0 &lt;= y &lt; words[j].length</code>，<strong>交换 </strong>字符 <code>words[i][x]</code> 和 <code>words[j][y]</code> 。</li>
</ul>

<p>返回一个整数，表示在执行一些操作后，<code>words</code> 中可以包含的<span data-keyword="palindrome-string">回文串</span>的 <strong>最大 </strong>数量。</p>

<p><strong>注意：</strong>在操作过程中，<code>i</code> 和 <code>j</code> 可以相等。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<strong>输入：</strong>words = ["abbb","ba","aa"]
<strong>输出：</strong>3
<strong>解释：</strong>在这个例子中，获得最多回文字符串的一种方式是：
选择 i = 0, j = 1, x = 0, y = 0，交换 words[0][0] 和 words[1][0] 。words 变成了 ["bbbb","aa","aa"] 。
words 中的所有字符串都是回文。
因此，可实现的回文字符串的最大数量是 3 。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<strong>输入：</strong>words = ["abc","ab"]
<strong>输出：</strong>2
<strong>解释：</strong>在这个例子中，获得最多回文字符串的一种方式是： 
选择 i = 0, j = 1, x = 1, y = 0，交换 words[0][1] 和 words[1][0] 。words 变成了 ["aac","bb"] 。
选择 i = 0, j = 0, x = 1, y = 2，交换 words[0][1] 和 words[0][2] 。words 变成了 ["aca","bb"] 。
两个字符串都是回文 。
因此，可实现的回文字符串的最大数量是 2。
</pre>

<p><strong class="example">示例 3：</strong></p>

<pre>
<strong>输入：</strong>words = ["cd","ef","a"]
<strong>输出：</strong>1
<strong>解释：</strong>在这个例子中，没有必要执行任何操作。
words 中有一个回文 "a" 。
可以证明，在执行任何次数操作后，无法得到更多回文。
因此，答案是 1 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= words.length &lt;= 1000</code></li>
	<li><code>1 &lt;= words[i].length &lt;= 100</code></li>
	<li><code>words[i]</code> 仅由小写英文字母组成。</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 任意两串之间可交换字符，目标是让尽量多的串成为回文。 $n \le 1000$，总长有限。
>
> 回文只关心偶数位置的成对字母；所有串的字母可视为一个公共池。奇数次字母各浪费一个，剩余成对容量按串长从短到长分配最省。
>
> 异或掩码统计奇数次字母个数，总长减去该个数得到可用偶数位。按长度排序后依次扣 $2\lfloor |w|/2 \rfloor$。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Any two strings may swap characters, and we want as many palindromes as possible. $n \le 1000$ with bounded total length.
>
> A palindrome only needs paired letters. All letters form one pool; each odd count wastes one letter, and the remaining pairs should fill shorter strings first.
>
> An XOR mask counts odd-frequency letters. Total length minus that count is the even budget. After sorting by length we subtract $2\lfloor |w|/2 \rfloor$ from the budget.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串数组 words"]) --> A["累加总长 s, 并用异或掩码 mask 统计奇次字母种类数"]
    A --> B["可用配对容量 cap = s - popcount(mask)"]
    B --> C["将 words 按字符串长度从小到大排序"]
    C --> D["遍历串 w, 计算需占用的偶数长度 need = 2 * floor(|w|/2)"]
    D --> E{"cap ≥ need?"}
    E -->|"是"| F["cap 减去 need, 回文计数 ans 加 1"]
    E -->|"否"| Z(["返回 ans"])
    F --> D
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3035 Maximum Palindromes After Operations.js](./3035%20Maximum%20Palindromes%20After%20Operations.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-palindromes-after-operations/description/
 */

/**
 * @param {string[]} words
 * @return {number}
 */
function maxPalindromesAfterOperations(words) {
    let s = 0;
    let mask = 0;
    for (const w of words){
        s += w.length;
        for (const c of w){
            mask ^= 1 << c.charCodeAt(0) - 'a'.charCodeAt(0);
        }
    }
    s -= (mask.toString(2).match(/1/g) || []).length;
    words.sort((a, b)=>a.length - b.length);
    let ans = 0;
    for (const w of words){
        s -= Math.floor(w.length / 2) * 2;
        if (s < 0) {
            break;
        }
        ans++;
    }
    return ans;
}
```

### Go

> 源码：[3035 Maximum Palindromes After Operations.go](./3035%20Maximum%20Palindromes%20After%20Operations.go)

```go
// @desc see:https://leetcode.com/problems/maximum-palindromes-after-operations/description/

func maxPalindromesAfterOperations(words []string) (ans int) {
	var s, mask int
	for _, w := range words {
		s += len(w)
		for _, c := range w {
			mask ^= 1 << (c - 'a')
		}
	}
	s -= bits.OnesCount(uint(mask))
	sort.Slice(words, func(i, j int) bool {
		return len(words[i]) < len(words[j])
	})
	for _, w := range words {
		s -= len(w) / 2 * 2
		if s < 0 {
			break
		}
		ans++
	}
	return
}
```

### Rust

> 源码：[3035 Maximum Palindromes After Operations.rs](./3035%20Maximum%20Palindromes%20After%20Operations.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-palindromes-after-operations/description/

impl Solution {
    pub fn max_palindromes_after_operations(words: Vec<String>) -> i32 {
        let mut counts = [0_u32; 26];

        let mut word_lengths = words
            .into_iter()
            .map(|word| {
                for c in word.bytes() {
                    counts[usize::from(c) - usize::from(b'a')] += 1;
                }

                word.len() as u16
            })
            .collect::<Vec<_>>();

        let mut even_pairs = 0;

        for count in counts {
            even_pairs += (count / 2) as u16;
        }

        word_lengths.sort_unstable();

        word_lengths
            .iter()
            .take_while(|&&length| {
                let required_even_pairs = length / 2;

                if even_pairs < required_even_pairs {
                    false
                } else {
                    even_pairs -= required_even_pairs;

                    true
                }
            })
            .count() as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3035](https://leetcode.cn/problems/maximum-palindromes-after-operations/description/) · [LeetCode #3035](https://leetcode.com/problems/maximum-palindromes-after-operations/description/)。
