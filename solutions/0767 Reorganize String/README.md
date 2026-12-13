# [767. 重构字符串 (Reorganize String)](https://leetcode.cn/problems/reorganize-string/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`哈希表`、`字符串`、`计数`、`排序`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/reorganize-string/description/) · [LeetCode 英文题面](https://leetcode.com/problems/reorganize-string/description/) | 源码：[JavaScript](./767%20Reorganize%20String.js) · [Go](./767%20Reorganize%20String.go) · [Rust](./767%20Reorganize%20String.rs)

## 题目描述

<p>给定一个字符串&nbsp;<code>s</code>&nbsp;，检查是否能重新排布其中的字母，使得任意两个相邻字符不相同。</p>

<p>返回<em> <code>s</code>&nbsp;的任意可能的重新排列。若不可行，返回空字符串&nbsp;<code>""</code></em>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong>示例&nbsp;1:</strong></p>

<pre>
<strong>输入:</strong> s = "aab"
<strong>输出:</strong> "aba"
</pre>

<p><strong>示例 2:</strong></p>

<pre>
<strong>输入:</strong> s = "aaab"
<strong>输出:</strong> ""
</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 500</code></li>
	<li><code>s</code> 只包含小写字母</li>
</ul>

## 解题思路（中文）

### 方法一：哈希表

> **思考**
>
> 重排使相邻字符不同。若某字符超过 $\lceil n/2\rceil$ 次则不可能。长度有限，先判断再隔位填充。
>
> 出现最多的字符先放在偶数下标，放满后从下标 $1$ 继续。这样最高频字符被尽量隔开。
>
> 按频次从大到小写入答案数组，越界则改到奇数位。

利用哈希表 cnt 统计字符串 s 中每个字符出现的次数。

若最大的出现次数 mx 大于 `(n + 1) / 2`，说明一定会存在两个相同字符相邻，直接返回 ''。

否则，按字符出现频率从大到小遍历，依次间隔 1 个位置填充字符。若位置大于等于 n，则重置为 1 继续填充。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Rearrange so no two adjacent characters match. If one letter exceeds $\lceil n/2\rceil$, it is impossible.
>
> Place the most frequent letters on even indices first, then restart at index $1$, which separates copies.
>
> Fill from `most_common` into a buffer, wrapping $i$ to $1$ when it passes $n$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s"]) --> A["统计各字符频次并按频次降序排列"]
    A --> B{"最大频次大于 ceil(n/2)?"}
    B -->|"是"| C(["无法隔离相同字符，返回空串"])
    B -->|"否"| D["先填满偶数位下标再从奇数位 1 继续隔位填充"]
    D --> Z(["拼接字符数组并返回重构串"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[767 Reorganize String.js](./767%20Reorganize%20String.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/reorganize-string/description/
 */

/**
 * @param {string} s
 * @return {string}
 */
var reorganizeString = function(s) {
  const charCount = new Map();
  for (const char of s) {
    charCount.set(char, (charCount.get(char) || 0) + 1);
  }

  const maxHeap = [...charCount.entries()]
    .sort((a, b) => b[1] - a[1]);

  if (maxHeap[0][1] > Math.ceil(s.length / 2)) {
    return '';
  }

  const result = [];
  let index = 0;

  while (maxHeap.length) {
    const [char, count] = maxHeap.shift();
    for (let i = 0; i < count; i++) {
      result[index] = char;
      index += 2;
      if (index >= s.length) index = 1;
    }
  }

  return result.join('');
};
```

### Go

> 源码：[767 Reorganize String.go](./767%20Reorganize%20String.go)

```go
// @desc see:https://leetcode.com/problems/reorganize-string/description/

func reorganizeString(s string) string {
	cnt := make([]int, 26)
	for _, c := range s {
		t := c - 'a'
		cnt[t]++
	}
	mx := slices.Max(cnt)
	n := len(s)
	if mx > (n+1)/2 {
		return ""
	}
	m := [][]int{}
	for i, v := range cnt {
		if v > 0 {
			m = append(m, []int{v, i})
		}
	}
	sort.Slice(m, func(i, j int) bool {
		return m[i][0] > m[j][0]
	})
	ans := make([]byte, n)
	k := 0
	for _, e := range m {
		v, i := e[0], e[1]
		for v > 0 {
			ans[k] = byte('a' + i)
			k += 2
			if k >= n {
				k = 1
			}
			v--
		}
	}
	return string(ans)
}
```

### Rust

> 源码：[767 Reorganize String.rs](./767%20Reorganize%20String.rs)

```rust
// @desc see:https://leetcode.com/problems/reorganize-string/description/

use std::collections::{BinaryHeap, HashMap, VecDeque};

impl Solution {
    #[allow(dead_code)]
    pub fn reorganize_string(s: String) -> String {
        let mut map = HashMap::new();
        let mut pq = BinaryHeap::new();
        let mut ret = String::new();
        let mut queue = VecDeque::new();
        let n = s.len();

        // Initialize the HashMap
        for c in s.chars() {
            map.entry(c)
                .and_modify(|e| {
                    *e += 1;
                })
                .or_insert(1);
        }

        // Initialize the binary heap
        for (k, v) in map.iter() {
            if 2 * *v - 1 > n {
                return "".to_string();
            } else {
                pq.push((*v, *k));
            }
        }

        while !pq.is_empty() {
            let (v, k) = pq.pop().unwrap();
            ret.push(k);
            queue.push_back((v - 1, k));
            if queue.len() == 2 {
                let (v, k) = queue.pop_front().unwrap();
                if v != 0 {
                    pq.push((v, k));
                }
            }
        }

        if ret.len() == n {
            ret
        } else {
            "".to_string()
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- 题目来源：[力扣中文 #767](https://leetcode.cn/problems/reorganize-string/description/) · [LeetCode #767](https://leetcode.com/problems/reorganize-string/description/)。
