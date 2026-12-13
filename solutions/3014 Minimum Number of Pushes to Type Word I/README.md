# [3014. 输入单词需要的最少按键次数 I (Minimum Number of Pushes to Type Word I)](https://leetcode.cn/problems/minimum-number-of-pushes-to-type-word-i/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`贪心`、`数学`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-number-of-pushes-to-type-word-i/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-number-of-pushes-to-type-word-i/description/) | 源码：[JavaScript](./3014%20Minimum%20Number%20of%20Pushes%20to%20Type%20Word%20I.js) · [Go](./3014%20Minimum%20Number%20of%20Pushes%20to%20Type%20Word%20I.go) · [Rust](./3014%20Minimum%20Number%20of%20Pushes%20to%20Type%20Word%20I.rs)

## 题目描述

<p>给你一个字符串 <code>word</code>，由 <strong>不同 </strong>小写英文字母组成。</p>

<p>电话键盘上的按键与 <strong>不同 </strong>小写英文字母集合相映射，可以通过按压按键来组成单词。例如，按键 <code>2</code> 对应 <code>["a","b","c"]</code>，我们需要按一次键来输入 <code>"a"</code>，按两次键来输入 <code>"b"</code>，按三次键来输入 <code>"c"</code><em>。</em></p>

<p>现在允许你将编号为 <code>2</code> 到 <code>9</code> 的按键重新映射到 <strong>不同 </strong>字母集合。每个按键可以映射到<strong> 任意数量 </strong>的字母，但每个字母 <strong>必须</strong> <strong>恰好</strong> 映射到 <strong>一个 </strong>按键上。你需要找到输入字符串 <code>word</code> 所需的<strong> 最少 </strong>按键次数。</p>

<p>返回重新映射按键后输入 <code>word</code> 所需的 <strong>最少 </strong>按键次数。</p>

<p>下面给出了一种电话键盘上字母到按键的映射作为示例。注意 <code>1</code>，<code>*</code>，<code>#</code> 和 <code>0</code> <strong>不</strong> 对应任何字母。</p>
<img alt="" src="./images/keypaddesc.png" style="width: 329px; height: 313px;" />
<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>
<img alt="" src="./images/keypadv1e1.png" style="width: 329px; height: 313px;" />
<pre>
<strong>输入：</strong>word = "abcde"
<strong>输出：</strong>5
<strong>解释：</strong>图片中给出的重新映射方案的输入成本最小。
"a" -&gt; 在按键 2 上按一次
"b" -&gt; 在按键 3 上按一次
"c" -&gt; 在按键 4 上按一次
"d" -&gt; 在按键 5 上按一次
"e" -&gt; 在按键 6 上按一次
总成本为 1 + 1 + 1 + 1 + 1 = 5 。
可以证明不存在其他成本更低的映射方案。
</pre>

<p><strong class="example">示例 2：</strong></p>
<img alt="" src="./images/keypadv1e2.png" style="width: 329px; height: 313px;" />
<pre>
<strong>输入：</strong>word = "xycdefghij"
<strong>输出：</strong>12
<strong>解释：</strong>图片中给出的重新映射方案的输入成本最小。
"x" -&gt; 在按键 2 上按一次
"y" -&gt; 在按键 2 上按两次
"c" -&gt; 在按键 3 上按一次
"d" -&gt; 在按键 3 上按两次
"e" -&gt; 在按键 4 上按一次
"f" -&gt; 在按键 5 上按一次
"g" -&gt; 在按键 6 上按一次
"h" -&gt; 在按键 7 上按一次
"i" -&gt; 在按键 8 上按一次
"j" -&gt; 在按键 9 上按一次
总成本为 1 + 2 + 1 + 2 + 1 + 1 + 1 + 1 + 1 + 1 = 12 。
可以证明不存在其他成本更低的映射方案。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= word.length &lt;= 26</code></li>
	<li><code>word</code> 仅由小写英文字母组成。</li>
	<li><code>word</code> 中的所有字母互不相同。</li>
</ul>

## 解题思路（中文）

### 方法一：贪心

> **思考**
>
> 字母互不相同且长度不超过 $26$，八个按键上只能按出现顺序分配。每种字母按一次、两次……的代价随该键已放字母数递增。
>
> 因各字母只出现一次，最优是把它们尽量均匀地摊到 $8$ 个键上，即先填满每一轮的 $8$ 个「第 $k$ 次」位置。
>
> 按轮次累加 $k \times 8$，最后一轮用余数即可，不必真正分配字母。

我们注意到，字符串 $\textit{word}$ 中的所有字母都是不同的，因此，我们贪心地将字母均匀地分配到 $8$ 个按键上，即可使得按键次数最少。

时间复杂度 $O(n / 8)$，空间复杂度 $O(1)$。其中 $n$ 是字符串 $\textit{word}$ 的长度。

## Solution Explanation (English)

### Solution 1: Greedy Algorithm

> **Thinking**
>
> Letters are distinct and there are at most $26$ of them. Eight keys charge $1,2,\ldots$ presses according to how many letters already sit on that key.
>
> With unit frequencies the optimum spreads letters evenly across the eight keys, filling every round of eight “ $k$-press” slots first.
>
> We add $k \times 8$ per full round and charge the remainder at the next $k$, without assigning letters explicitly.

We notice that all the letters in the string $\textit{word}$ are different. Therefore, we can greedily distribute the letters evenly across the $8$ keys to minimize the number of key presses.

The time complexity is $O(n / 8)$, and the space complexity is $O(1)$, where $n$ is the length of the string $\textit{word}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 word, 长度 n"]) --> A["初始化 ans = 0, 档位 k = 1"]
    A --> B{"n 是否够一整轮 8 个?"}
    B -->|"是"| C["ans 累加 k * 8, k 加 1, 消费 8 个字母"]
    C --> B
    B -->|"否"| D["ans 累加剩余 n % 8 乘以 k"]
    D --> Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3014 Minimum Number of Pushes to Type Word I.js](./3014%20Minimum%20Number%20of%20Pushes%20to%20Type%20Word%20I.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-number-of-pushes-to-type-word-i/description/
 */

/**
 * @param {string} word
 * @return {number}
 */
function minimumPushes(word) {
    const n = word.length;
    let ans = 0;
    let k = 1;
    for(let i = 0; i < (n / 8 | 0); ++i){
        ans += k * 8;
        ++k;
    }
    ans += k * (n % 8);
    return ans;
}
```

### Go

> 源码：[3014 Minimum Number of Pushes to Type Word I.go](./3014%20Minimum%20Number%20of%20Pushes%20to%20Type%20Word%20I.go)

```go
// @desc see:https://leetcode.com/problems/minimum-number-of-pushes-to-type-word-i/description/

func minimumPushes(word string) (ans int) {
	n := len(word)
	k := 1
	for i := 0; i < n/8; i++ {
		ans += k * 8
		k++
	}
	ans += k * (n % 8)
	return
}
```

### Rust

> 源码：[3014 Minimum Number of Pushes to Type Word I.rs](./3014%20Minimum%20Number%20of%20Pushes%20to%20Type%20Word%20I.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-number-of-pushes-to-type-word-i/description/

impl Solution {
    pub fn minimum_pushes(word: String) -> i32 {
        let n = word.len();
        let quotient = n / 8;
        let remainder = n % 8;

        (4 * (1 + quotient) * quotient + (quotient + 1) * remainder) as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3014](https://leetcode.cn/problems/minimum-number-of-pushes-to-type-word-i/description/) · [LeetCode #3014](https://leetcode.com/problems/minimum-number-of-pushes-to-type-word-i/description/)。
