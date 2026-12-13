# [3863. 将一个字符串排序的最小操作次数 (Minimum Operations to Sort a String)](https://leetcode.cn/problems/minimum-operations-to-sort-a-string/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-operations-to-sort-a-string/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-operations-to-sort-a-string/description/) | 源码：[JavaScript](./3863%20Minimum%20Operations%20to%20Sort%20a%20String.js) · [Go](./3863%20Minimum%20Operations%20to%20Sort%20a%20String.go) · [Rust](./3863%20Minimum%20Operations%20to%20Sort%20a%20String.rs)

## 题目描述

<p data-end="244" data-start="156">给你一个由小写英文字母组成的字符串 <code>s</code>。</p>

<p>在一次操作中，你可以选择 <code>s</code> 的任意 <strong><span data-keyword="substring-nonempty">子字符串</span></strong>（但 <strong>不能</strong> 是整个字符串），并将其按 <strong>非降序字母顺序</strong>&nbsp;进行 <strong>排序</strong>。</p>

<p>返回使 <code>s</code> 按 <strong>非降序</strong> 排列所需的 <strong>最小</strong> 操作次数。如果无法做到，则返回 -1。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "dog"</span></p>

<p><strong>输出：</strong> <span class="example-io">1</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>将子字符串 <code>"og"</code> 排序为 <code>"go"</code>。</li>
	<li>现在，<code>s = "dgo"</code>，已按升序排列。因此，答案是 1。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "card"</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>将子字符串 <code>"car"</code> 排序为 <code>"acr"</code>，得到 <code>s = "acrd"</code>。</li>
	<li>将子字符串 <code>"rd"</code> 排序为 <code>"dr"</code>，得到 <code>s = "acdr"</code>，已按升序排列。因此，答案是 2。</li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "gf"</span></p>

<p><strong>输出：</strong> <span class="example-io">-1</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>在给定提示下，无法对 <code>s</code> 进行排序。因此，答案是 -1。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 10<sup>5</sup></code></li>
	<li><code>s</code> 仅由小写英文字母组成。</li>
</ul>

## 解题思路（中文）

### 方法一：分类讨论

> **思考**
>
> 每次只能排序一个真子串，求使整串非降的最少次数。 $|s| \le 10^5$，不能模拟多次排序。
>
> 一次操作可排好任意真子串，故答案只取决于最小、最大字符能否被一次或两次「搬到端点」。
>
> 已有序则 $0$；长度为 $2$ 且无序则无法选真子串覆盖全部，为 $-1$。最小已在首或最大已在尾，一次即可；二者之一在中间则两次；否则三次。
>
> 分类讨论覆盖全部情形，线性检查。

我们首先判断字符串是否已经按升序排列，如果是，则返回 0。

否则，如果字符串长度为 2，由于不能选择整个字符串进行排序，因此无法将字符串排序，返回 -1。

接下来，我们找到字符串中的最小字符和最大字符，如果字符串的第一个字符是最小字符或者最后一个字符是最大字符，则只需要对剩余的子字符串进行一次操作即可将整个字符串排序，因此返回 1。

否则，如果字符串中间的某个字符是最小字符或者最大字符，则需要先对该字符所在的子字符串进行一次操作，将该字符移动到字符串的开头或者结尾，然后再对剩余的子字符串进行一次操作才能将整个字符串排序，因此返回 2。

最后，如果以上情况都不满足，则需要先对包含最小字符和最大字符的子字符串进行一次操作，然后再对剩余的子字符串进行一次操作才能将整个字符串排序，因此返回 3。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1: Case Analysis

> **Thinking**
>
> Each operation sorts a proper substring. We want the fewest operations to make $s$ nondecreasing. $|s| \le 10^5$ forbids simulating sorts.
>
> One operation can sort any proper substring, so the answer depends only on whether the min and max letters can be moved to the ends in one or two steps.
>
> Already sorted yields $0$. A disordered length-$2$ string has no proper substring covering both letters, hence $-1$. Min already first or max already last needs one operation; one of them in the interior needs two; otherwise three.
>
> The case split is exhaustive and checked in linear time.

We first check whether the string is already sorted in ascending order; if so, return 0.

Otherwise, if the string has length 2, since we cannot choose the entire string to sort, it is impossible to sort the string, so we return -1.

Next, we find the minimum character $mn$ and the maximum character $mx$ in the string. If the first character of the string equals $mn$, or the last character equals $mx$, then one operation on the remaining substring is sufficient to sort the entire string, so we return 1.

Otherwise, if some character in the middle of the string equals $mn$ or $mx$, we need one operation to move that character to the beginning or the end of the string, and then one more operation to sort the rest, so we return 2.

Finally, if none of the above cases apply, we need one operation on the substring containing both $mn$ and $mx$, followed by one more operation on the remaining substring, so we return 3.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the string $s$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s"]) --> A{"s 已有序或 n 等于 2?"}
    A -->|"已有序"| B(["返回 0 次"])
    A -->|"n=2 且无序"| C(["无法选真子串，返回 -1"])
    A -->|"n 大于 2 且无序"| D{"最小字符在首或最大字符在尾?"}
    D -->|"是"| E(["一次排序真子串即可，返回 1"])
    D -->|"否"| F{"最小或最大字符存在非端点位置?"}
    F -->|"是"| G(["两次真子串排序完成，返回 2"])
    F -->|"否"| Z(["需三次挪动首尾，返回 3"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3863 Minimum Operations to Sort a String.js](./3863%20Minimum%20Operations%20to%20Sort%20a%20String.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-operations-to-sort-a-string/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
function minOperations(s) {
    const n = s.length;
    let sorted = true;
    for(let i = 1; i < n; i++){
        if (s[i] < s[i - 1]) {
            sorted = false;
            break;
        }
    }
    if (sorted) {
        return 0;
    }
    if (n === 2) {
        return -1;
    }
    let mn = s[0];
    let mx = s[0];
    for (const c of s){
        if (c < mn) {
            mn = c;
        }
        if (c > mx) {
            mx = c;
        }
    }
    if (s[0] === mn || s[n - 1] === mx) {
        return 1;
    }
    for(let i = 1; i < n - 1; i++){
        if (s[i] === mn || s[i] === mx) {
            return 2;
        }
    }
    return 3;
}
```

### Go

> 源码：[3863 Minimum Operations to Sort a String.go](./3863%20Minimum%20Operations%20to%20Sort%20a%20String.go)

```go
// @desc see:https://leetcode.com/problems/minimum-operations-to-sort-a-string/description/

func minOperations(s string) int {
	n := len(s)

	sorted := true
	for i := 1; i < n; i++ {
		if s[i] < s[i-1] {
			sorted = false
			break
		}
	}

	if sorted {
		return 0
	}

	if n == 2 {
		return -1
	}

	mn, mx := s[0], s[0]
	for i := 1; i < n; i++ {
		if s[i] < mn {
			mn = s[i]
		}
		if s[i] > mx {
			mx = s[i]
		}
	}

	if s[0] == mn || s[n-1] == mx {
		return 1
	}

	for i := 1; i < n-1; i++ {
		if s[i] == mn || s[i] == mx {
			return 2
		}
	}

	return 3
}
```

### Rust

> 源码：[3863 Minimum Operations to Sort a String.rs](./3863%20Minimum%20Operations%20to%20Sort%20a%20String.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-operations-to-sort-a-string/description/

impl Solution {
    pub fn min_operations(s: String) -> i32 {
        let b = s.as_bytes();
        let n = b.len();
        if b.windows(2).all(|w| w[0] <= w[1]) {
            return 0;
        }
        if n == 2 {
            return -1;
        }
        let mn = *b.iter().min().unwrap();
        let mx = *b.iter().max().unwrap();
        if b[0] == mn || b[n - 1] == mx {
            return 1;
        }
        if b[1..n - 1].iter().any(|&c| c == mn || c == mx) {
            return 2;
        }
        3
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3863](https://leetcode.cn/problems/minimum-operations-to-sort-a-string/description/) · [LeetCode #3863](https://leetcode.com/problems/minimum-operations-to-sort-a-string/description/)。
