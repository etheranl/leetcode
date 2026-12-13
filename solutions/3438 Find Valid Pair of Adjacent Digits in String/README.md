# [3438. 找到字符串中合法的相邻数字 (Find Valid Pair of Adjacent Digits in String)](https://leetcode.cn/problems/find-valid-pair-of-adjacent-digits-in-string/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`哈希表`、`字符串`、`计数`
>
> [力扣中文题面](https://leetcode.cn/problems/find-valid-pair-of-adjacent-digits-in-string/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-valid-pair-of-adjacent-digits-in-string/description/) | 源码：[JavaScript](./3438%20Find%20Valid%20Pair%20of%20Adjacent%20Digits%20in%20String.js) · [Go](./3438%20Find%20Valid%20Pair%20of%20Adjacent%20Digits%20in%20String.go) · [Rust](./3438%20Find%20Valid%20Pair%20of%20Adjacent%20Digits%20in%20String.rs)

## 题目描述

<p>给你一个只包含数字的字符串&nbsp;<code>s</code>&nbsp;。如果 <code>s</code>&nbsp;中两个 <strong>相邻</strong>&nbsp;的数字满足以下条件，我们称它们是 <strong>合法的</strong>&nbsp;：</p>

<ul>
	<li>前面的数字 <strong>不等于</strong> 第二个数字。</li>
	<li>两个数字在 <code>s</code>&nbsp;中出现的次数 <strong>恰好</strong>&nbsp;分别等于这个数字本身。</li>
</ul>

<p>请你从左到右遍历字符串 <code>s</code>&nbsp;，并返回最先找到的 <strong>合法</strong>&nbsp;相邻数字。如果这样的相邻数字不存在，请你返回一个空字符串。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>s = "2523533"</span></p>

<p><span class="example-io"><b>输出：</b>"23"</span></p>

<p><strong>解释：</strong></p>

<p>数字&nbsp;<code>'2'</code>&nbsp;出现 2 次，数字&nbsp;<code>'3'</code>&nbsp;出现 3 次。<code>"23"</code>&nbsp;中每个数字在 <code>s</code>&nbsp;中出现的次数都恰好分别等于数字本身。所以输出&nbsp;<code>"23"</code>&nbsp;。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>s = "221"</span></p>

<p><span class="example-io"><b>输出：</b>"21"</span></p>

<p><strong>解释：</strong></p>

<p>数字&nbsp;<code>'2'</code>&nbsp;出现 2 次，数字&nbsp;<code>'1'</code>&nbsp;出现 1 次。所以输出&nbsp;<code>"21"</code>&nbsp;。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>s = "22"</span></p>

<p><span class="example-io"><b>输出：</b>""</span></p>

<p><strong>解释：</strong></p>

<p>没有合法的相邻数字。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= s.length &lt;= 100</code></li>
	<li><code>s</code>&nbsp;只包含&nbsp;<code>'1'</code> 到&nbsp;<code>'9'</code> 的数字。</li>
</ul>

## 解题思路（中文）

### 方法一：计数

> **思考**
>
> 合法对要求两数字不同，且各自在全串中的出现次数恰好等于该数字本身。 $|s|\le 100$，先计数再扫相邻对即可。
>
> 若边扫边计数，右侧尚未出现的数字会把频次算错。
>
> 先用长为 $10$ 的数组统计全局频次，再按从左到右的相邻对检查 $x\neq y$ 且 $\textit{cnt}[x]=x$、 $\textit{cnt}[y]=y$，返回第一对。

我们可以用一个长度为 $10$ 的数组 $\textit{cnt}$ 记录字符串 $s$ 中每个数字出现的次数。

然后我们遍历字符串 $s$ 中的相邻数字对，如果这两个数字不相等且满足这两个数字出现的次数分别等于这两个数字本身，我们就找到了一个合法的相邻数字对，返回即可。

遍历结束后，如果没有找到合法的相邻数字对，我们返回一个空字符串。

时间复杂度 $O(n)$，空间复杂度 $O(|\Sigma|)$。其中 $n$ 为字符串 $s$ 的长度，而 $\Sigma$ 为字符串 $s$ 中出现的字符集，本题中 $\Sigma = \{1, 2, \ldots, 9\}$。

## Solution Explanation (English)

### Solution 1: Counting

> **Thinking**
>
> A valid pair uses two distinct digits whose global frequencies equal the digits themselves. $|s|\le 100$, so a count plus one adjacent scan is enough.
>
> Counting while scanning would miss occurrences to the right of the pair.
>
> We fill a length-$10$ frequency array first, then return the leftmost adjacent pair with $x\neq y$, $\textit{cnt}[x]=x$ and $\textit{cnt}[y]=y$.

We can use an array $\textit{cnt}$ of length $10$ to record the occurrences of each digit in the string $s$.

Then, we traverse the adjacent digit pairs in the string $s$. If the two digits are not equal and the occurrences of these two digits are equal to the digits themselves, we have found a valid pair of adjacent digits and return it.

After traversing, if no valid pair of adjacent digits is found, we return an empty string.

The time complexity is $O(n)$, and the space complexity is $O(|\Sigma|)$, where $n$ is the length of the string $s$, and $\Sigma$ is the character set of the string $s$. In this problem, $\Sigma = \{1, 2, \ldots, 9\}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数字串 s"]) --> A["用数组 cnt[10] 统计各数字全局频次"]
    A --> B{"从左到右枚举相邻对 x=s[i-1], y=s[i]?"}
    B -->|"否"| Z(["未找到，返回空串"])
    B -->|"是"| C{"x ≠ y 且 cnt[x]==x 且 cnt[y]==y?"}
    C -->|"是"| D(["返回字符对 xy"])
    C -->|"否"| B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3438 Find Valid Pair of Adjacent Digits in String.js](./3438%20Find%20Valid%20Pair%20of%20Adjacent%20Digits%20in%20String.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-valid-pair-of-adjacent-digits-in-string/description/
 */

/**
 * @param {string} s
 * @return {string}
 */
function findValidPair(s) {
    const cnt = Array(10).fill(0);
    for (const c of s){
        ++cnt[+c];
    }
    for(let i = 1; i < s.length; ++i){
        const x = +s[i - 1];
        const y = +s[i];
        if (x !== y && cnt[x] === x && cnt[y] === y) {
            return `${x}${y}`;
        }
    }
    return '';
}
```

### Go

> 源码：[3438 Find Valid Pair of Adjacent Digits in String.go](./3438%20Find%20Valid%20Pair%20of%20Adjacent%20Digits%20in%20String.go)

```go
// @desc see:https://leetcode.com/problems/find-valid-pair-of-adjacent-digits-in-string/description/

func findValidPair(s string) string {
	cnt := [10]int{}
	for _, c := range s {
		cnt[c-'0']++
	}
	for i := 1; i < len(s); i++ {
		x, y := int(s[i-1]-'0'), int(s[i]-'0')
		if x != y && cnt[x] == x && cnt[y] == y {
			return s[i-1 : i+1]
		}
	}
	return ""
}
```

### Rust

> 源码：[3438 Find Valid Pair of Adjacent Digits in String.rs](./3438%20Find%20Valid%20Pair%20of%20Adjacent%20Digits%20in%20String.rs)

```rust
// @desc see:https://leetcode.com/problems/find-valid-pair-of-adjacent-digits-in-string/description/

impl Solution {
    pub fn find_valid_pair(s: String) -> String {
        let mut counts = [0_u8; 10];

        for c in s.bytes() {
            counts[usize::from(c) - usize::from(b'0')] += 1;
        }

        let mut s = s;

        if let Some(i) = s.as_bytes().windows(2).position(|pair| {
            let [x, y] = pair.try_into().unwrap();

            x != y
                && x - b'0' == counts[usize::from(x) - usize::from(b'0')]
                && y - b'0' == counts[usize::from(y) - usize::from(b'0')]
        }) {
            s.truncate(i + 2);
            s.replace_range(..i, "");
        } else {
            s.clear();
        }

        s
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3438](https://leetcode.cn/problems/find-valid-pair-of-adjacent-digits-in-string/description/) · [LeetCode #3438](https://leetcode.com/problems/find-valid-pair-of-adjacent-digits-in-string/description/)。
