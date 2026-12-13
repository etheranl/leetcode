# [3081. 替换字符串中的问号使分数最小 (Replace Question Marks in String to Minimize Its Value)](https://leetcode.cn/problems/replace-question-marks-in-string-to-minimize-its-value/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`哈希表`、`字符串`、`计数`、`排序`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/replace-question-marks-in-string-to-minimize-its-value/description/) · [LeetCode 英文题面](https://leetcode.com/problems/replace-question-marks-in-string-to-minimize-its-value/description/) | 源码：[JavaScript](./3081%20Replace%20Question%20Marks%20in%20String%20to%20Minimize%20Its%20Value.js) · [Go](./3081%20Replace%20Question%20Marks%20in%20String%20to%20Minimize%20Its%20Value.go) · [Rust](./3081%20Replace%20Question%20Marks%20in%20String%20to%20Minimize%20Its%20Value.rs)

## 题目描述

<p>给你一个字符串&nbsp;<code>s</code>&nbsp;。<code>s[i]</code>&nbsp;要么是小写英文字母，要么是问号&nbsp;<code>'?'</code>&nbsp;。</p>

<p>对于长度为 <code>m</code>&nbsp;且 <strong>只</strong>&nbsp;含有小写英文字母的字符串 <code>t</code>&nbsp;，我们定义函数&nbsp;<code>cost(i)</code>&nbsp;为下标 <code>i</code>&nbsp;之前（也就是范围 <code>[0, i - 1]</code>&nbsp;中）出现过与&nbsp;<code>t[i]</code>&nbsp;<strong>相同</strong>&nbsp;字符出现的次数。</p>

<p>字符串 <code>t</code>&nbsp;的&nbsp;<strong>分数</strong>&nbsp;为所有下标&nbsp;<code>i</code>&nbsp;的&nbsp;<code>cost(i)</code>&nbsp;之 <strong>和</strong>&nbsp;。</p>

<p>比方说，字符串&nbsp;<code>t = "aab"</code>&nbsp;：</p>

<ul>
	<li><code>cost(0) = 0</code></li>
	<li><code>cost(1) = 1</code></li>
	<li><code>cost(2) = 0</code></li>
	<li>所以，字符串&nbsp;<code>"aab"</code>&nbsp;的分数为&nbsp;<code>0 + 1 + 0 = 1</code>&nbsp;。</li>
</ul>

<p>你的任务是用小写英文字母&nbsp;<strong>替换</strong> <code>s</code>&nbsp;中 <strong>所有</strong> 问号，使 <code>s</code>&nbsp;的 <strong>分数</strong><strong>最小&nbsp;</strong>。</p>

<p>请你返回替换所有问号<em>&nbsp;</em><code>'?'</code>&nbsp;之后且分数最小的字符串。如果有多个字符串的&nbsp;<strong>分数最小</strong>&nbsp;，那么返回字典序最小的一个。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block" style="border-color: var(--border-tertiary); border-left-width: 2px; color: var(--text-secondary); font-size: .875rem; margin-bottom: 1rem; margin-top: 1rem; overflow: visible; padding-left: 1rem;">
<p><strong>输入：</strong><span class="example-io" style="font-family: Menlo,sans-serif; font-size: 0.85rem;">s = "???" </span></p>

<p><strong>输出：</strong>&nbsp;<span class="example-io" style="font-family: Menlo,sans-serif; font-size: 0.85rem;">"abc" </span></p>

<p><strong>解释：</strong>这个例子中，我们将 <code>s</code>&nbsp;中的问号&nbsp;<code>'?'</code>&nbsp;替换得到&nbsp;<code>"abc"</code>&nbsp;。</p>

<p>对于字符串&nbsp;<code>"abc"</code>&nbsp;，<code>cost(0) = 0</code>&nbsp;，<code>cost(1) = 0</code>&nbsp;和&nbsp;<code>cost(2) = 0</code>&nbsp;。</p>

<p><code>"abc"</code>&nbsp;的分数为&nbsp;<code>0</code>&nbsp;。</p>

<p>其他修改 <code>s</code>&nbsp;得到分数 <code>0</code>&nbsp;的字符串为&nbsp;<code>"cba"</code>&nbsp;，<code>"abz"</code>&nbsp;和&nbsp;<code>"hey"</code>&nbsp;。</p>

<p>这些字符串中，我们返回字典序最小的。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block" style="border-color: var(--border-tertiary); border-left-width: 2px; color: var(--text-secondary); font-size: .875rem; margin-bottom: 1rem; margin-top: 1rem; overflow: visible; padding-left: 1rem;">
<p><strong>输入：</strong> <span class="example-io" style="font-family: Menlo,sans-serif; font-size: 0.85rem;">s = "a?a?"</span></p>

<p><strong>输出：</strong> <span class="example-io" style="font-family: Menlo,sans-serif; font-size: 0.85rem;">"abac"</span></p>

<p><strong>解释：</strong>这个例子中，我们将&nbsp;<code>s</code>&nbsp;中的问号&nbsp;<code>'?'</code>&nbsp;替换得到&nbsp;<code>"abac"</code>&nbsp;。</p>

<p>对于字符串&nbsp;<code>"abac"</code>&nbsp;，<code>cost(0) = 0</code>&nbsp;，<code>cost(1) = 0</code>&nbsp;，<code>cost(2) = 1</code>&nbsp;和&nbsp;<code>cost(3) = 0</code>&nbsp;。</p>

<p><code>"abac"</code>&nbsp;的分数为&nbsp;<code>1</code>&nbsp;。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 10<sup>5</sup></code></li>
	<li><code>s[i]</code>&nbsp;要么是小写英文字母，要么是&nbsp;<code>'?'</code> 。</li>
</ul>

## 解题思路（中文）

### 方法一：贪心 + 优先队列

> **思考**
>
> 把 `?` 换成小写字母，使 $\sum \textit{freq}(\textit{freq}-1)/2$ 最小，且结果字典序尽量小。 $n \le 10^5$。
>
> 该平方和在频次越均衡时越小，因此每次应把一个 `?` 给当前出现次数最少的字母。得到的字母多重集再按字典序填回 `?` 的位置。
>
> 小根堆维护 $26$ 个 $(\textit{cnt},c)$，弹出写入列表后排序，再按原串顺序替换问号。

根据题目，我们可以发现，如果一个字母 $c$ 出现的次数为 $v$，那么它对答案贡献的分数为 $1 + 2 + \cdots + (v - 1) = \frac{v \times (v - 1)}{2}$。为了使得答案尽可能小，我们应该尽量替换问号为那些出现次数较少的字母。

因此，我们可以使用优先队列（小根堆）来维护每个字母的出现次数，每次取出出现次数最少的字母，将其记录到数组 $t$ 中，然后将其出现次数加一，再放回优先队列中。最后，我们将数组 $t$ 排序，然后遍历字符串 $s$，将每个问号依次替换为数组 $t$ 中的字母即可。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 为字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1: Greedy + Priority Queue

> **Thinking**
>
> Question marks become lowercase letters to minimize $\sum \textit{freq}(\textit{freq}-1)/2$, then the lexicographically smallest such string. $n \le 10^5$.
>
> The quadratic cost is smallest when frequencies are balanced, so each `?` should go to a currently rarest letter. The resulting multiset is written back into the `?` slots in sorted order.
>
> A min-heap of $26$ pairs $(\textit{cnt},c)$ yields the multiset; we sort it and replace question marks from left to right.

According to the problem, we can find that if a letter $c$ appears $v$ times, then the score it contributes to the answer is $1 + 2 + \cdots + (v - 1) = \frac{v \times (v - 1)}{2}$. To make the answer as small as possible, we should replace the question marks with those letters that appear less frequently.

Therefore, we can use a priority queue to maintain the occurrence times of each letter, take out the letter with the least occurrence times each time, record it in the array $t$, then increase its occurrence times by one, and put it back into the priority queue. Finally, we sort the array $t$, and then traverse the string $s$, replacing each question mark with the letters in the array $t$ in turn.

The time complexity is $O(n \log n)$, and the space complexity is $O(n)$, where $n$ is the length of the string $s$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s"]) --> A["统计字母频次 cnt 与问号数 q"]
    A --> B["26 个字母及频次入小根堆"]
    B --> C{"问号数 q 大于 0?"}
    C -->|"是"| D["弹出堆顶最小频次字母并加 1 后入堆"]
    D --> E["记录分配计数 addCnt 并令 q 减 1"]
    E --> C
    C -->|"否"| F["按 a 到 z 顺序将 addCnt 填入问号位"]
    F --> Z(["返回字典序最小结果"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3081 Replace Question Marks in String to Minimize Its Value.js](./3081%20Replace%20Question%20Marks%20in%20String%20to%20Minimize%20Its%20Value.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/replace-question-marks-in-string-to-minimize-its-value/description/
 */

/**
 * @param {string} s
 * @return {string}
 */
var minimizeStringValue = function(s) {
  const cnt = new Int32Array(26);
  let qCount = 0;
  for (let i = 0; i < s.length; i++) {
    const code = s.charCodeAt(i);
    if (code === 63) {
      qCount++;
    } else {
      cnt[code - 97]++;
    }
  }

  const addCnt = new Int32Array(26);
  for (let q = 0; q < qCount; q++) {
    let best = 0;
    for (let c = 1; c < 26; c++) {
      if (cnt[c] < cnt[best]) best = c;
    }
    cnt[best]++;
    addCnt[best]++;
  }

  const res = new Array(s.length);
  let p = 0;
  for (let i = 0; i < s.length; i++) {
    if (s.charCodeAt(i) === 63) {
      while (addCnt[p] === 0) p++;
      addCnt[p]--;
      res[i] = String.fromCharCode(97 + p);
    } else {
      res[i] = s[i];
    }
  }
  return res.join('');
};
```

### Go

> 源码：[3081 Replace Question Marks in String to Minimize Its Value.go](./3081%20Replace%20Question%20Marks%20in%20String%20to%20Minimize%20Its%20Value.go)

```go
// @desc see:https://leetcode.com/problems/replace-question-marks-in-string-to-minimize-its-value/description/

func minimizeStringValue(s string) string {
	cnt := [26]int{}
	k := 0
	for _, c := range s {
		if c == '?' {
			k++
		} else {
			cnt[c-'a']++
		}
	}
	pq := hp{}
	for i, c := range cnt {
		heap.Push(&pq, pair{c, i})
	}
	t := make([]int, k)
	for i := 0; i < k; i++ {
		p := heap.Pop(&pq).(pair)
		t[i] = p.c
		p.v++
		heap.Push(&pq, p)
	}
	sort.Ints(t)
	cs := []byte(s)
	j := 0
	for i, c := range cs {
		if c == '?' {
			cs[i] = byte(t[j] + 'a')
			j++
		}
	}
	return string(cs)
}

type pair struct{ v, c int }
type hp []pair

func (h hp) Len() int           { return len(h) }
func (h hp) Less(i, j int) bool { return h[i].v < h[j].v || h[i].v == h[j].v && h[i].c < h[j].c }
func (h hp) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }
func (h *hp) Push(v any)        { *h = append(*h, v.(pair)) }
func (h *hp) Pop() any          { a := *h; v := a[len(a)-1]; *h = a[:len(a)-1]; return v }
```

### Rust

> 源码：[3081 Replace Question Marks in String to Minimize Its Value.rs](./3081%20Replace%20Question%20Marks%20in%20String%20to%20Minimize%20Its%20Value.rs)

```rust
// @desc see:https://leetcode.com/problems/replace-question-marks-in-string-to-minimize-its-value/description/

impl Solution {
    pub fn minimize_string_value(s: String) -> String {
        let mut counts = [0_u32; 26];
        let mut extra = 0;

        for c in s.bytes() {
            *counts
                .get_mut(usize::from(c).wrapping_sub(usize::from(b'a')))
                .unwrap_or(&mut extra) += 1;
        }

        let mut counts_sorted = counts.each_mut();

        counts_sorted.sort_unstable();

        let mut sum = 0;
        let mut i = 0;

        for &&mut height in &counts_sorted {
            if extra < height * i - sum {
                break;
            }

            sum += height;
            i += 1;
        }

        counts_sorted[..i as usize].sort_unstable_by_key(|x| &raw const **x);

        let available = sum + extra;
        let height_2 = available / i;
        let width_1 = available % i;
        let height_1 = height_2 + 1;

        counts_sorted[..width_1 as usize]
            .iter_mut()
            .for_each(|x| **x = height_1 - **x);

        counts_sorted[width_1 as usize..i as usize]
            .iter_mut()
            .for_each(|x| **x = height_2 - **x);

        counts_sorted[i as usize..].iter_mut().for_each(|x| **x = 0);

        let mut result = s.into_bytes();
        let mut iter = 0;

        for c in &mut result {
            if *c == b'?' {
                loop {
                    let count = &mut counts[iter];

                    if *count == 0 {
                        iter += 1;
                    } else {
                        *count -= 1;

                        break;
                    }
                }

                *c = b'a' + iter as u8;
            }
        }

        String::from_utf8(result).unwrap()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3081](https://leetcode.cn/problems/replace-question-marks-in-string-to-minimize-its-value/description/) · [LeetCode #3081](https://leetcode.com/problems/replace-question-marks-in-string-to-minimize-its-value/description/)。
