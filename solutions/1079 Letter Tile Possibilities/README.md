# [1079. 活字印刷 (Letter Tile Possibilities)](https://leetcode.cn/problems/letter-tile-possibilities/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`哈希表`、`字符串`、`回溯`、`计数`
>
> [力扣中文题面](https://leetcode.cn/problems/letter-tile-possibilities/description/) · [LeetCode 英文题面](https://leetcode.com/problems/letter-tile-possibilities/description/) | 源码：[JavaScript](./1079%20Letter%20Tile%20Possibilities.js) · [Go](./1079%20Letter%20Tile%20Possibilities.go) · [Rust](./1079%20Letter%20Tile%20Possibilities.rs)

## 题目描述

<p>你有一套活字字模&nbsp;<code>tiles</code>，其中每个字模上都刻有一个字母&nbsp;<code>tiles[i]</code>。返回你可以印出的非空字母序列的数目。</p>

<p><strong>注意：</strong>本题中，每个活字字模只能使用一次。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>"AAB"
<strong>输出：</strong>8
<strong>解释：</strong>可能的序列为 "A", "B", "AA", "AB", "BA", "AAB", "ABA", "BAA"。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>"AAABBC"
<strong>输出：</strong>188
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>"V"
<strong>输出：</strong>1</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= tiles.length &lt;= 7</code></li>
	<li><code>tiles</code> 由大写英文字母组成</li>
</ul>

## 解题思路（中文）

### 方法一：计数 + 回溯

> **思考**
>
> 不同序列由字母的可重排列组成， $n\le 7$，全排列规模可接受，但相同字母会重复计数。应按剩余次数搜索而非按位置。
>
> $\textit{dfs}(\textit{cnt})$ 枚举当前还剩正数的字母，选用一次后递归，每次选用都对应一个非空序列。
>
> 回溯加减计数，入口对整袋字母的频次调用一次。

我们先用一个哈希表或数组 $\textit{cnt}$ 统计每个字母出现的次数。

接下来定义一个函数 $\textit{dfs}(\textit{cnt})$，表示当前剩余字母的计数为 $\textit{cnt}$ 时，能够组成的不同序列的个数。

在 $\textit{dfs}$ 中，我们枚举 $\textit{cnt}$ 中每个大于 $0$ 的值 $\textit{cnt}[i]$，将 $\textit{cnt}[i]$ 减 $1$ 表示使用了这个字母，序列个数加 $1$，然后进行下一层搜索，在搜索结束后，累加返回的序列个数，然后将 $\textit{cnt}[i]$ 加 $1$。最后返回序列个数。

时间复杂度 $O(nn!)$，空间复杂度 $O(n)$。其中 $n$ 为字母种类数。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Distinct sequences are permutations of a multiset. $n\le 7$ is searchable, but identical letters would be over-counted if we permuted positions. We should recurse on remaining counts.
>
> $\textit{dfs}(\textit{cnt})$ tries every letter still available, uses one copy, and counts that choice as a nonempty sequence before recursing.
>
> Counts are incremented back on return; the top call uses the bag’s frequencies.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 tiles"]) --> A["统计 26 个字母出现频次 cnt"]
    A --> B["调用回溯 dfs(cnt) 枚举可用字母 i"]
    B --> C{"cnt[i] 大于 0?"}
    C -->|"是"| D["计数加 1，cnt[i] 减 1 后递归 dfs(cnt)"]
    D --> E["回溯恢复 cnt[i] 加 1"]
    E -->|"枚举下一字母"| B
    C -->|"否"| B
    B -->|"分支全部结束"| Z(["返回非空序列总数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1079 Letter Tile Possibilities.js](./1079%20Letter%20Tile%20Possibilities.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/letter-tile-possibilities/description/
 */

/**
 * @param {string} tiles
 * @return {number}
 */
function numTilePossibilities(tiles) {
    const cnt = new Array(26).fill(0);
    for (const c of tiles){
        ++cnt[c.charCodeAt(0) - 'A'.charCodeAt(0)];
    }
    const dfs = (cnt)=>{
        let res = 0;
        for(let i = 0; i < 26; ++i){
            if (cnt[i] > 0) {
                ++res;
                --cnt[i];
                res += dfs(cnt);
                ++cnt[i];
            }
        }
        return res;
    };
    return dfs(cnt);
}
```

### Go

> 源码：[1079 Letter Tile Possibilities.go](./1079%20Letter%20Tile%20Possibilities.go)

```go
// @desc see:https://leetcode.com/problems/letter-tile-possibilities/description/

func numTilePossibilities(tiles string) int {
	cnt := [26]int{}
	for _, c := range tiles {
		cnt[c-'A']++
	}
	var dfs func(cnt [26]int) int
	dfs = func(cnt [26]int) (res int) {
		for i, x := range cnt {
			if x > 0 {
				res++
				cnt[i]--
				res += dfs(cnt)
				cnt[i]++
			}
		}
		return
	}
	return dfs(cnt)
}
```

### Rust

> 源码：[1079 Letter Tile Possibilities.rs](./1079%20Letter%20Tile%20Possibilities.rs)

```rust
// @desc see:https://leetcode.com/problems/letter-tile-possibilities/description/

impl Solution {
    fn helper(counts: &mut [u32; 26], result: &mut u32) {
        *result += 1;

        for i in 0..counts.len() {
            let count = &mut counts[i];

            if *count != 0 {
                *count -= 1;
                Self::helper(counts, result);
                counts[i] += 1;
            }
        }
    }

    pub fn num_tile_possibilities(tiles: String) -> i32 {
        let mut counts = [0_u32; 26];

        for c in tiles.into_bytes() {
            counts[usize::from(c) - usize::from(b'A')] += 1;
        }

        let mut result = 0;

        Self::helper(&mut counts, &mut result);

        (result - 1) as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1079](https://leetcode.cn/problems/letter-tile-possibilities/description/) · [LeetCode #1079](https://leetcode.com/problems/letter-tile-possibilities/description/)。
