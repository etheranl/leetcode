# [3777. 使子字符串变交替的最少删除次数 (Minimum Deletions to Make Alternating Substring)](https://leetcode.cn/problems/minimum-deletions-to-make-alternating-substring/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`线段树`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-deletions-to-make-alternating-substring/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-deletions-to-make-alternating-substring/description/) | 源码：[JavaScript](./3777%20Minimum%20Deletions%20to%20Make%20Alternating%20Substring.js) · [Go](./3777%20Minimum%20Deletions%20to%20Make%20Alternating%20Substring.go) · [Rust](./3777%20Minimum%20Deletions%20to%20Make%20Alternating%20Substring.rs)

## 题目描述

<p>给你一个长度为 <code>n</code> 的字符串 <code>s</code>，其中仅包含字符 <code>'A'</code> 和 <code>'B'</code>。</p>

<p>你还获得了一个长度为 <code>q</code> 的二维整数数组 <code>queries</code>，其中每个 <code>queries[i]</code> 是以下形式之一：</p>

<ul>
	<li><code>[1, j]</code>：<strong>反转</strong> <code>s</code> 中下标为 <code>j</code> 的字符，即 <code>'A'</code> 变为 <code>'B'</code>（反之亦然）。此操作会修改 <code>s</code> 并影响后续查询。</li>
	<li><code>[2, l, r]</code>：<strong>计算</strong> 使 <strong>子字符串</strong> <code>s[l..r]</code> 变成 <strong>交替字符串</strong> 所需的 <strong>最小</strong> 字符删除数。此操作不会修改 <code>s</code>；<code>s</code> 的长度保持为 <code>n</code>。</li>
</ul>

<p>如果 <strong>子字符串</strong> 中不存在两个 <strong>相邻</strong> 字符 <strong>相等</strong> 的情况，则该子字符串是 <strong>交替字符串</strong>。长度为 1 的子字符串始终是交替字符串。</p>

<p>返回一个整数数组 <code>answer</code>，其中 <code>answer[i]</code> 是第 <code>i</code> 个类型为 <code>[2, l, r]</code> 的查询的结果。</p>
<strong>子字符串</strong> 是字符串中一段连续的 <b>非空</b> 字符序列。

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">s = "ABA", queries = [[2,1,2],[1,1],[2,0,2]]</span></p>

<p><strong>输出：</strong><span class="example-io">[0,2]</span></p>

<p><strong>解释：</strong></p>

<table style="border: 1px solid black;">
	<thead>
		<tr>
			<th align="center" style="border: 1px solid black;"><code><strong>i</strong></code></th>
			<th align="center" style="border: 1px solid black;"><code><strong>queries[i]</strong></code></th>
			<th align="center" style="border: 1px solid black;"><code><strong>j</strong></code></th>
			<th align="center" style="border: 1px solid black;"><code><strong>l</strong></code></th>
			<th align="center" style="border: 1px solid black;"><code><strong>r</strong></code></th>
			<th align="center" style="border: 1px solid black;"><strong>查询前的 <code>s</code></strong></th>
			<th align="center" style="border: 1px solid black;"><code><strong>s[l..r]</strong></code></th>
			<th align="center" style="border: 1px solid black;"><strong>结果</strong></th>
			<th align="center" style="border: 1px solid black;"><strong>答案</strong></th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td align="center" style="border: 1px solid black;">0</td>
			<td align="center" style="border: 1px solid black;">[2, 1, 2]</td>
			<td align="center" style="border: 1px solid black;">-</td>
			<td align="center" style="border: 1px solid black;">1</td>
			<td align="center" style="border: 1px solid black;">2</td>
			<td align="center" style="border: 1px solid black;"><code>"ABA"</code></td>
			<td align="center" style="border: 1px solid black;"><code>"BA"</code></td>
			<td align="center" style="border: 1px solid black;">已经是交替字符串</td>
			<td align="center" style="border: 1px solid black;">0</td>
		</tr>
		<tr>
			<td align="center" style="border: 1px solid black;">1</td>
			<td align="center" style="border: 1px solid black;">[1, 1]</td>
			<td align="center" style="border: 1px solid black;">1</td>
			<td align="center" style="border: 1px solid black;">-</td>
			<td align="center" style="border: 1px solid black;">-</td>
			<td align="center" style="border: 1px solid black;"><code>"ABA"</code></td>
			<td align="center" style="border: 1px solid black;">-</td>
			<td align="center" style="border: 1px solid black;">将 <code>s[1]</code> 从 <code>'B'</code> 反转为 <code>'A'</code></td>
			<td align="center" style="border: 1px solid black;">-</td>
		</tr>
		<tr>
			<td align="center" style="border: 1px solid black;">2</td>
			<td align="center" style="border: 1px solid black;">[2, 0, 2]</td>
			<td align="center" style="border: 1px solid black;">-</td>
			<td align="center" style="border: 1px solid black;">0</td>
			<td align="center" style="border: 1px solid black;">2</td>
			<td align="center" style="border: 1px solid black;"><code>"AAA"</code></td>
			<td align="center" style="border: 1px solid black;"><code>"AAA"</code></td>
			<td align="center" style="border: 1px solid black;">删除任意两个 <code>'A'</code> 以得到 <code>"A"</code></td>
			<td align="center" style="border: 1px solid black;">2</td>
		</tr>
	</tbody>
</table>

<p>因此，答案是 <code>[0, 2]</code>。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">s = "ABB", queries = [[2,0,2],[1,2],[2,0,2]]</span></p>

<p><strong>输出：</strong><span class="example-io">[1,0]</span></p>

<p><strong>解释：</strong></p>

<table style="border: 1px solid black;">
	<thead>
		<tr>
			<th align="center" style="border: 1px solid black;"><code><strong>i</strong></code></th>
			<th align="center" style="border: 1px solid black;"><code><strong>queries[i]</strong></code></th>
			<th align="center" style="border: 1px solid black;"><code><strong>j</strong></code></th>
			<th align="center" style="border: 1px solid black;"><code><strong>l</strong></code></th>
			<th align="center" style="border: 1px solid black;"><code><strong>r</strong></code></th>
			<th align="center" style="border: 1px solid black;"><strong>查询前的 <code>s</code></strong></th>
			<th align="center" style="border: 1px solid black;"><code><strong>s[l..r]</strong></code></th>
			<th align="center" style="border: 1px solid black;"><strong>结果</strong></th>
			<th align="center" style="border: 1px solid black;"><strong>答案</strong></th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td align="center" style="border: 1px solid black;">0</td>
			<td align="center" style="border: 1px solid black;">[2, 0, 2]</td>
			<td align="center" style="border: 1px solid black;">-</td>
			<td align="center" style="border: 1px solid black;">0</td>
			<td align="center" style="border: 1px solid black;">2</td>
			<td align="center" style="border: 1px solid black;"><code>"ABB"</code></td>
			<td align="center" style="border: 1px solid black;"><code>"ABB"</code></td>
			<td align="center" style="border: 1px solid black;">删除一个 <code>'B'</code> 以得到 <code>"AB"</code></td>
			<td align="center" style="border: 1px solid black;">1</td>
		</tr>
		<tr>
			<td align="center" style="border: 1px solid black;">1</td>
			<td align="center" style="border: 1px solid black;">[1, 2]</td>
			<td align="center" style="border: 1px solid black;">2</td>
			<td align="center" style="border: 1px solid black;">-</td>
			<td align="center" style="border: 1px solid black;">-</td>
			<td align="center" style="border: 1px solid black;"><code>"ABB"</code></td>
			<td align="center" style="border: 1px solid black;">-</td>
			<td align="center" style="border: 1px solid black;">将 <code>s[2]</code> 从 <code>'B'</code> 反转为 <code>'A'</code></td>
			<td align="center" style="border: 1px solid black;">-</td>
		</tr>
		<tr>
			<td align="center" style="border: 1px solid black;">2</td>
			<td align="center" style="border: 1px solid black;">[2, 0, 2]</td>
			<td align="center" style="border: 1px solid black;">-</td>
			<td align="center" style="border: 1px solid black;">0</td>
			<td align="center" style="border: 1px solid black;">2</td>
			<td align="center" style="border: 1px solid black;"><code>"ABA"</code></td>
			<td align="center" style="border: 1px solid black;"><code>"ABA"</code></td>
			<td align="center" style="border: 1px solid black;">已经是交替字符串</td>
			<td align="center" style="border: 1px solid black;">0</td>
		</tr>
	</tbody>
</table>

<p>因此，答案是 <code>[1, 0]</code>。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">s = "BABA", queries = [[2,0,3],[1,1],[2,1,3]]</span></p>

<p><strong>输出：</strong><span class="example-io">[0,1]</span></p>

<p><strong>解释：</strong></p>

<table style="border: 1px solid black;">
	<thead>
		<tr>
			<th align="center" style="border: 1px solid black;"><code><strong>i</strong></code></th>
			<th align="center" style="border: 1px solid black;"><code><strong>queries[i]</strong></code></th>
			<th align="center" style="border: 1px solid black;"><code><strong>j</strong></code></th>
			<th align="center" style="border: 1px solid black;"><code><strong>l</strong></code></th>
			<th align="center" style="border: 1px solid black;"><code><strong>r</strong></code></th>
			<th align="center" style="border: 1px solid black;"><strong>查询前的 <code>s</code></strong></th>
			<th align="center" style="border: 1px solid black;"><code><strong>s[l..r]</strong></code></th>
			<th align="center" style="border: 1px solid black;"><strong>结果</strong></th>
			<th align="center" style="border: 1px solid black;"><strong>答案</strong></th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td align="center" style="border: 1px solid black;">0</td>
			<td align="center" style="border: 1px solid black;">[2, 0, 3]</td>
			<td align="center" style="border: 1px solid black;">-</td>
			<td align="center" style="border: 1px solid black;">0</td>
			<td align="center" style="border: 1px solid black;">3</td>
			<td align="center" style="border: 1px solid black;"><code>"BABA"</code></td>
			<td align="center" style="border: 1px solid black;"><code>"BABA"</code></td>
			<td align="center" style="border: 1px solid black;">已经是交替字符串</td>
			<td align="center" style="border: 1px solid black;">0</td>
		</tr>
		<tr>
			<td align="center" style="border: 1px solid black;">1</td>
			<td align="center" style="border: 1px solid black;">[1, 1]</td>
			<td align="center" style="border: 1px solid black;">1</td>
			<td align="center" style="border: 1px solid black;">-</td>
			<td align="center" style="border: 1px solid black;">-</td>
			<td align="center" style="border: 1px solid black;"><code>"BABA"</code></td>
			<td align="center" style="border: 1px solid black;">-</td>
			<td align="center" style="border: 1px solid black;">将 <code>s[1]</code> 从 <code>'A'</code> 反转为 <code>'B'</code></td>
			<td align="center" style="border: 1px solid black;">-</td>
		</tr>
		<tr>
			<td align="center" style="border: 1px solid black;">2</td>
			<td align="center" style="border: 1px solid black;">[2, 1, 3]</td>
			<td align="center" style="border: 1px solid black;">-</td>
			<td align="center" style="border: 1px solid black;">1</td>
			<td align="center" style="border: 1px solid black;">3</td>
			<td align="center" style="border: 1px solid black;"><code>"BBBA"</code></td>
			<td align="center" style="border: 1px solid black;"><code>"BBA"</code></td>
			<td align="center" style="border: 1px solid black;">删除一个 <code>'B'</code> 以得到 <code>"BA"</code></td>
			<td align="center" style="border: 1px solid black;">1</td>
		</tr>
	</tbody>
</table>

<p>因此，答案是 <code>[0, 1]</code>。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n == s.length &lt;= 10<sup>5</sup></code></li>
	<li><code>s[i]</code> 要么是 <code>'A'</code>，要么是 <code>'B'</code>。</li>
	<li><code>1 &lt;= q == queries.length &lt;= 10<sup>5</sup></code></li>
	<li><code>queries[i].length == 2</code> 或 <code>3</code>
	<ul>
		<li><code>queries[i] == [1, j]</code> 或</li>
		<li><code>queries[i] == [2, l, r]</code></li>
		<li><code>0 &lt;= j &lt;= n - 1</code></li>
		<li><code>0 &lt;= l &lt;= r &lt;= n - 1</code></li>
	</ul>
	</li>
</ul>

## 解题思路（中文）

### 方法一：树状数组

> **思考**
>
> 交替串不允许相邻相同，删去的最少字符数等于区间内「相邻相等」的次数。把相等邻接记为 $1$ 后，询问变成区间和；单点反转只影响与左右的邻接，树状数组维护即可。

我们可以将字符串 $s$ 转换为一个长度为 $n$ 的数组 $\textit{nums}$，其中 $\textit{nums}[0] = 0$，对于 $1 \leq i < n$，如果 $s[i] = s[i-1]$，则 $\textit{nums}[i] = 1$，否则 $\textit{nums}[i] = 0$。这样 $\textit{nums}[i]$ 表示在索引 $i$ 处是否存在相邻且相等的字符。那么我们计算区间 $[l, r]$ 内使子字符串 $s[l..r]$ 变成交替字符串所需的最小字符删除数就等价于计算 $\textit{nums}$ 数组在区间 $[l+1, r]$ 上的元素和。

为了高效地处理查询，我们可以使用树状数组来维护 $\textit{nums}$ 数组的前缀和。对于类型为 $[1, j]$ 的查询，我们需要将 $\textit{nums}[j]$ 和 $\textit{nums}[j+1]$（如果 $j+1 < n$）进行翻转，并更新树状数组。对于类型为 $[2, l, r]$ 的查询，我们可以通过树状数组快速计算区间 $[l+1, r]$ 上的元素和。

时间复杂度 $O((n + q) \log n)$，空间复杂度 $O(n)$。其中 $n$ 是字符串 $s$ 的长度，而 $q$ 是查询的数量。

## Solution Explanation (English)

### Solution 1: Binary Indexed Tree

> **Thinking**
>
> An alternating string forbids equal neighbors, so the fewest deletions equal the number of equal adjacent pairs in the range. Marking those pairs as $1$ turns a query into a range sum; a flip changes only the two neighboring flags, which a Fenwick tree updates.

We can convert the string $s$ into an array $\textit{nums}$ of length $n$, where $\textit{nums}[0] = 0$, and for $1 \leq i < n$, if $s[i] = s[i-1]$, then $\textit{nums}[i] = 1$, otherwise $\textit{nums}[i] = 0$. This way $\textit{nums}[i]$ represents whether there are adjacent and equal characters at index $i$. Then calculating the minimum number of character deletions required to make the substring $s[l..r]$ an alternating string in the interval $[l, r]$ is equivalent to calculating the sum of elements in the $\textit{nums}$ array over the interval $[l+1, r]$.

To handle queries efficiently, we can use a Binary Indexed Tree to maintain the prefix sum of the $\textit{nums}$ array. For queries of type $[1, j]$, we need to flip $\textit{nums}[j]$ and $\textit{nums}[j+1]$ (if $j+1 < n$), and update the Binary Indexed Tree. For queries of type $[2, l, r]$, we can quickly calculate the sum of elements over the interval $[l+1, r]$ through the Binary Indexed Tree.

The time complexity is $O((n + q) \log n)$, and the space complexity is $O(n)$, where $n$ is the length of the string $s$, and $q$ is the number of queries.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s 与操作 queries"]) --> A["若 s[i]==s[i-1] 记 nums[i]=1，建树状数组 BIT"]
    A --> B{"处理每条操作?"}
    B -->|"查询 [l, r]"| C["用 BIT 区间求和 query(r) - query(l) 即最少删除数"]
    C --> B
    B -->|"单点反转 idx"| D["反转字符并更新 idx 与 idx+1 处的邻接相等标记"]
    D --> B
    B -->|"结束"| Z(["返回所有查询答案"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3777 Minimum Deletions to Make Alternating Substring.js](./3777%20Minimum%20Deletions%20to%20Make%20Alternating%20Substring.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-deletions-to-make-alternating-substring/description/
 */

class BinaryIndexedTree {
    n;
    c;
    constructor(n){
        this.n = n;
        this.c = Array(n + 1).fill(0);
    }
    update(x, delta) {
        while(x <= this.n){
            this.c[x] += delta;
            x += x & -x;
        }
    }
    query(x) {
        let s = 0;
        while(x > 0){
            s += this.c[x];
            x -= x & -x;
        }
        return s;
    }
}
/**
 * @param {string} s
 * @param {number[][]} queries
 * @return {number[]}
 */
function minDeletions(s, queries) {
    const n = s.length;
    const nums = Array(n).fill(0);
    const bit = new BinaryIndexedTree(n);
    for(let i = 1; i < n; i++){
        if (s[i] === s[i - 1]) {
            nums[i] = 1;
            bit.update(i + 1, 1);
        }
    }
    const ans = [];
    for (const q of queries){
        if (q[0] === 1) {
            const j = q[1];
            let delta = (nums[j] ^ 1) - nums[j];
            nums[j] ^= 1;
            bit.update(j + 1, delta);
            if (j + 1 < n) {
                delta = (nums[j + 1] ^ 1) - nums[j + 1];
                nums[j + 1] ^= 1;
                bit.update(j + 2, delta);
            }
        } else {
            const l = q[1], r = q[2];
            ans.push(bit.query(r + 1) - bit.query(l + 1));
        }
    }
    return ans;
}
```

### Go

> 源码：[3777 Minimum Deletions to Make Alternating Substring.go](./3777%20Minimum%20Deletions%20to%20Make%20Alternating%20Substring.go)

```go
// @desc see:https://leetcode.com/problems/minimum-deletions-to-make-alternating-substring/description/

type binaryIndexedTree struct {
	n int
	c []int
}

func newBinaryIndexedTree(n int) *binaryIndexedTree {
	return &binaryIndexedTree{
		n: n,
		c: make([]int, n+1),
	}
}

func (bit *binaryIndexedTree) update(x, delta int) {
	for x <= bit.n {
		bit.c[x] += delta
		x += x & -x
	}
}

func (bit *binaryIndexedTree) query(x int) int {
	s := 0
	for x > 0 {
		s += bit.c[x]
		x -= x & -x
	}
	return s
}

func minDeletions(s string, queries [][]int) []int {
	n := len(s)
	nums := make([]int, n)
	bit := newBinaryIndexedTree(n)

	for i := 1; i < n; i++ {
		if s[i] == s[i-1] {
			nums[i] = 1
			bit.update(i+1, 1)
		}
	}

	ans := make([]int, 0)

	for _, q := range queries {
		if q[0] == 1 {
			j := q[1]

			delta := (nums[j] ^ 1 - nums[j])
			nums[j] ^= 1
			bit.update(j+1, delta)

			if j+1 < n {
				delta = (nums[j+1] ^ 1 - nums[j+1])
				nums[j+1] ^= 1
				bit.update(j+2, delta)
			}
		} else {
			l, r := q[1], q[2]
			ans = append(ans, bit.query(r+1)-bit.query(l+1))
		}
	}

	return ans
}
```

### Rust

> 源码：[3777 Minimum Deletions to Make Alternating Substring.rs](./3777%20Minimum%20Deletions%20to%20Make%20Alternating%20Substring.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-deletions-to-make-alternating-substring/description/

impl Solution {
    pub fn min_deletions(s: String, queries: Vec<Vec<i32>>) -> Vec<i32> {
        let bytes = s.as_bytes();
        let n = bytes.len();
        let mut nums = vec![0i32; n];
        let mut bit = vec![0i32; n + 1];

        let update = |bit: &mut [i32], mut x: usize, delta: i32| {
            while x < bit.len() {
                bit[x] += delta;
                x += x & x.wrapping_neg();
            }
        };
        let query = |bit: &[i32], mut x: usize| -> i32 {
            let mut res = 0;
            while x > 0 {
                res += bit[x];
                x -= x & x.wrapping_neg();
            }
            res
        };

        for i in 1..n {
            if bytes[i] == bytes[i - 1] {
                nums[i] = 1;
                update(&mut bit, i + 1, 1);
            }
        }

        let mut ans = Vec::new();
        for q in queries {
            if q[0] == 1 {
                let j = q[1] as usize;
                let nv = nums[j] ^ 1;
                update(&mut bit, j + 1, nv - nums[j]);
                nums[j] = nv;
                if j + 1 < n {
                    let nv2 = nums[j + 1] ^ 1;
                    update(&mut bit, j + 2, nv2 - nums[j + 1]);
                    nums[j + 1] = nv2;
                }
            } else {
                let (l, r) = (q[1] as usize, q[2] as usize);
                ans.push(query(&bit, r + 1) - query(&bit, l + 1));
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3777](https://leetcode.cn/problems/minimum-deletions-to-make-alternating-substring/description/) · [LeetCode #3777](https://leetcode.com/problems/minimum-deletions-to-make-alternating-substring/description/)。
