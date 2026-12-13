# [2103. 环和杆 (Rings and Rods)](https://leetcode.cn/problems/rings-and-rods/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`哈希表`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/rings-and-rods/description/) · [LeetCode 英文题面](https://leetcode.com/problems/rings-and-rods/description/) | 源码：[JavaScript](./2103%20Rings%20and%20Rods.js) · [Go](./2103%20Rings%20and%20Rods.go) · [Rust](./2103%20Rings%20and%20Rods.rs)

## 题目描述

<p>总计有 <code>n</code> 个环，环的颜色可以是红、绿、蓝中的一种。这些环分别穿在 10 根编号为 <code>0</code> 到 <code>9</code> 的杆上。</p>

<p>给你一个长度为 <code>2n</code> 的字符串 <code>rings</code> ，表示这 <code>n</code> 个环在杆上的分布。<code>rings</code> 中每两个字符形成一个 <strong>颜色位置对</strong> ，用于描述每个环：</p>

<ul>
	<li>第 <code>i</code> 对中的 <strong>第一个</strong> 字符表示第 <code>i</code> 个环的 <strong>颜色</strong>（<code>'R'</code>、<code>'G'</code>、<code>'B'</code>）。</li>
	<li>第 <code>i</code> 对中的 <strong>第二个</strong> 字符表示第 <code>i</code> 个环的 <strong>位置</strong>，也就是位于哪根杆上（<code>'0'</code> 到 <code>'9'</code>）。</li>
</ul>

<p>例如，<code>"R3G2B1"</code> 表示：共有 <code>n == 3</code> 个环，红色的环在编号为 3 的杆上，绿色的环在编号为 2 的杆上，蓝色的环在编号为 1 的杆上。</p>

<p>找出所有集齐 <strong>全部三种颜色</strong> 环的杆，并返回这种杆的数量。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/ex1final.png" style="width: 258px; height: 130px;" />
<pre>
<strong>输入：</strong>rings = "B0B6G0R6R0R6G9"
<strong>输出：</strong>1
<strong>解释：</strong>
- 编号 0 的杆上有 3 个环，集齐全部颜色：红、绿、蓝。
- 编号 6 的杆上有 3 个环，但只有红、蓝两种颜色。
- 编号 9 的杆上只有 1 个绿色环。
因此，集齐全部三种颜色环的杆的数目为 1 。
</pre>

<p><strong>示例 2：</strong></p>
<img alt="" src="./images/ex2final.png" style="width: 266px; height: 130px;" />
<pre>
<strong>输入：</strong>rings = "B0R0G0R9R0B0G0"
<strong>输出：</strong>1
<strong>解释：</strong>
- 编号 0 的杆上有 6 个环，集齐全部颜色：红、绿、蓝。
- 编号 9 的杆上只有 1 个红色环。
因此，集齐全部三种颜色环的杆的数目为 1 。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>rings = "G4"
<strong>输出：</strong>0
<strong>解释：</strong>
只给了一个环，因此，不存在集齐全部三种颜色环的杆。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>rings.length == 2 * n</code></li>
	<li><code>1 &lt;= n &lt;= 100</code></li>
	<li>如 <code>i</code> 是 <strong>偶数</strong> ，则&nbsp;<code>rings[i]</code> 的值可以取 <code>'R'</code>、<code>'G'</code> 或 <code>'B'</code>（下标从 <strong>0</strong> 开始计数）</li>
	<li>如 <code>i</code> 是 <strong>奇数</strong> ，则&nbsp;<code>rings[i]</code> 的值可以取 <code>'0'</code> 到 <code>'9'</code> 中的一个数字（下标从 <strong>0</strong> 开始计数）</li>
</ul>

## 解题思路（中文）

### 方法一：位运算

> **思考**
>
> 每根杆只需知道红、绿、蓝是否都出现过。若对 $10$ 根杆各扫描整串 $\textit{rings}$ 再分别判断三种颜色，重复遍历过多，且字符串长度为偶数、颜色与杆号成对出现，适合一次扫描完成。
>
> 三种颜色是互不重叠的布尔标记，可用三位二进制分别表示。将 `'R','G','B'` 映射为 $1,2,4$，对第 $j$ 根杆做按位或，则集齐三色当且仅当掩码为 $7$。
>
> 为此用长度为 $10$ 的数组 $\textit{mask}$ 按对读取 $\textit{rings}$，最后统计值为 $7$ 的杆数。

我们可以用一个长度为 $10$ 的数组 $\textit{mask}$ 来表示每根杆上的环的颜色情况，其中 $\textit{mask}[i]$ 表示第 $i$ 根杆上的环的颜色情况，如果第 $i$ 根杆上有红色、绿色、蓝色的环，那么 $\textit{mask}[i]$ 的二进制表示为 $111$，即 $\textit{mask}[i] = 7$。

我们遍历字符串 $\textit{rings}$，对于每个颜色位置对 $(c, j)$，其中 $c$ 表示环的颜色， $j$ 表示环所在的杆的编号，我们将 $\textit{mask}[j]$ 对应的二进制位进行置位，即 $\textit{mask}[j] |= d[c]$，其中 $d[c]$ 表示颜色 $c$ 对应的二进制位。

最后我们统计 $\textit{mask}$ 中值为 $7$ 的元素的个数，即为集齐全部三种颜色环的杆的数目。

时间复杂度 $O(n)$，空间复杂度 $O(|\Sigma|)$。其中 $n$ 表示字符串 $\textit{rings}$ 的长度，而 $|\Sigma|$ 表示字符集的大小。

## Solution Explanation (English)

### Solution 1: Bit Manipulation

> **Thinking**
>
> Each rod only needs to know whether red, green, and blue have all appeared. Scanning $\textit{rings}$ separately for every rod repeats the same pairs; the string is even-length color–index pairs and can be processed in one pass.
>
> The three colors are independent flags and fit in three bits. Mapping `'R','G','B'` to $1,2,4$ and OR-ing into rod $j$ makes a rod complete exactly when its mask equals $7$.
>
> We therefore keep a length-$10$ array $\textit{mask}$, consume $\textit{rings}$ two characters at a time, and count entries equal to $7$.

We can use an array $\textit{mask}$ of length $10$ to represent the color situation of the rings on each rod, where $\textit{mask}[i]$ represents the color situation of the ring on the $i$th rod. If there are red, green, and blue rings on the $i$th rod, then the binary representation of $\textit{mask}[i]$ is $111$, that is, $\textit{mask}[i] = 7$.

We traverse the string $\textit{rings}$. For each color position pair $(c, j)$, where $c$ represents the color of the ring and $j$ represents the number of the rod where the ring is located, we set the corresponding binary bit of $\textit{mask}[j]$, that is, $\textit{mask}[j] |= d[c]$, where $d[c]$ represents the binary bit corresponding to color $c$.

Finally, we count the number of elements in $\textit{mask}$ that are $7$, which is the number of rods that have collected all three colors of rings.

The time complexity is $O(n)$, and the space complexity is $O(|\Sigma|)$, where $n$ represents the length of the string $\textit{rings}$, and $|\Sigma|$ represents the size of the character set.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 rings, 初始化 10 根杆的 mask 为 0"]) --> A["步长为 2 读取颜色 c 与杆号 j"]
    A --> B["按 R→1、G→2、B→4 映射颜色掩码并 mask[j] |= bit"]
    B --> C{"是否遍历完 rings?"}
    C -->|"否"| A
    C -->|"是"| D["统计 mask[0..9] 中值等于 7 的杆数"]
    D --> Z(["返回集齐三色的杆数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2103 Rings and Rods.js](./2103%20Rings%20and%20Rods.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/rings-and-rods/description/
 */

/**
 * @param {string} rings
 * @return {number}
 */
function countPoints(rings) {
    const idx = (c)=>c.charCodeAt(0) - 'A'.charCodeAt(0);
    const d = Array(26).fill(0);
    d[idx('R')] = 1;
    d[idx('G')] = 2;
    d[idx('B')] = 4;
    const mask = Array(10).fill(0);
    for(let i = 0; i < rings.length; i += 2){
        const c = rings[i];
        const j = rings[i + 1].charCodeAt(0) - '0'.charCodeAt(0);
        mask[j] |= d[idx(c)];
    }
    return mask.filter((x)=>x === 7).length;
}
```

### Go

> 源码：[2103 Rings and Rods.go](./2103%20Rings%20and%20Rods.go)

```go
// @desc see:https://leetcode.com/problems/rings-and-rods/description/

func countPoints(rings string) (ans int) {
	d := ['Z']int{'R': 1, 'G': 2, 'B': 4}
	mask := [10]int{}
	for i, n := 0, len(rings); i < n; i += 2 {
		c := rings[i]
		j := int(rings[i+1] - '0')
		mask[j] |= d[c]
	}
	for _, x := range mask {
		if x == 7 {
			ans++
		}
	}
	return
}
```

### Rust

> 源码：[2103 Rings and Rods.rs](./2103%20Rings%20and%20Rods.rs)

```rust
// @desc see:https://leetcode.com/problems/rings-and-rods/description/

impl Solution {
    pub fn count_points(rings: String) -> i32 {
        let mut d: [i32; 90] = [0; 90];
        d['R' as usize] = 1;
        d['G' as usize] = 2;
        d['B' as usize] = 4;

        let mut mask: [i32; 10] = [0; 10];

        let cs: Vec<char> = rings.chars().collect();

        for i in (0..cs.len()).step_by(2) {
            let c = cs[i] as usize;
            let j = (cs[i + 1] as usize) - ('0' as usize);
            mask[j] |= d[c];
        }

        mask.iter().filter(|&&x| x == 7).count() as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2103](https://leetcode.cn/problems/rings-and-rods/description/) · [LeetCode #2103](https://leetcode.com/problems/rings-and-rods/description/)。
