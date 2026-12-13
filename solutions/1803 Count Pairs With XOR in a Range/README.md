# [1803. 统计异或值在范围内的数对有多少 (Count Pairs With XOR in a Range)](https://leetcode.cn/problems/count-pairs-with-xor-in-a-range/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`位运算`、`字典树`、`数组`
>
> [力扣中文题面](https://leetcode.cn/problems/count-pairs-with-xor-in-a-range/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-pairs-with-xor-in-a-range/description/) | 源码：[JavaScript](./1803%20Count%20Pairs%20With%20XOR%20in%20a%20Range.js) · [Go](./1803%20Count%20Pairs%20With%20XOR%20in%20a%20Range.go) · [Rust](./1803%20Count%20Pairs%20With%20XOR%20in%20a%20Range.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code> （下标 <strong>从 0 开始</strong> 计数）以及两个整数：<code>low</code> 和 <code>high</code> ，请返回 <strong>漂亮数对</strong> 的数目。</p>

<p><strong>漂亮数对</strong> 是一个形如 <code>(i, j)</code> 的数对，其中 <code>0 &lt;= i &lt; j &lt; nums.length</code> 且 <code>low &lt;= (nums[i] XOR nums[j]) &lt;= high</code> 。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>nums = [1,4,2,7], low = 2, high = 6
<strong>输出：</strong>6
<strong>解释：</strong>所有漂亮数对 (i, j) 列出如下：
    - (0, 1): nums[0] XOR nums[1] = 5 
    - (0, 2): nums[0] XOR nums[2] = 3
    - (0, 3): nums[0] XOR nums[3] = 6
    - (1, 2): nums[1] XOR nums[2] = 6
    - (1, 3): nums[1] XOR nums[3] = 3
    - (2, 3): nums[2] XOR nums[3] = 5
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>nums = [9,8,4,2,1], low = 5, high = 14
<strong>输出：</strong>8
<strong>解释：</strong>所有漂亮数对 (i, j) 列出如下：
​​​​​    - (0, 2): nums[0] XOR nums[2] = 13
    - (0, 3): nums[0] XOR nums[3] = 11
    - (0, 4): nums[0] XOR nums[4] = 8
    - (1, 2): nums[1] XOR nums[2] = 12
    - (1, 3): nums[1] XOR nums[3] = 10
    - (1, 4): nums[1] XOR nums[4] = 9
    - (2, 3): nums[2] XOR nums[3] = 6
    - (2, 4): nums[2] XOR nums[4] = 5</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 2 * 10<sup>4</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 2 * 10<sup>4</sup></code></li>
	<li><code>1 &lt;= low &lt;= high &lt;= 2 * 10<sup>4</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：0-1 字典树

> **思考**
>
> 需要统计满足 $\textit{low} \le \textit{nums}[i] \oplus \textit{nums}[j] \le \textit{high}$ 的下标对数目。若枚举全部数对再判断异或，时间复杂度为 $O(n^2)$。 $n \le 2 \times 10^4$，无法通过。
>
> 区间计数可改写成「异或小于 $\textit{high}+1$ 的对数」减去「异或小于 $\textit{low}$ 的对数」。将已处理的数按二进制从高到低插入 $0$-$1$ 字典树，并在节点上记录子树大小。查询时根据 $\textit{limit}$ 的当前位决定：该位为 $1$ 则可把与 $x$ 同位的整棵子树计入答案，再走向相反位；该位为 $0$ 则只能走向相同位。对每个 $x$ 先查询再插入，避免与自身配对。

对于这种区间 $[\textit{low}, \textit{high}]$ 统计的问题，我们可以考虑将其转换为统计 $[0, \textit{high}]$ 和 $[0, \textit{low} - 1]$ 的问题，然后相减即可得到答案。

在这道题中，我们可以统计有多少数对的异或值小于 $\textit{high}+1$，然后再统计有多少数对的异或值小于 $\textit{low}$，相减的结果就是异或值在区间 $[\textit{low}, \textit{high}]$ 之间的数对数量。

另外，对于数组异或计数问题，我们通常可以使用“0-1 字典树”来解决。

字典树的节点定义如下：

- `children[0]` 和 `children[1]` 分别表示当前节点的左右子节点；
- $\textit{cnt}$ 表示以当前节点为结尾的数的数量。

在字典树中，我们还定义了以下两个函数：

其中一个函数是 $\textit{insert}(x)$，表示将数 $x$ 插入到字典树中。该函数将数字 $x$ 按照二进制位从高到低的顺序，插入到“0-1 字典树”中。如果当前二进制位为 $0$，则插入到左子节点，否则插入到右子节点。然后将节点的计数值 $\textit{cnt}$ 加 $1$。

另一个函数是 $\textit{search}(x, \textit{limit})$，表示在字典树中查找与 $x$ 异或值小于 $\textit{limit}$ 的数量。该函数从字典树的根节点 `node` 开始，遍历 $x$ 的二进制位，从高到低，记当前 $x$ 的二进制位的数为 $v$。如果当前 $\textit{limit}$ 的二进制位为 $1$，此时我们可以直接将答案加上与 $x$ 的当前二进制位 $v$ 相同的子节点的计数值 $\textit{cnt}$，然后将当前节点移动到与 $x$ 的当前二进制位 $v$ 不同的子节点，即 `node = node.children[v ^ 1]`。继续遍历下一位。如果当前 $\textit{limit}$ 的二进制位为 $0$，此时我们只能将当前节点移动到与 $x$ 的当前二进制位 $v$ 相同的子节点，即 `node = node.children[v]`。继续遍历下一位。遍历完 $x$ 的二进制位后，返回答案。

有了以上两个函数，我们就可以解决本题了。

我们遍历数组 $\textit{nums}$，对于每个数 $x$，我们先在字典树中查找与 $x$ 异或值小于 $\textit{high}+1$ 的数量，然后在字典树中查找与 $x$ 异或值小于 $\textit{low}$ 的数对数量，将两者的差值加到答案中。接着将 $x$ 插入到字典树中。继续遍历下一个数 $x$，直到遍历完数组 $\textit{nums}$。最后返回答案即可。

时间复杂度 $O(n \log M)$，空间复杂度 $O(n \log M)$。其中 $n$ 为数组 $\textit{nums}$ 的长度，而 $M$ 为数组 $\textit{nums}$ 中的最大值。本题中我们直接取 $\log M = 16$。

## Solution Explanation (English)

### Solution 1: 0-1 Trie

> **Thinking**
>
> We need the number of pairs whose XOR lies in $[\textit{low},\textit{high}]$. Checking every pair is $O(n^2)$. With $n \le 2 \times 10^4$ this will not pass.
>
> The range count equals the number of pairs with XOR less than $\textit{high}+1$ minus those with XOR less than $\textit{low}$. Insert processed numbers into a $0$-$1$ trie from the high bit down, storing subtree sizes. When querying a limit, a $1$-bit lets us add the entire same-bit subtree of $x$ and then walk the opposite child; a $0$-bit forces the same-bit child. Query each $x$ before inserting it so a number is never paired with itself.

For this kind of problem that counts the interval $[\textit{low}, \textit{high}]$, we can consider converting it into counting $[0, \textit{high}]$ and $[0, \textit{low} - 1]$, and then subtracting the latter from the former to get the answer.

In this problem, we can count how many pairs of numbers have an XOR value less than $\textit{high}+1$, and then count how many pairs of numbers have an XOR value less than $\textit{low}$. The difference between these two counts is the number of pairs whose XOR value is in the interval $[\textit{low}, \textit{high}]$.

Moreover, for array XOR counting problems, we can usually use a "0-1 Trie" to solve them.

The definition of the Trie node is as follows:

- `children[0]` and `children[1]` represent the left and right child nodes of the current node, respectively;
- $\textit{cnt}$ represents the number of numbers ending with the current node.

In the Trie, we also define the following two functions:

One function is $\textit{insert}(x)$, which inserts the number $x$ into the Trie. This function inserts the number $x$ into the "0-1 Trie" in the order of binary bits from high to low. If the current binary bit is $0$, it is inserted into the left child node, otherwise, it is inserted into the right child node. Then the count value $\textit{cnt}$ of the node is increased by $1$.

Another function is $\textit{search}(x, \textit{limit})$, which searches for the count of numbers in the Trie that have an XOR value with $x$ less than $\textit{limit}$. This function starts from the root node `node` of the Trie, traverses the binary bits of $x$ from high to low, and denotes the current binary bit of $x$ as $v$. If the current binary bit of $\textit{limit}$ is $1$, we can directly add the count value $\textit{cnt}$ of the child node that has the same binary bit $v$ as $x$ to the answer, and then move the current node to the child node that has a different binary bit $v$ from $x$, i.e., `node = node.children[v ^ 1]`. Continue to traverse the next bit. If the current binary bit of $\textit{limit}$ is $0$, we can only move the current node to the child node that has the same binary bit $v$ as $x$, i.e., `node = node.children[v]`. Continue to traverse the next bit. After traversing the binary bits of $x$, return the answer.

With the above two functions, we can solve this problem.

We traverse the array `nums`. For each number $x$, we first search in the Trie for the count of numbers that have an XOR value with $x$ less than $\textit{high}+1$, and then search in the Trie for the count of pairs that have an XOR value with $x$ less than $\textit{low}$, and add the difference between the two counts to the answer. Then insert $x$ into the Trie. Continue to traverse the next number $x$ until the array `nums` is traversed. Finally, return the answer.

The time complexity is $O(n \log M)$, and the space complexity is $O(n \log M)$, where $n$ is the length of the array $\textit{nums}$, and $M$ is the maximum value in the array $\textit{nums}$. In this problem, we directly take $\log M = 16$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums, low, high"]) --> A["初始化 0-1 字典树根节点 root 与答案 total = 0"]
    A --> B["遍历每个数 num"]
    B --> C["在树中统计异或 ≤ high 的对数减去 ≤ low-1 的对数"]
    C --> D["沿二进制高位到低位按 limit 与 num 对应位累加计数"]
    D --> E["将 num 插入 0-1 字典树并沿途累加节点计数"]
    E --> Z(["遍历结束返回 total"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1803 Count Pairs With XOR in a Range.js](./1803%20Count%20Pairs%20With%20XOR%20in%20a%20Range.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-pairs-with-xor-in-a-range/description/
 */

/**
 * @param {number[]} nums
 * @param {number} low
 * @param {number} high
 * @return {number}
 */
var countPairs = function(nums, low, high) {
  const root = new TrieNode();
  let total = 0;

  for (const num of nums) {
    total += countPairsInRange(num, high, root) - countPairsInRange(num, low - 1, root);
    insert(num, root);
  }

  return total;
};

class TrieNode {
  constructor() {
    this.children = [null, null];
    this.count = 0;
  }
}

function countPairsInRange(num, limit, root, depth = 14) {
  let count = 0;
  let node = root;
  for (let i = depth; i >= 0 && node; i--) {
    const numBit = (num >> i) & 1;
    const limitBit = (limit >> i) & 1;
    if (limitBit === 0) {
      node = node.children[numBit];
    } else {
      if (node.children[numBit]) {
        count += node.children[numBit].count;
      }
      node = node.children[numBit ^ 1];
    }
  }
  return count + (node ? node.count : 0);
}

function insert(num, root) {
  let node = root;
  for (let i = 14; i >= 0; i--) {
    const bit = (num >> i) & 1;
    if (!node.children[bit]) {
      node.children[bit] = new TrieNode();
    }
    node = node.children[bit];
    node.count++;
  }
}
```

### Go

> 源码：[1803 Count Pairs With XOR in a Range.go](./1803%20Count%20Pairs%20With%20XOR%20in%20a%20Range.go)

```go
// @desc see:https://leetcode.com/problems/count-pairs-with-xor-in-a-range/description/

type Trie struct {
	children [2]*Trie
	cnt      int
}

func newTrie() *Trie {
	return &Trie{}
}

func (this *Trie) insert(x int) {
	node := this
	for i := 15; i >= 0; i-- {
		v := (x >> i) & 1
		if node.children[v] == nil {
			node.children[v] = newTrie()
		}
		node = node.children[v]
		node.cnt++
	}
}

func (this *Trie) search(x, limit int) (ans int) {
	node := this
	for i := 15; i >= 0 && node != nil; i-- {
		v := (x >> i) & 1
		if (limit >> i & 1) == 1 {
			if node.children[v] != nil {
				ans += node.children[v].cnt
			}
			node = node.children[v^1]
		} else {
			node = node.children[v]
		}
	}
	return
}

func countPairs(nums []int, low int, high int) (ans int) {
	tree := newTrie()
	for _, x := range nums {
		ans += tree.search(x, high+1) - tree.search(x, low)
		tree.insert(x)
	}
	return
}
```

### Rust

> 源码：[1803 Count Pairs With XOR in a Range.rs](./1803%20Count%20Pairs%20With%20XOR%20in%20a%20Range.rs)

```rust
// @desc see:https://leetcode.com/problems/count-pairs-with-xor-in-a-range/description/

struct Node {
    count: u16,
    zero: u16,
    one: u16,
}

impl Solution {
    fn count_less_than(nodes: &[Node], node: &Node, high: u16, num: u16) -> u16 {
        let mut node = node;
        let mut result = 0;
        let mut probe = 1 << 14;

        loop {
            let (zero_index, one_index) = if num & probe == 0 {
                (node.zero, node.one)
            } else {
                (node.one, node.zero)
            };

            let child_index = if high & probe == 0 {
                zero_index
            } else {
                result += nodes.get(usize::from(zero_index)).map_or(0, |node| node.count);

                one_index
            };

            if let Some(child) = nodes.get(usize::from(child_index)) {
                node = child;
            } else {
                break;
            }

            probe >>= 1;
        }

        result
    }

    fn trie_insert(nodes: &mut Vec<Node>, node: &mut Node, num: u16) {
        let mut node = node;
        let mut probe = 1 << 14;
        let mut nodes_count = nodes.len() as u16;

        loop {
            node.count += 1;

            let child_index = if num & probe == 0 {
                &mut node.zero
            } else {
                &mut node.one
            };

            let child_index = if *child_index < nodes_count {
                *child_index
            } else {
                let new_child_index = nodes_count;

                *child_index = new_child_index;
                nodes_count += 1;

                nodes.push(Node {
                    count: 0,
                    zero: u16::MAX,
                    one: u16::MAX,
                });

                new_child_index
            };

            node = &mut nodes[usize::from(child_index)];

            probe >>= 1;

            if probe == 0 {
                break;
            }
        }

        node.count += 1;
    }

    pub fn count_pairs(nums: Vec<i32>, low: i32, high: i32) -> i32 {
        let low = low as u16;
        let high = high as u16;
        let mut nodes = Vec::new();

        let mut root = Node {
            count: 0,
            zero: u16::MAX,
            one: u16::MAX,
        };

        let mut result = 0;

        for num in nums {
            let num = num as u16;

            result += u32::from(
                Self::count_less_than(&nodes, &root, high + 1, num) - Self::count_less_than(&nodes, &root, low, num),
            );

            Self::trie_insert(&mut nodes, &mut root, num);
        }

        result as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1803](https://leetcode.cn/problems/count-pairs-with-xor-in-a-range/description/) · [LeetCode #1803](https://leetcode.com/problems/count-pairs-with-xor-in-a-range/description/)。
