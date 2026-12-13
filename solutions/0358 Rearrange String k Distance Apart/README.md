# [358. K 距离间隔重排字符串 (Rearrange String k Distance Apart) 🔒](https://leetcode.cn/problems/rearrange-string-k-distance-apart/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`贪心`、`哈希表`、`字符串`、`计数`、`排序`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/rearrange-string-k-distance-apart/description/) · [LeetCode 英文题面](https://leetcode.com/problems/rearrange-string-k-distance-apart/description/) | 源码：[JavaScript](./358%20Rearrange%20String%20k%20Distance%20Apart.js) · [Go](./358%20Rearrange%20String%20k%20Distance%20Apart.go) · [Rust](./358%20Rearrange%20String%20k%20Distance%20Apart.rs)

## 题目描述

<p>给你一个非空的字符串&nbsp;<code>s</code>&nbsp;和一个整数&nbsp;<code>k</code>&nbsp;，你要将这个字符串&nbsp;<code>s</code>&nbsp;中的字母进行重新排列，使得重排后的字符串中相同字母的位置间隔距离 <strong>至少</strong> 为&nbsp;<code>k</code>&nbsp;。如果无法做到，请返回一个空字符串&nbsp;<code>""</code>。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入: </strong>s = "aabbcc", k = 3
<strong>输出: </strong>"abcabc" 
<strong>解释: </strong>相同的字母在新的字符串中间隔至少 3 个单位距离。
</pre>

<p><strong>示例 2:</strong></p>

<pre>
<strong>输入: </strong>s = "aaabc", k = 3
<strong>输出: </strong>"" 
<strong>解释:</strong> 没有办法找到可能的重排结果。
</pre>

<p><strong>示例&nbsp;3:</strong></p>

<pre>
<strong>输入: </strong>s = "aaadbbcc", k = 2
<strong>输出: </strong>"abacabcd"
<strong>解释:</strong> 相同的字母在新的字符串中间隔至少 2 个单位距离。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 3 * 10<sup>5</sup></code></li>
	<li><code>s</code>&nbsp;仅由小写英文字母组成</li>
	<li><code>0 &lt;= k &lt;= s.length</code></li>
</ul>

## 解题思路（中文）

### 方法一：贪心 + 哈希表 + 优先队列（大根堆）

> **思考**
>
> 重排使相同字母间距至少为 $k$。若间隔不够则无解。应优先消耗频次高的字母，并用冷却队列保证间距。
>
> 大根堆按剩余次数取字母，写入后再放入长度为 $k$ 的冷却队列；队满则把仍有剩余的字母压回堆。若堆空而字符串未写完，说明冷却无法排开，返回空串。

我们用一个哈希表或数组 $\textit{cnt}$ 来统计字符串中每个字母出现的次数，然后用一个大根堆 $pq$ 来存储每个字母及其出现次数。堆中的每个元素是一个二元组 $(v, c)$，其中 $v$ 和 $c$ 分别表示字母出现的次数和字母本身。

在重排字符串时，我们每次从堆顶弹出一个元素 $(v, c)$，将字母 $c$ 添加到结果字符串中，并将 $(v-1, c)$ 放入一个队列 $q$ 中。当队列 $q$ 的长度达到 $k$ 及以上时，弹出队首元素，若此时 $v$ 大于 $0$，则将队首元素重新放入堆中。重复该过程，直到堆为空。

最后，我们判断结果字符串的长度是否与原字符串相等，若相等则返回结果字符串，否则返回空串。

时间复杂度 $O(n \log n)$，空间复杂度 $O(|\Sigma|)$。其中 $n$ 是字符串的长度，而 $|\Sigma|$ 是字符集的大小，本题中 $|\Sigma| = 26$。

相似题目：

- [767. 重构字符串](https://github.com/doocs/leetcode/blob/main/solution/0700-0799/0767.Reorganize%20String/README.md)

## Solution Explanation (English)

### Solution 1: Greedy + Hash Table + Priority Queue (Max Heap)

> **Thinking**
>
> Rearrange so equal letters are at least $k$ apart; if impossible, return empty. Spend frequent letters first and cool them in a queue.
>
> A max-heap pops a letter, appends it, and enqueues it for $k$ steps; when the queue is full, leftover counts return to the heap. If the heap empties before the string is finished, no layout exists.

We use a hash table or array $\textit{cnt}$ to count the occurrences of each character in the string. Then, we use a max heap $pq$ to store each character and its count. Each element in the heap is a tuple $(v, c)$, where $v$ is the count and $c$ is the character.

When rearranging the string, we repeatedly pop the top element $(v, c)$ from the heap, add character $c$ to the result string, and push $(v-1, c)$ into a queue $q$. When the length of the queue $q$ reaches $k$ or more, we pop the front element; if its $v$ is greater than $0$, we push it back into the heap. Repeat this process until the heap is empty.

Finally, we check whether the length of the result string equals the original string. If so, we return the result string; otherwise, we return an empty string.

The time complexity is $O(n \log n)$, and the space complexity is $O(|\Sigma|)$, where $n$ is the length of the string, and $|\Sigma|$ is the size of the character set, which is $26$ in this problem.

Related problems:

- [767. Reorganize String](https://github.com/doocs/leetcode/blob/main/solution/0700-0799/0767.Reorganize%20String/README.md)

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s 与间距 k"]) --> A["统计字母频次并将非零项压入大根堆"]
    A --> B["初始化结果串与长度 k 的冷却队列"]
    B --> C{"大根堆是否非空?"}
    C -->|"是"| D["弹出最高频字母追加到结果并入冷却队列"]
    D --> E{"冷却队列长度达到 k?"}
    E -->|"是"| F["队首弹出，若剩余频次大于 0 则放回堆"]
    E -->|"否"| C
    F --> C
    C -->|"否"| Z(["长度等于 s.length 返回结果否则返回空串"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[358 Rearrange String k Distance Apart.js](./358%20Rearrange%20String%20k%20Distance%20Apart.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/rearrange-string-k-distance-apart/description/
 */

/**
 * @param {string} s
 * @param {number} k
 * @return {string}
 */
var rearrangeString = function(s, k) {
  if (k <= 1) return s;

  const charCount = new Array(26).fill(0);
  for (const char of s) {
    charCount[char.charCodeAt(0) - 97]++;
  }

  const maxHeap = [];
  for (let i = 0; i < 26; i++) {
    if (charCount[i] > 0) {
      maxHeap.push([charCount[i], String.fromCharCode(i + 97)]);
    }
  }
  maxHeap.sort((a, b) => b[0] - a[0]);

  const maxFreq = maxHeap[0] ? maxHeap[0][0] : 0;
  if (maxFreq > Math.ceil(s.length / k)) return '';

  const result = new Array(s.length).fill('');
  let index = 0;

  while (maxHeap.length) {
    const temp = [];
    for (let i = 0; i < k && maxHeap.length; i++) {
      const [count, char] = maxHeap.shift();
      while (index < s.length && result[index] !== '') {
        index++;
      }
      if (index >= s.length) index = 0;
      result[index] = char;
      index++;
      if (count > 1) temp.push([count - 1, char]);
    }

    temp.sort((a, b) => b[0] - a[0]);
    maxHeap.push(...temp);
    maxHeap.sort((a, b) => b[0] - a[0]);
  }

  for (let i = 0; i <= s.length - k; i++) {
    const seen = new Set();
    for (let j = i; j < i + k; j++) {
      if (seen.has(result[j])) return '';
      seen.add(result[j]);
    }
  }

  return result.join('');
};
```

### Go

> 源码：[358 Rearrange String k Distance Apart.go](./358%20Rearrange%20String%20k%20Distance%20Apart.go)

```go
// @desc see:https://leetcode.com/problems/rearrange-string-k-distance-apart/description/

func rearrangeString(s string, k int) string {
	cnt := [26]int{}
	for _, c := range s {
		cnt[c-'a']++
	}
	pq := priorityqueue.NewWith(func(a, b any) int {
		x := a.([2]int)
		y := b.([2]int)
		return y[0] - x[0]
	})

	for i := 0; i < 26; i++ {
		if cnt[i] > 0 {
			pq.Enqueue([2]int{cnt[i], i})
		}
	}

	var q [][2]int
	var ans strings.Builder

	for pq.Size() > 0 {
		p, _ := pq.Dequeue()
		pair := p.([2]int)
		pair[0]--
		ans.WriteByte(byte('a' + pair[1]))
		q = append(q, pair)

		if len(q) >= k {
			front := q[0]
			q = q[1:]
			if front[0] > 0 {
				pq.Enqueue(front)
			}
		}
	}

	if ans.Len() < len(s) {
		return ""
	}
	return ans.String()
}
```

### Rust

> 源码：[358 Rearrange String k Distance Apart.rs](./358%20Rearrange%20String%20k%20Distance%20Apart.rs)

```rust
// @desc see:https://leetcode.com/problems/rearrange-string-k-distance-apart/description/

use std::cmp::Reverse;
use std::collections::BinaryHeap;
use std::collections::VecDeque;

impl Solution {
    pub fn rearrange_string(s: String, k: i32) -> String {
        let mut count = vec![0; 26];
        let k = k as usize;
        let mut queue: BinaryHeap<(usize, Reverse<char>)> = BinaryHeap::new();
        let mut waiting: VecDeque<(usize, char)> = VecDeque::new();
        let mut index = vec![0; 26];
        for b in s.bytes() {
            count[(b - b'a') as usize] += 1;
        }

        for i in 0..26 {
            if count[i] > 0 {
                queue.push((count[i], Reverse((b'a' + i as u8) as char)));
            }
        }

        let mut res = "".to_string();
        while !queue.is_empty() {
            let mut found = false;
            while let Some((count, Reverse(c))) = queue.pop() {
                if index[(c as u8 - b'a') as usize] > res.len() {
                    waiting.push_back((count, c));
                } else {
                    found = true;
                    index[(c as u8 - b'a') as usize] = res.len() + k;
                    res.push((c) as char);
                    if count - 1 > 0 {
                        waiting.push_back((count - 1, c));
                    }
                    break;
                }
            }
            if !found {
                return "".to_string();
            }
            while let Some((count, c)) = waiting.pop_front() {
                queue.push((count, Reverse(c)));
            }
        }
        res
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #358](https://leetcode.cn/problems/rearrange-string-k-distance-apart/description/) · [LeetCode #358](https://leetcode.com/problems/rearrange-string-k-distance-apart/description/)。
