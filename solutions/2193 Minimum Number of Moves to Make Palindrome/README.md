# [2193. 得到回文串的最少操作次数 (Minimum Number of Moves to Make Palindrome)](https://leetcode.cn/problems/minimum-number-of-moves-to-make-palindrome/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`贪心`、`树状数组`、`双指针`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-number-of-moves-to-make-palindrome/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-number-of-moves-to-make-palindrome/description/) | 源码：[JavaScript](./2193%20Minimum%20Number%20of%20Moves%20to%20Make%20Palindrome.js) · [Go](./2193%20Minimum%20Number%20of%20Moves%20to%20Make%20Palindrome.go) · [Rust](./2193%20Minimum%20Number%20of%20Moves%20to%20Make%20Palindrome.rs)

## 题目描述

<p>给你一个只包含小写英文字母的字符串&nbsp;<code>s</code>&nbsp;。</p>

<p>每一次 <strong>操作</strong>&nbsp;，你可以选择 <code>s</code>&nbsp;中两个 <strong>相邻</strong>&nbsp;的字符，并将它们交换。</p>

<p>请你返回将 <code>s</code>&nbsp;变成回文串的 <strong>最少操作次数</strong>&nbsp;。</p>

<p><strong>注意</strong>&nbsp;，输入数据会确保&nbsp;<code>s</code>&nbsp;一定能变成一个回文串。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><b>输入：</b>s = "aabb"
<b>输出：</b>2
<strong>解释：</strong>
我们可以将 s 变成 2 个回文串，"abba" 和 "baab" 。
- 我们可以通过 2 次操作得到 "abba" ："a<em><strong>ab</strong></em>b" -&gt; "ab<em><strong>ab</strong></em>" -&gt; "abba" 。
- 我们可以通过 2 次操作得到 "baab" ："a<em><strong>ab</strong></em>b" -&gt; "<em><strong>ab</strong></em>ab" -&gt; "baab" 。
因此，得到回文串的最少总操作次数为 2 。
</pre>

<p><strong>示例 2：</strong></p>

<pre><b>输入：</b>s = "letelt"
<b>输出：</b>2
<strong>解释：</strong>
通过 2 次操作从 s 能得到回文串 "lettel" 。
其中一种方法是："lete<em><strong>lt</strong></em>" -&gt; "let<em><strong>et</strong></em>l" -&gt; "lettel" 。
其他回文串比方说 "tleelt" 也可以通过 2 次操作得到。
可以证明少于 2 次操作，无法得到回文串。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 2000</code></li>
	<li><code>s</code>&nbsp;只包含小写英文字母。</li>
	<li><code>s</code>&nbsp;可以通过有限次操作得到一个回文串。</li>
</ul>

## 解题思路（中文）

### 方法一：贪心

> **思考**
>
> 相邻交换把串变成回文，保证有解。交换次数等于把配对字符移到对称位置的距离之和。搜索全部交换序列过长， $n\le 2000$ 可用 $O(n^2)$ 贪心。
>
> 固定左端字符 $a$，在右侧找最近的 $a$ 并邻接交换到右端，去掉头尾后变成子问题。若左侧字符在右侧没有配对（奇数次字符），则把它换到正中，代价为到中点的距离。
>
> 每次对外层字母配对不劣于先处理内层，因而该贪心最优。

由于题目保证原串一定可以变成回文串，那么原串中最多只有一种字母出现奇数次。如果有一种字母出现奇数次，那么将该字母中排在最中间的字符移动到字符串中间，剩下的字符可以转化为所有字母均出现偶数次的情况。

贪心算法是：每次固定字符串最左边的字母 $a$ 不变，找出距离字符串右侧最近的 $a$，把它交换到字符串最右边。这样字符串的头尾字母就相等了。把字符串的头尾去掉，就变成了子问题。把所有子问题的答案加起来就是最少交换次数。

由于数据范围较小，通过 ${O}(n^2)$ 的模拟即可通过本题。

证明：

构造回文串的过程，实际上是每次选择一对字母并把它们交换到字符串头尾的过程。考虑字母 $x$ 和字母 $y$ 哪个先选，分以下情况讨论：

- 字母 $x$ 和 $y$ 的位置满足 $\underbrace{\cdots}_{a\text{ 个}}x\underbrace{\cdots}_{b\text{ 个}}y\underbrace{\cdots}_{c\text{ 个}}y\underbrace{\cdots}_{d\text{ 个}}x\underbrace{\cdots}_{e\text{ 个}}$。如果先把 $x$ 换到头尾，再把 $y$ 换到头尾，那么需要 $(a + e) + (b + d)$ 次交换；如果先换 $y$ 再换 $x$，那么需要 $(a + b + 1 + d + e + 1) + (a + e)$ 次交换。显然先换 $x$ 更优。
- 字母 $x$ 和 $y$ 的位置满足 $\underbrace{\cdots}_{a\text{ 个}}x\underbrace{\cdots}_{b\text{ 个}}y\underbrace{\cdots}_{c\text{ 个}}x\underbrace{\cdots}_{d\text{ 个}}y\underbrace{\cdots}_{e\text{ 个}}$。如果先换 $x$ 再换 $y$，那么需要 $(a + d + e + 1) + (a + b + e)$ 次交换；如果先换 $y$ 再换 $x$，那么需要 $(a + b + 1 + e) + (a + d + e)$ 次交换。先换哪个都一样。
- 字母 $x$ 和 $y$ 的位置满足 $\underbrace{\cdots}_{a\text{ 个}}x\underbrace{\cdots}_{b\text{ 个}}x\underbrace{\cdots}_{c\text{ 个}}y\underbrace{\cdots}_{d\text{ 个}}y\underbrace{\cdots}_{e\text{ 个}}$。如果先换 $x$ 再换 $y$，那么需要 $(a + c + d + e + 2) + (a + b + c + e)$ 次交换；如果先换 $y$ 再换 $x$，那么需要 $(a + b + c + 2 + e) + (a + c + d + e)$ 次交换。先换哪个都一样。

上述讨论可以得到结论：每次交换最外边出现的字母不劣。因此贪心解法成立。

> 出处：https://leetcode.cn/problems/minimum-number-of-moves-to-make-palindrome/solution/tan-xin-zheng-ming-geng-da-shu-ju-fan-we-h57i/

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Adjacent swaps must turn the string into a palindrome; a solution is guaranteed. The cost is the total distance that paired letters travel to symmetric positions. Searching all swap sequences is too large; $n\le 2000$ allows an $O(n^2)$ greedy.
>
> Fix the leftmost letter $a$, find the nearest $a$ from the right, swap it to the right end, and recurse on the inner substring. If $a$ has no right match (the unique odd letter), move it to the center at cost equal to the distance to the midpoint.
>
> Pairing the outermost letter is never worse than pairing an inner one first, so the greedy is optimal.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s"]) --> A["转为字符数组 chars，置步数 moves = 0"]
    A --> B{"chars 长度大于 1?"}
    B -->|"否"| Z(["返回 moves"])
    B -->|"是"| C["从右向左查找与首字符匹配的下标 matchIndex"]
    C --> D{"matchIndex = 0?"}
    D -->|"是"| E["moves 累加 ⌊len / 2⌋，删除首字符"]
    D -->|"否"| F["moves 累加末位距离 len - 1 - matchIndex，删去首尾配对字符"]
    E --> B
    F --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2193 Minimum Number of Moves to Make Palindrome.js](./2193%20Minimum%20Number%20of%20Moves%20to%20Make%20Palindrome.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-number-of-moves-to-make-palindrome/description/
 */

/**
* @param {string} s
* @return {number}
*/
var minMovesToMakePalindrome = function(s) {
  const chars = s.split('');
  let moves = 0;

  while (chars.length > 1) {
    const matchIndex = chars.lastIndexOf(chars[0]);

    if (matchIndex === 0) {
      const middlePos = Math.floor(chars.length / 2);
      moves += middlePos;
      chars.splice(0, 1);
    } else {
      for (let i = matchIndex; i < chars.length - 1; i++) {
        [chars[i], chars[i + 1]] = [chars[i + 1], chars[i]];
        moves++;
      }

      chars.pop();
      chars.shift();
    }
  }

  return moves;
};
```

### Go

> 源码：[2193 Minimum Number of Moves to Make Palindrome.go](./2193%20Minimum%20Number%20of%20Moves%20to%20Make%20Palindrome.go)

```go
// @desc see:https://leetcode.com/problems/minimum-number-of-moves-to-make-palindrome/description/

func minMovesToMakePalindrome(s string) int {
	cs := []byte(s)
	ans, n := 0, len(s)
	for i, j := 0, n-1; i < j; i++ {
		even := false
		for k := j; k != i; k-- {
			if cs[i] == cs[k] {
				even = true
				for ; k < j; k++ {
					cs[k], cs[k+1] = cs[k+1], cs[k]
					ans++
				}
				j--
				break
			}
		}
		if !even {
			ans += n/2 - i
		}
	}
	return ans
}
```

### Rust

> 源码：[2193 Minimum Number of Moves to Make Palindrome.rs](./2193%20Minimum%20Number%20of%20Moves%20to%20Make%20Palindrome.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-number-of-moves-to-make-palindrome/description/

impl Solution {
    pub fn min_moves_to_make_palindrome(s: String) -> i32 {
        0
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [tan-wei/leetcode-rust](https://github.com/tan-wei/leetcode-rust)。
- 题目来源：[力扣中文 #2193](https://leetcode.cn/problems/minimum-number-of-moves-to-make-palindrome/description/) · [LeetCode #2193](https://leetcode.com/problems/minimum-number-of-moves-to-make-palindrome/description/)。
