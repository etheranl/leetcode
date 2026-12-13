# [1405. 最长快乐字符串 (Longest Happy String)](https://leetcode.cn/problems/longest-happy-string/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`字符串`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/longest-happy-string/description/) · [LeetCode 英文题面](https://leetcode.com/problems/longest-happy-string/description/) | 源码：[JavaScript](./1405%20Longest%20Happy%20String.js) · [Go](./1405%20Longest%20Happy%20String.go) · [Rust](./1405%20Longest%20Happy%20String.rs)

## 题目描述

<p>如果字符串中不含有任何 <code>&#39;aaa&#39;</code>，<code>&#39;bbb&#39;</code> 或 <code>&#39;ccc&#39;</code> 这样的字符串作为子串，那么该字符串就是一个「快乐字符串」。</p>

<p>给你三个整数 <code>a</code>，<code>b</code> ，<code>c</code>，请你返回 <strong>任意一个</strong> 满足下列全部条件的字符串 <code>s</code>：</p>

<ul>
	<li><code>s</code> 是一个尽可能长的快乐字符串。</li>
	<li><code>s</code> 中 <strong>最多</strong> 有<code>a</code> 个字母 <code>&#39;a&#39;</code>、<code>b</code>&nbsp;个字母 <code>&#39;b&#39;</code>、<code>c</code> 个字母 <code>&#39;c&#39;</code> 。</li>
	<li><code>s </code>中只含有 <code>&#39;a&#39;</code>、<code>&#39;b&#39;</code> 、<code>&#39;c&#39;</code> 三种字母。</li>
</ul>

<p>如果不存在这样的字符串 <code>s</code> ，请返回一个空字符串 <code>&quot;&quot;</code>。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>a = 1, b = 1, c = 7
<strong>输出：</strong>&quot;ccaccbcc&quot;
<strong>解释：</strong>&quot;ccbccacc&quot; 也是一种正确答案。
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>a = 2, b = 2, c = 1
<strong>输出：</strong>&quot;aabbc&quot;
</pre>

<p><strong>示例 3：</strong></p>

<pre><strong>输入：</strong>a = 7, b = 1, c = 0
<strong>输出：</strong>&quot;aabaa&quot;
<strong>解释：</strong>这是该测试用例的唯一正确答案。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>0 &lt;= a, b, c &lt;= 100</code></li>
	<li><code>a + b + c &gt; 0</code></li>
</ul>

## 解题思路（中文）

### 方法一：贪心 + 优先队列

> **思考**
>
> $a+b+c\le 300$，搜索所有合法串可以做，但最优解具有明确的局部规则：应尽量使用剩余次数最多的字母，同时禁止连续三个相同字符。
>
> 若当前结尾已是两个相同字母，则必须改用次多的字母打断。用大根堆按剩余次数取顶，不合法时改取堆中下一个，用完再将剩余次数压回。
>
> 当无法再放入任何字母而不破坏约束时停止，得到的即最长快乐字符串。

贪心，优先选择剩余最多的字符，通过优先队列或排序，确保每次选到的字符都是剩余最多的（为了避免出现连续 3 个一样的字符，一些情况需要选择剩余第二多的字符）。

## Solution Explanation (English)

### Solution 1: Greedy + Priority Queue

> **Thinking**
>
> $a+b+c\le 300$ would allow search, but the optimum follows a local rule: always spend the letter that remains most often, without three identical characters in a row.
>
> If the last two characters are already that letter, take the second-most instead. A max-heap by remaining count implements this: pop, append if legal, otherwise pop the next, then push leftovers back.
>
> Stop when no letter can be appended, which yields the longest happy string.

The greedy strategy is to prioritize the selection of characters with the most remaining occurrences. By using a priority queue or sorting, we ensure that the character selected each time is the one with the most remaining occurrences (to avoid having three consecutive identical characters, in some cases, we need to select the character with the second most remaining occurrences).

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 a、b、c 的可用次数"]) --> A["构建含字符与剩余次数的计数数组"]
    A --> B["按剩余次数降序排列（大根堆取顶）"]
    B --> C{"最多字符在末尾已连出现两次?"}
    C -->|"是"| D["改选剩余次数次多的可用字符"]
    C -->|"否"| E["选用剩余次数最多的可用字符"]
    D --> F{"本轮成功追加字符?"}
    E --> F
    F -->|"是"| G["扣减对应次数并追加到结果"]
    G --> B
    F -->|"否"| Z(["拼接返回最长快乐字符串"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1405 Longest Happy String.js](./1405%20Longest%20Happy%20String.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/longest-happy-string/description/
 */

/**
 * @param {number} a
 * @param {number} b
 * @param {number} c
 * @return {string}
 */
var longestDiverseString = function(a, b, c) {
  const counts = [
    { char: 'a', count: a },
    { char: 'b', count: b },
    { char: 'c', count: c }
  ];
  const result = [];

  while (true) {
    counts.sort((x, y) => y.count - x.count);

    let added = false;
    for (let i = 0; i < 3; i++) {
      const { char, count } = counts[i];
      if (count === 0) continue;

      const total = result.length;
      if (total >= 2 && result[total - 1] === char && result[total - 2] === char) {
        continue;
      }

      result.push(char);
      counts[i].count--;
      added = true;
      break;
    }

    if (!added) break;
  }

  return result.join('');
};
```

### Go

> 源码：[1405 Longest Happy String.go](./1405%20Longest%20Happy%20String.go)

```go
// @desc see:https://leetcode.com/problems/longest-happy-string/description/

type pair struct {
	c   byte
	num int
}

type hp []pair

func (a hp) Len() int           { return len(a) }
func (a hp) Swap(i, j int)      { a[i], a[j] = a[j], a[i] }
func (a hp) Less(i, j int) bool { return a[i].num > a[j].num }
func (a *hp) Push(x any)        { *a = append(*a, x.(pair)) }
func (a *hp) Pop() any          { l := len(*a); t := (*a)[l-1]; *a = (*a)[:l-1]; return t }

func longestDiverseString(a int, b int, c int) string {
	var h hp
	if a > 0 {
		heap.Push(&h, pair{'a', a})
	}
	if b > 0 {
		heap.Push(&h, pair{'b', b})
	}
	if c > 0 {
		heap.Push(&h, pair{'c', c})
	}

	var ans []byte
	for len(h) > 0 {
		cur := heap.Pop(&h).(pair)
		if len(ans) >= 2 && ans[len(ans)-1] == cur.c && ans[len(ans)-2] == cur.c {
			if len(h) == 0 {
				break
			}
			next := heap.Pop(&h).(pair)
			ans = append(ans, next.c)
			if next.num > 1 {
				next.num--
				heap.Push(&h, next)
			}
			heap.Push(&h, cur)
		} else {
			ans = append(ans, cur.c)
			if cur.num > 1 {
				cur.num--
				heap.Push(&h, cur)
			}
		}
	}

	return string(ans)
}
```

### Rust

> 源码：[1405 Longest Happy String.rs](./1405%20Longest%20Happy%20String.rs)

```rust
// @desc see:https://leetcode.com/problems/longest-happy-string/description/

use std::mem;

impl Solution {
    fn sort(lhs: &mut (u16, u8), rhs: &mut (u16, u8)) -> bool {
        let needs_swap = rhs.0 > lhs.0;

        if needs_swap {
            mem::swap(lhs, rhs);
        }

        needs_swap
    }

    pub fn longest_diverse_string(a: i32, b: i32, c: i32) -> String {
        let mut primary = (a as _, b'a');
        let mut secondary = (b as _, b'b');
        let mut tertiary = (c as _, b'c');

        Self::sort(&mut primary, &mut secondary);

        if Self::sort(&mut secondary, &mut tertiary) {
            Self::sort(&mut primary, &mut secondary);
        }

        primary.0 = primary.0.min((secondary.0 + tertiary.0 + 1) * 2);

        let mut result =
            String::with_capacity(usize::from(primary.0) + usize::from(secondary.0) + usize::from(tertiary.0));

        let mut prev_1 = 0;
        let mut prev_2 = 0;

        loop {
            if prev_1 == prev_2 && primary.1 == prev_2 {
                result.push(char::from(secondary.1));

                secondary.0 -= 1;
                prev_1 = prev_2;
                prev_2 = secondary.1;

                Self::sort(&mut secondary, &mut tertiary);
            } else {
                result.push(char::from(primary.1));

                primary.0 -= 1;
                prev_1 = prev_2;
                prev_2 = primary.1;

                if Self::sort(&mut primary, &mut secondary) {
                    Self::sort(&mut secondary, &mut tertiary);
                } else if primary.0 == 0 {
                    break;
                }
            }
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1405](https://leetcode.cn/problems/longest-happy-string/description/) · [LeetCode #1405](https://leetcode.com/problems/longest-happy-string/description/)。
