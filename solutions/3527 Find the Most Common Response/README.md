# [3527. 找到最常见的回答 (Find the Most Common Response)](https://leetcode.cn/problems/find-the-most-common-response/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`字符串`、`计数`
>
> [力扣中文题面](https://leetcode.cn/problems/find-the-most-common-response/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-the-most-common-response/description/) | 源码：[JavaScript](./3527%20Find%20the%20Most%20Common%20Response.js) · [Go](./3527%20Find%20the%20Most%20Common%20Response.go) · [Rust](./3527%20Find%20the%20Most%20Common%20Response.rs)

## 题目描述

<p>给你一个二维字符串数组 <code>responses</code>，其中每个 <code>responses[i]</code> 是一个字符串数组，表示第 <code>i</code>&nbsp;天调查的回答结果。</p>

<p>请返回在对每个 <code>responses[i]</code> 中的回答&nbsp;<strong>去重</strong> 后，所有天数中&nbsp;<strong>最常见&nbsp;</strong>的回答。如果有多个回答出现频率相同，则返回&nbsp;<strong><span data-keyword="lexicographically-smaller-string">字典序最小</span>&nbsp;</strong>的那个回答。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">responses = [["good","ok","good","ok"],["ok","bad","good","ok","ok"],["good"],["bad"]]</span></p>

<p><strong>输出：</strong> <span class="example-io">"good"</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>每个列表去重后，得到&nbsp;<code>responses = [["good", "ok"], ["ok", "bad", "good"], ["good"], ["bad"]]</code>。</li>
	<li><code>"good"</code> 出现了 3 次，<code>"ok"</code> 出现了 2 次，<code>"bad"</code> 也出现了 2 次。</li>
	<li>返回 <code>"good"</code>，因为它出现的频率最高。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">responses = [["good","ok","good"],["ok","bad"],["bad","notsure"],["great","good"]]</span></p>

<p><strong>输出：</strong> <span class="example-io">"bad"</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>每个列表去重后，<code>responses = [["good", "ok"], ["ok", "bad"], ["bad", "notsure"], ["great", "good"]]</code>。</li>
	<li><code>"bad"</code>、<code>"good"</code> 和 <code>"ok"</code> 都出现了 2 次。</li>
	<li>返回 <code>"bad"</code>，因为它在这些最高频率的词中字典序最小。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= responses.length &lt;= 1000</code></li>
	<li><code>1 &lt;= responses[i].length &lt;= 1000</code></li>
	<li><code>1 &lt;= responses[i][j].length &lt;= 10</code></li>
	<li><code>responses[i][j]</code> 仅由小写英文字母组成</li>
</ul>

## 解题思路（中文）

### 方法一：哈希表

> **思考**
>
> 同一天的重复回答只计一次，跨天统计出现次数，再取次数最大且字典序最小者。
>
> 对每天先用集合去重，再用哈希表累加；最后一遍扫描比较次数与字典序。总长度线性。

我们可以用一个哈希表 $\textit{cnt}$ 来统计每个回答的出现次数。对于每一天的回答，我们先去重，然后将每个回答加入哈希表中，更新其出现次数。

最后，我们遍历哈希表，找到出现次数最多的回答。如果有多个回答出现次数相同，则返回字典序最小的那个回答。

时间复杂度 $O(L)$，空间复杂度 $O(L)$。其中 $L$ 是所有回答的总长度。

## Solution Explanation (English)

### Solution 1: Hash Table

> **Thinking**
>
> Duplicate answers on the same day count once. Across days we want the most frequent remaining string, breaking ties lexicographically.
>
> Deduplicate each day with a set, accumulate in a hash map, then scan for the best count and string. The work is linear in the total length.

We can use a hash table $\textit{cnt}$ to count the occurrences of each response. For the responses of each day, we first remove duplicates, then add each response to the hash table and update its count.

Finally, we iterate through the hash table to find the response with the highest count. If there are multiple responses with the same count, we return the lexicographically smallest one.

The time complexity is $O(L)$, and the space complexity is $O(L)$, where $L$ is the total length of all responses.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入多天回答列表 responses"]) --> A["遍历每一天并使用集合 Set 去重"]
    A --> B["将去重后的回答累加到全局哈希表 cnt"]
    B --> C["遍历哈希表比较频次与字典序"]
    C --> D["保留出现最多且字典序最小的回答"]
    D --> Z(["返回最常见回答"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3527 Find the Most Common Response.js](./3527%20Find%20the%20Most%20Common%20Response.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-the-most-common-response/description/
 */

/**
 * @param {string[][]} responses
 * @return {string}
 */
function findCommonResponse(responses) {
    const cnt = new Map();
    for (const ws of responses){
        const s = new Set();
        for (const w of ws){
            if (!s.has(w)) {
                s.add(w);
                cnt.set(w, (cnt.get(w) ?? 0) + 1);
            }
        }
    }
    let ans = responses[0][0];
    for (const [w, v] of cnt){
        const best = cnt.get(ans);
        if (best < v || best === v && w < ans) {
            ans = w;
        }
    }
    return ans;
}
```

### Go

> 源码：[3527 Find the Most Common Response.go](./3527%20Find%20the%20Most%20Common%20Response.go)

```go
// @desc see:https://leetcode.com/problems/find-the-most-common-response/description/

func findCommonResponse(responses [][]string) string {
	cnt := map[string]int{}
	for _, ws := range responses {
		s := map[string]struct{}{}
		for _, w := range ws {
			if _, ok := s[w]; !ok {
				s[w] = struct{}{}
				cnt[w]++
			}
		}
	}
	ans := responses[0][0]
	for w, v := range cnt {
		if cnt[ans] < v || (cnt[ans] == v && w < ans) {
			ans = w
		}
	}
	return ans
}
```

### Rust

> 源码：[3527 Find the Most Common Response.rs](./3527%20Find%20the%20Most%20Common%20Response.rs)

```rust
// @desc see:https://leetcode.com/problems/find-the-most-common-response/description/

use std::collections::hash_map::Entry;
use std::collections::{HashMap, HashSet};
use std::str;

impl Solution {
    fn encode(s: &str) -> u64 {
        let mut result = 0;

        for c in s.bytes() {
            result = (result << 5) | u64::from(c & 31);
        }

        result << (64 - s.len() * 5)
    }

    fn decode(mut v: u64, target: &mut String) {
        while v != 0 {
            target.push(char::from(0b_0110_0000 | (v >> 59) as u8));
            v <<= 5;
        }
    }

    pub fn find_common_response(responses: Vec<Vec<String>>) -> String {
        let mut result = String::new();
        let mut dedup = HashSet::new();
        let mut counts = HashMap::new();

        for response in responses {
            dedup.extend(response.into_iter().map(|s| {
                let target = Self::encode(&s);

                if s.capacity() > result.capacity() {
                    result = s;
                }

                target
            }));

            for value in dedup.drain() {
                match counts.entry(value) {
                    Entry::Occupied(occupied_entry) => *occupied_entry.into_mut() += 1,
                    Entry::Vacant(vacant_entry) => {
                        vacant_entry.insert(1_u32);
                    }
                }
            }
        }

        let encoded = counts
            .into_iter()
            .fold((0, 0), |(result, max_count), (k, v)| {
                if max_count < v {
                    (k, v)
                } else {
                    (if max_count == v { result.min(k) } else { result }, max_count)
                }
            })
            .0;

        result.clear();

        Self::decode(encoded, &mut result);

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3527](https://leetcode.cn/problems/find-the-most-common-response/description/) · [LeetCode #3527](https://leetcode.com/problems/find-the-most-common-response/description/)。
