# [3016. 输入单词需要的最少按键次数 II (Minimum Number of Pushes to Type Word II)](https://leetcode.cn/problems/minimum-number-of-pushes-to-type-word-ii/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`哈希表`、`字符串`、`计数`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-number-of-pushes-to-type-word-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-number-of-pushes-to-type-word-ii/description/) | 源码：[JavaScript](./3016%20Minimum%20Number%20of%20Pushes%20to%20Type%20Word%20II.js) · [Go](./3016%20Minimum%20Number%20of%20Pushes%20to%20Type%20Word%20II.go) · [Rust](./3016%20Minimum%20Number%20of%20Pushes%20to%20Type%20Word%20II.rs)

## 题目描述

<p>给你一个字符串 <code>word</code>，由小写英文字母组成。</p>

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
<img alt="" src="./images/keypadv2.png" style="width: 329px; height: 313px;" />
<pre>
<strong>输入：</strong>word = "xyzxyzxyzxyz"
<strong>输出：</strong>12
<strong>解释：</strong>图片中给出的重新映射方案的输入成本最小。
"x" -&gt; 在按键 2 上按一次
"y" -&gt; 在按键 3 上按一次
"z" -&gt; 在按键 4 上按一次
总成本为 1 * 4 + 1 * 4 + 1 * 4 = 12 。
可以证明不存在其他成本更低的映射方案。
注意按键 9 没有映射到任何字母：不必让每个按键都存在与之映射的字母，但是每个字母都必须映射到按键上。
</pre>

<p><strong class="example">示例 3：</strong></p>
<img alt="" src="./images/keypadv2.png" style="width: 329px; height: 313px;" />
<pre>
<strong>输入：</strong>word = "aabbccddeeffgghhiiiiii"
<strong>输出：</strong>24
<strong>解释：</strong>图片中给出的重新映射方案的输入成本最小。
"a" -&gt; 在按键 2 上按一次
"b" -&gt; 在按键 3 上按一次
"c" -&gt; 在按键 4 上按一次
"d" -&gt; 在按键 5 上按一次
"e" -&gt; 在按键 6 上按一次
"f" -&gt; 在按键 7 上按一次
"g" -&gt; 在按键 8 上按一次
"h" -&gt; 在按键 9 上按两次
"i" -&gt; 在按键 9 上按一次
总成本为 1 * 2 + 1 * 2 + 1 * 2 + 1 * 2 + 1 * 2 + 1 * 2 + 1 * 2 + 2 * 2 + 6 * 1 = 24 。
可以证明不存在其他成本更低的映射方案。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= word.length &lt;= 10<sup>5</sup></code></li>
	<li><code>word</code> 仅由小写英文字母组成。</li>
</ul>

## 解题思路（中文）

### 方法一：贪心 + 排序

> **思考**
>
> 与 I 不同，字母可重复且 $n \le 10^5$。同一字母必须放在同一键上，代价等于其频次乘以该键上的按压档位。
>
> 高频字母应占用更靠前的档位。先统计 $26$ 个频次，从大到小排序后，第 $i$ 个字母的档位为 $\lfloor i/8 \rfloor + 1$。
>
> 排序后按这一公式加权求和即可。

我们用一个哈希表或数组 $\textit{cnt}$ 统计字符串 $\textit{word}$ 中每个字母出现的次数。接下来，按照字母出现的次数从大到小排序，然后每 $8$ 个字母一组，将每组中的字母分配到 $8$ 个按键上。

时间复杂度 $O(n + |\Sigma| \log |\Sigma|)$，空间复杂度 $O(|\Sigma|)$。其中 $n$ 是字符串 $\textit{word}$ 的长度，而 $\Sigma$ 是字符串 $\textit{word}$ 中出现的字母集合。

## Solution Explanation (English)

### Solution 1: Greedy Algorithm + Sorting

> **Thinking**
>
> Unlike part I, letters may repeat and $n \le 10^5$. A letter occupies one key, and its cost is frequency times that key’s press rank.
>
> High frequencies should take earlier ranks. After sorting the $26$ counts decreasingly, the letter at position $i$ has rank $\lfloor i/8 \rfloor + 1$.
>
> A weighted sum with that formula is the answer.

We use a hash table or array $\textit{cnt}$ to count the number of occurrences of each letter in the string $\textit{word}$. Next, we sort the letters in descending order of their counts, and then group every $8$ letters together, assigning each group to the $8$ keys.

The time complexity is $O(n + |\Sigma| \log |\Sigma|)$, and the space complexity is $O(|\Sigma|)$, where $n$ is the length of the string $\textit{word}$, and $\Sigma$ is the set of letters that appear in the string $\textit{word}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 word"]) --> A["统计 26 个字母出现频次 cnt"]
    A --> B["将 cnt 按频次从大到小排序"]
    B --> C["遍历下标 i = 0 到 25"]
    C --> D["计算档位 (i / 8 取整 + 1) * cnt[i] 累加至 ans"]
    D --> E{"i 遍历完 26 个字母?"}
    E -->|"否"| C
    E -->|"是"| Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3016 Minimum Number of Pushes to Type Word II.js](./3016%20Minimum%20Number%20of%20Pushes%20to%20Type%20Word%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-number-of-pushes-to-type-word-ii/description/
 */

/**
 * @param {string} word
 * @return {number}
 */
function minimumPushes(word) {
    const cnt = Array(26).fill(0);
    for (const c of word) {
        ++cnt[c.charCodeAt(0) - 'a'.charCodeAt(0)];
    }
    cnt.sort((a, b) => b - a);
    let ans = 0;
    for (let i = 0; i < 26; ++i) {
        ans += (((i / 8) | 0) + 1) * cnt[i];
    }
    return ans;
}
```

### Go

> 源码：[3016 Minimum Number of Pushes to Type Word II.go](./3016%20Minimum%20Number%20of%20Pushes%20to%20Type%20Word%20II.go)

```go
// @desc see:https://leetcode.com/problems/minimum-number-of-pushes-to-type-word-ii/description/

func minimumPushes(word string) (ans int) {
	cnt := make([]int, 26)
	for _, c := range word {
		cnt[c-'a']++
	}
	sort.Ints(cnt)
	for i := 0; i < 26; i++ {
		ans += (i/8 + 1) * cnt[26-i-1]
	}
	return
}
```

### Rust

> 源码：[3016 Minimum Number of Pushes to Type Word II.rs](./3016%20Minimum%20Number%20of%20Pushes%20to%20Type%20Word%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-number-of-pushes-to-type-word-ii/description/

use std::ops::ControlFlow;

impl Solution {
    pub fn minimum_pushes(word: String) -> i32 {
        let mut counts = [0_u32; 26];

        for c in word.bytes() {
            counts[usize::from(c) - usize::from(b'a')] += 1;
        }

        drop(word);

        counts.sort_unstable();

        let mut result = 0;

        _ = (8..)
            .zip(counts.iter().rev().copied())
            .try_for_each(|(assignment, count)| {
                if count == 0 {
                    return ControlFlow::Break(());
                }

                result += (assignment / 8) * count;

                ControlFlow::Continue(())
            });

        result.cast_signed()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3016](https://leetcode.cn/problems/minimum-number-of-pushes-to-type-word-ii/description/) · [LeetCode #3016](https://leetcode.com/problems/minimum-number-of-pushes-to-type-word-ii/description/)。
