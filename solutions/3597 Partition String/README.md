# [3597. 分割字符串 (Partition String )](https://leetcode.cn/problems/partition-string/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`字典树`、`哈希表`、`字符串`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/partition-string/description/) · [LeetCode 英文题面](https://leetcode.com/problems/partition-string/description/) | 源码：[JavaScript](./3597%20Partition%20String.js) · [Go](./3597%20Partition%20String.go) · [Rust](./3597%20Partition%20String.rs)

## 题目描述

<p>给你一个字符串 <code>s</code>，按照以下步骤将其分割为 <strong>互不相同的段&nbsp;</strong>：</p>

<ul>
	<li>从下标&nbsp;0 开始构建一个段。</li>
	<li>逐字符扩展当前段，直到该段之前未曾出现过。</li>
	<li>只要当前段是唯一的，就将其加入段列表，标记为已经出现过，并从下一个下标开始构建新的段。</li>
	<li>重复上述步骤，直到处理完整个字符串 <code>s</code>。</li>
</ul>

<p>返回字符串数组 <code>segments</code>，其中 <code>segments[i]</code> 表示创建的第 <code>i</code> 段。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "abbccccd"</span></p>

<p><strong>输出：</strong> <span class="example-io">["a","b","bc","c","cc","d"]</span></p>

<p><strong>解释：</strong></p>

<table style="border: 1px solid black;">
	<tbody>
		<tr>
			<th style="border: 1px solid black;">下标</th>
			<th style="border: 1px solid black;">添加后的段</th>
			<th style="border: 1px solid black;">已经出现过的段</th>
			<th style="border: 1px solid black;">当前段是否已经出现过？</th>
			<th style="border: 1px solid black;">新段</th>
			<th style="border: 1px solid black;">更新后已经出现过的段</th>
		</tr>
		<tr>
			<td style="border: 1px solid black;">0</td>
			<td style="border: 1px solid black;">"a"</td>
			<td style="border: 1px solid black;">[]</td>
			<td style="border: 1px solid black;">否</td>
			<td style="border: 1px solid black;">""</td>
			<td style="border: 1px solid black;">["a"]</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">"b"</td>
			<td style="border: 1px solid black;">["a"]</td>
			<td style="border: 1px solid black;">否</td>
			<td style="border: 1px solid black;">""</td>
			<td style="border: 1px solid black;">["a", "b"]</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;">"b"</td>
			<td style="border: 1px solid black;">["a", "b"]</td>
			<td style="border: 1px solid black;">是</td>
			<td style="border: 1px solid black;">"b"</td>
			<td style="border: 1px solid black;">["a", "b"]</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">3</td>
			<td style="border: 1px solid black;">"bc"</td>
			<td style="border: 1px solid black;">["a", "b"]</td>
			<td style="border: 1px solid black;">否</td>
			<td style="border: 1px solid black;">""</td>
			<td style="border: 1px solid black;">["a", "b", "bc"]</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">4</td>
			<td style="border: 1px solid black;">"c"</td>
			<td style="border: 1px solid black;">["a", "b", "bc"]</td>
			<td style="border: 1px solid black;">否</td>
			<td style="border: 1px solid black;">""</td>
			<td style="border: 1px solid black;">["a", "b", "bc", "c"]</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">5</td>
			<td style="border: 1px solid black;">"c"</td>
			<td style="border: 1px solid black;">["a", "b", "bc", "c"]</td>
			<td style="border: 1px solid black;">是</td>
			<td style="border: 1px solid black;">"c"</td>
			<td style="border: 1px solid black;">["a", "b", "bc", "c"]</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">6</td>
			<td style="border: 1px solid black;">"cc"</td>
			<td style="border: 1px solid black;">["a", "b", "bc", "c"]</td>
			<td style="border: 1px solid black;">否</td>
			<td style="border: 1px solid black;">""</td>
			<td style="border: 1px solid black;">["a", "b", "bc", "c", "cc"]</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">7</td>
			<td style="border: 1px solid black;">"d"</td>
			<td style="border: 1px solid black;">["a", "b", "bc", "c", "cc"]</td>
			<td style="border: 1px solid black;">否</td>
			<td style="border: 1px solid black;">""</td>
			<td style="border: 1px solid black;">["a", "b", "bc", "c", "cc", "d"]</td>
		</tr>
	</tbody>
</table>

<p>因此，最终输出为 <code>["a", "b", "bc", "c", "cc", "d"]</code>。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "aaaa"</span></p>

<p><strong>输出：</strong> <span class="example-io">["a","aa"]</span></p>

<p><strong>解释：</strong></p>

<table style="border: 1px solid black;">
	<tbody>
		<tr>
			<th style="border: 1px solid black;">下标</th>
			<th style="border: 1px solid black;">添加后的段</th>
			<th style="border: 1px solid black;">已经出现过的段</th>
			<th style="border: 1px solid black;">当前段是否已经出现过？</th>
			<th style="border: 1px solid black;">新段</th>
			<th style="border: 1px solid black;">更新后已经出现过的段</th>
		</tr>
		<tr>
			<td style="border: 1px solid black;">0</td>
			<td style="border: 1px solid black;">"a"</td>
			<td style="border: 1px solid black;">[]</td>
			<td style="border: 1px solid black;">否</td>
			<td style="border: 1px solid black;">""</td>
			<td style="border: 1px solid black;">["a"]</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">"a"</td>
			<td style="border: 1px solid black;">["a"]</td>
			<td style="border: 1px solid black;">是</td>
			<td style="border: 1px solid black;">"a"</td>
			<td style="border: 1px solid black;">["a"]</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;">"aa"</td>
			<td style="border: 1px solid black;">["a"]</td>
			<td style="border: 1px solid black;">否</td>
			<td style="border: 1px solid black;">""</td>
			<td style="border: 1px solid black;">["a", "aa"]</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">3</td>
			<td style="border: 1px solid black;">"a"</td>
			<td style="border: 1px solid black;">["a", "aa"]</td>
			<td style="border: 1px solid black;">是</td>
			<td style="border: 1px solid black;">"a"</td>
			<td style="border: 1px solid black;">["a", "aa"]</td>
		</tr>
	</tbody>
</table>

<p>因此，最终输出为 <code>["a", "aa"]</code>。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 10<sup>5</sup></code></li>
	<li><code>s</code> 仅包含小写英文字母。</li>
</ul>

## 解题思路（中文）

### 方法一：哈希表 + 模拟

> **思考**
>
> 从左到右必须切出从未出现过的最短新段。用集合保存已输出段，当前缓冲 $t$ 每追加一个字符就查询是否未见过；未见则输出并清空。
>
> 段长大致按 $1+2+\cdots$ 增长，查找代价与段长有关，总时间约 $O(n \sqrt{n})$，对题目规模足够。

我们可以用一个哈希表 $\textit{vis}$ 来记录已经出现过的段。然后我们遍历字符串 $s$，逐字符构建当前段 $t$，直到该段之前未曾出现过。每当我们构建出一个新的段时，就将其加入到结果列表中，并将其标记为已经出现过。

遍历结束后，返回结果列表即可。

时间复杂度 $O(n \sqrt{n})$，空间复杂度 $O(n)$。其中 $n$ 是字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1: Hash Table + Simulation

> **Thinking**
>
> Segments must be the shortest unseen strings in left-to-right order. Store emitted pieces in a set; after each appended character, emit and clear the buffer when it is new.
>
> Segment lengths grow like $1+2+\cdots$, so lookups cost about $O(n \sqrt{n})$ overall, which fits the limits.

We can use a hash table $\textit{vis}$ to record the segments that have already appeared. Then, we traverse the string $s$, building the current segment $t$ character by character until this segment has not appeared before. Each time we construct a new segment, we add it to the result list and mark it as seen.

After the traversal, we simply return the result list.

The time complexity is $O(n \sqrt{n})$, and the space complexity is $O(n)$, where $n$ is the length of the string $s$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s"]) --> A["初始化集合 vis、结果数组 ans 与空缓冲 t"]
    A --> B["逐字符读取 c 并追加到 t"]
    B --> C{"t 是否未在 vis 中出现?"}
    C -->|"是"| D["将 t 存入 vis 与 ans 并清空 t"]
    C -->|"否"| B
    D --> E{"是否到达字符串末尾?"}
    E -->|"否"| B
    E -->|"是"| Z(["返回分段列表 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3597 Partition String.js](./3597%20Partition%20String.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/partition-string/description/
 */

/**
 * @param {string} s
 * @return {string[]}
 */
function partitionString(s) {
    const vis = new Set();
    const ans = [];
    let t = '';
    for (const c of s){
        t += c;
        if (!vis.has(t)) {
            vis.add(t);
            ans.push(t);
            t = '';
        }
    }
    return ans;
}
```

### Go

> 源码：[3597 Partition String.go](./3597%20Partition%20String.go)

```go
// @desc see:https://leetcode.com/problems/partition-string/description/

func partitionString(s string) (ans []string) {
	vis := make(map[string]bool)
	t := ""
	for _, c := range s {
		t += string(c)
		if !vis[t] {
			vis[t] = true
			ans = append(ans, t)
			t = ""
		}
	}
	return
}
```

### Rust

> 源码：[3597 Partition String.rs](./3597%20Partition%20String.rs)

```rust
// @desc see:https://leetcode.com/problems/partition-string/description/

struct Node {
    children: [u32; 26],
}

impl Solution {
    pub fn partition_string(s: String) -> Vec<String> {
        let mut root = Node {
            children: [u32::MAX; 26],
        };

        let mut buffer = Vec::<Node>::new();
        let mut buffer_len = buffer.len();
        let mut result = Vec::new();
        let mut current = &mut root;
        let mut start = 0;

        for (i, c) in s.bytes().enumerate() {
            let child_index = &mut current.children[usize::from(c) - usize::from(b'a')];
            let child_index_usize = *child_index as usize;

            current = if child_index_usize < buffer_len {
                &mut buffer[child_index_usize]
            } else {
                *child_index = buffer_len as _;
                buffer_len += 1;

                buffer.push(Node {
                    children: [u32::MAX; 26],
                });

                result.push(s[start..=i].to_string());
                start = i + 1;

                &mut root
            };
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3597](https://leetcode.cn/problems/partition-string/description/) · [LeetCode #3597](https://leetcode.com/problems/partition-string/description/)。
