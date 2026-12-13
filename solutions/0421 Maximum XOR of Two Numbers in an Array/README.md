# [421. 数组中两个数的最大异或值 (Maximum XOR of Two Numbers in an Array)](https://leetcode.cn/problems/maximum-xor-of-two-numbers-in-an-array/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`位运算`、`字典树`、`数组`、`哈希表`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-xor-of-two-numbers-in-an-array/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-xor-of-two-numbers-in-an-array/description/) | 源码：[JavaScript](./421%20Maximum%20XOR%20of%20Two%20Numbers%20in%20an%20Array.js) · [Go](./421%20Maximum%20XOR%20of%20Two%20Numbers%20in%20an%20Array.go) · [Rust](./421%20Maximum%20XOR%20of%20Two%20Numbers%20in%20an%20Array.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code> ，返回<em> </em><code>nums[i] XOR nums[j]</code> 的最大运算结果，其中 <code>0 ≤ i ≤ j &lt; n</code> 。</p>

<p>&nbsp;</p>

<div class="original__bRMd">
<div>
<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [3,10,5,25,2,8]
<strong>输出：</strong>28
<strong>解释：</strong>最大运算结果是 5 XOR 25 = 28.</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [14,70,53,83,49,91,36,80,92,51,66,70]
<strong>输出：</strong>127
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 2 * 10<sup>5</sup></code></li>
	<li><code>0 &lt;= nums[i] &lt;= 2<sup>31</sup> - 1</code></li>
</ul>
</div>
</div>

## 解题思路（中文）

### 方法一：前缀树

> **思考**
>
> 两两求异或最大值是 $O(n^2)$， $n$ 可达 $2\times 10^5$。异或希望从高位起尽量取相反位。
>
> 把每个数按二进制从高到低插入前缀树，查询 $x$ 时优先走向相反位，才能在该位得到 $1$。 $31$ 位足够覆盖题目范围。
>
> 先插入再建查询，或边插边查均可；对每个 $x$ 在树中走一遍，相当于在已插入的数里找最大异或对象。

题目是求两个元素的异或最大值，可以从最高位开始考虑。

我们把数组中的每个元素 $x$ 看作一个 $32$ 位的 $01$ 串，按二进制从高位到低位的顺序，插入前缀树（最低位为叶子节点）。

搜索 $x$ 时，尽量走相反的 $01$ 字符指针的策略，因为异或运算的法则是相同得 $0$，不同得 $1$，所以我们尽可能往与 $x$ 当前位相反的字符方向走，才能得到能和 $x$ 产生最大异或值的结果。

时间复杂度 $O(n \log M)$，空间复杂度 $O(n \log M)$。其中 $n$ 是数组 $\textit{nums}$ 的长度，而 $M$ 是数组中元素的最大值。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Trying every pair is $O(n^2)$ and $n$ can be $2\times 10^5$. A large XOR wants the opposite bit as early as possible.
>
> Insert each number into a binary trie from the high bit. When querying $x$, prefer the child with the flipped bit so that bit of the answer becomes $1$. Thirty-one bits cover the value range.
>
> Each query walks the trie once and is equivalent to choosing the best partner among the inserted numbers.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["初始化 best = 0 与 mask = 0"]
    A --> B["从高位 30 到 0 枚举比特位 bit"]
    B --> C["更新 mask 并收集所有 num 与 mask 的前缀到集合"]
    C --> D["设候选值 candidate = best 按位或 1 左移 bit"]
    D --> E{"集合中存在 candidate ^ prefix?"}
    E -->|"是"| F["令 best = candidate"]
    E -->|"否"| G["保持 best 不变继续下一位"]
    F --> B
    G --> B
    B -->|"枚举结束"| Z(["返回最大异或值 best"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[421 Maximum XOR of Two Numbers in an Array.js](./421%20Maximum%20XOR%20of%20Two%20Numbers%20in%20an%20Array.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-xor-of-two-numbers-in-an-array/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var findMaximumXOR = function (nums) {
  let best = 0, mask = 0;
  for (let bit = 30; bit >= 0; bit--) {
    mask |= 1 << bit;
    const prefixes = new Set();
    for (const num of nums) prefixes.add(num & mask);
    const candidate = best | (1 << bit);
    for (const prefix of prefixes) {
      if (prefixes.has(prefix ^ candidate)) {
        best = candidate;
        break;
      }
    }
  }
  return best;
};
```

### Go

> 源码：[421 Maximum XOR of Two Numbers in an Array.go](./421%20Maximum%20XOR%20of%20Two%20Numbers%20in%20an%20Array.go)

```go
// @desc see:https://leetcode.com/problems/maximum-xor-of-two-numbers-in-an-array/description/

type Trie struct {
	children [2]*Trie
}

func newTrie() *Trie {
	return &Trie{}
}

func (t *Trie) insert(x int) {
	node := t
	for i := 30; i >= 0; i-- {
		v := x >> i & 1
		if node.children[v] == nil {
			node.children[v] = newTrie()
		}
		node = node.children[v]
	}
}

func (t *Trie) search(x int) int {
	node := t
	ans := 0
	for i := 30; i >= 0; i-- {
		v := x >> i & 1
		if node.children[v^1] != nil {
			ans |= 1 << i
			node = node.children[v^1]
		} else {
			node = node.children[v]
		}
	}
	return ans
}

func findMaximumXOR(nums []int) (ans int) {
	trie := newTrie()
	for _, x := range nums {
		trie.insert(x)
		ans = max(ans, trie.search(x))
	}
	return ans
}
```

### Rust

> 源码：[421 Maximum XOR of Two Numbers in an Array.rs](./421%20Maximum%20XOR%20of%20Two%20Numbers%20in%20an%20Array.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-xor-of-two-numbers-in-an-array/description/

struct Trie {
    children: [Option<Box<Trie>>; 2],
}

impl Trie {
    fn new() -> Trie {
        Trie {
            children: [None, None],
        }
    }

    fn insert(&mut self, x: i32) {
        let mut node = self;
        for i in (0..=30).rev() {
            let v = ((x >> i) & 1) as usize;
            if node.children[v].is_none() {
                node.children[v] = Some(Box::new(Trie::new()));
            }
            node = node.children[v].as_mut().unwrap();
        }
    }

    fn search(&self, x: i32) -> i32 {
        let mut node = self;
        let mut ans = 0;
        for i in (0..=30).rev() {
            let v = ((x >> i) & 1) as usize;
            if let Some(child) = &node.children[v ^ 1] {
                ans |= 1 << i;
                node = child.as_ref();
            } else {
                node = node.children[v].as_ref().unwrap();
            }
        }
        ans
    }
}

impl Solution {
    pub fn find_maximum_xor(nums: Vec<i32>) -> i32 {
        let mut trie = Trie::new();
        let mut ans = 0;
        for &x in nums.iter() {
            trie.insert(x);
            ans = ans.max(trie.search(x));
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #421](https://leetcode.cn/problems/maximum-xor-of-two-numbers-in-an-array/description/) · [LeetCode #421](https://leetcode.com/problems/maximum-xor-of-two-numbers-in-an-array/description/)。
