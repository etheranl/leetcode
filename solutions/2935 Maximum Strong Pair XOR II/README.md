# [2935. 找出强数对的最大异或值 II (Maximum Strong Pair XOR II)](https://leetcode.cn/problems/maximum-strong-pair-xor-ii/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`位运算`、`字典树`、`数组`、`哈希表`、`滑动窗口`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-strong-pair-xor-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-strong-pair-xor-ii/description/) | 源码：[JavaScript](./2935%20Maximum%20Strong%20Pair%20XOR%20II.js) · [Go](./2935%20Maximum%20Strong%20Pair%20XOR%20II.go) · [Rust](./2935%20Maximum%20Strong%20Pair%20XOR%20II.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong> 开始的整数数组 <code>nums</code> 。如果一对整数 <code>x</code> 和 <code>y</code> 满足以下条件，则称其为 <strong>强数对</strong> ：</p>

<ul>
	<li><code>|x - y| &lt;= min(x, y)</code></li>
</ul>

<p>你需要从 <code>nums</code> 中选出两个整数，且满足：这两个整数可以形成一个强数对，并且它们的按位异或（<code>XOR</code>）值是在该数组所有强数对中的<strong> 最大值 </strong>。</p>

<p>返回数组 <code>nums</code> 所有可能的强数对中的<strong> 最大 </strong>异或值。</p>

<p><strong>注意</strong>，你可以选择同一个整数两次来形成一个强数对。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,2,3,4,5]
<strong>输出：</strong>7
<strong>解释：</strong>数组<code> nums </code>中有 11 个强数对：(1, 1), (1, 2), (2, 2), (2, 3), (2, 4), (3, 3), (3, 4), (3, 5), (4, 4), (4, 5) 和 (5, 5) 。
这些强数对中的最大异或值是 3 XOR 4 = 7 。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [10,100]
<strong>输出：</strong>0
<strong>解释：</strong>数组<code> nums </code>中有 2 个强数对：(10, 10) 和 (100, 100) 。
这些强数对中的最大异或值是 10 XOR 10 = 0 ，数对 (100, 100) 的异或值也是 100 XOR 100 = 0 。
</pre>

<p><strong class="example">示例 3：</strong></p>

<pre>
<strong>输入：</strong>nums = [500,520,2500,3000]
<strong>输出：</strong>1020
<strong>解释：</strong>数组<code> nums </code>中有 6 个强数对：(500, 500), (500, 520), (520, 520), (2500, 2500), (2500, 3000) 和 (3000, 3000) 。
这些强数对中的最大异或值是 500 XOR 520 = 1020 ；另一个异或值非零的数对是 (5, 6) ，其异或值是 2500 XOR 3000 = 636 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 5 * 10<sup>4</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 2<sup>20</sup> - 1</code></li>
</ul>

## 解题思路（中文）

### 方法一：排序 + 0-1 字典树

> **思考**
>
> 与 I 的方法二相同，但 $n \le 5 \times 10^4$、 $\textit{nums}[i] < 2^{20}$。枚举数对不可行。 $x \le y$ 时强数对即 $y \le 2x$，排序后用双指针维护该窗口。
>
> 0-1 字典树按位从高到低走相反位以最大化异或，并用 $\textit{cnt}$ 支持删除窗口左端。每位 $21$ 层，总时间 $O(n \log A)$。

观察不等式 $|x - y| \leq \min(x, y)$，其中涉及到绝对值以及最小值，我们不妨假设 $x \leq y$，则有 $y - x \leq x$，即 $y \leq 2x$。我们可以从小到大枚举 $y$，那么 $x$ 必须满足不等式 $y \leq 2x$。

因此，我们对数组 $\textit{nums}$ 进行排序，然后从小到大枚举 $y$，利用双指针维护一个窗口，使得窗口内的元素 $x$ 满足不等式 $y \leq 2x$。我们可以使用 0-1 字典树来维护窗口内的元素，这样我们就可以在 $O(1)$ 的时间内找到窗口内的最大异或值。每一次我们将 $y$ 加入到字典树中，同时将窗口左端点不满足不等式的元素移除，这样就可以保证窗口内的元素满足不等式 $y \leq 2x$。然后从字典树中查询最大异或值，更新答案。

时间复杂度 $O(n \log M)$，空间复杂度 $O(n \log M)$。其中 $n$ 是数组 $\textit{nums}$ 的长度，而 $M$ 是数组 $\textit{nums}$ 中的最大值，本题中 $M = 2^{20}$。

## Solution Explanation (English)

### Solution 1: Sorting + Binary Trie

> **Thinking**
>
> This matches method 2 of part I, with $n \le 5 \times 10^4$ and values below $2^{20}$. Pair enumeration is impossible. For $x \le y$ a strong pair is $y \le 2x$; sort and keep that window with two pointers.
>
> A 0-1 trie walks the opposite bit to maximize XOR and uses $\textit{cnt}$ to delete the left end. Twenty-one bits give $O(n \log A)$.

Observing the inequality $|x - y| \leq \min(x, y)$, which involves absolute value and minimum value, we can assume $x \leq y$, then we have $y - x \leq x$, that is, $y \leq 2x$. We can enumerate $y$ from small to large, then $x$ must satisfy the inequality $y \leq 2x$.

Therefore, we sort the array $\textit{nums}$, and then enumerate $y$ from small to large. We use two pointers to maintain a window so that the elements $x$ in the window satisfy the inequality $y \leq 2x$. We can use a binary trie to maintain the elements in the window, so we can find the maximum XOR value in the window in $O(1)$ time. Each time we add $y$ to the trie, and remove the elements at the left end of the window that do not satisfy the inequality, this can ensure that the elements in the window satisfy the inequality $y \leq 2x$. Then query the maximum XOR value from the trie and update the answer.

The time complexity is $O(n \log M)$, and the space complexity is $O(n \log M)$, where $n$ is the length of the array $\textit{nums}$, and $M$ is the maximum value in the array $\textit{nums}$. In this problem, $M = 2^{20}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入长数组 nums"]) --> A["数组升序排序后强数对等价于 y ≤ 2x"]
    A --> B["建带计数 cnt 的 0-1 字典树并设左指针 j=0"]
    B --> C["枚举右端 y 弹出 nums[j] 小于 y/2"]
    C --> D["将 y 插入字典树并按相反位贪心查询最大异或"]
    D --> E["更新全局最大异或 ans"]
    E --> F{"遍历结束?"}
    F -->|"否"| C
    F -->|"是"| Z(["返回最大异或值 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2935 Maximum Strong Pair XOR II.js](./2935%20Maximum%20Strong%20Pair%20XOR%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-strong-pair-xor-ii/description/
 */

class Trie {
    children;
    cnt;
    constructor(){
        this.children = [
            null,
            null
        ];
        this.cnt = 0;
    }
    insert(x) {
        let node = this;
        for(let i = 20; i >= 0; i--){
            const v = x >> i & 1;
            if (node.children[v] === null) {
                node.children[v] = new Trie();
            }
            node = node.children[v];
            node.cnt++;
        }
    }
    search(x) {
        let node = this;
        let ans = 0;
        for(let i = 20; i >= 0; i--){
            const v = x >> i & 1;
            if (node.children[v ^ 1] !== null && node.children[v ^ 1].cnt > 0) {
                ans |= 1 << i;
                node = node.children[v ^ 1];
            } else {
                node = node.children[v];
            }
        }
        return ans;
    }
    remove(x) {
        let node = this;
        for(let i = 20; i >= 0; i--){
            const v = x >> i & 1;
            node = node.children[v];
            node.cnt--;
        }
    }
}
/**
 * @param {number[]} nums
 * @return {number}
 */
function maximumStrongPairXor(nums) {
    nums.sort((a, b)=>a - b);
    const tree = new Trie();
    let ans = 0;
    let i = 0;
    for (const y of nums){
        tree.insert(y);
        while(y > nums[i] * 2){
            tree.remove(nums[i++]);
        }
        ans = Math.max(ans, tree.search(y));
    }
    return ans;
}
```

### Go

> 源码：[2935 Maximum Strong Pair XOR II.go](./2935%20Maximum%20Strong%20Pair%20XOR%20II.go)

```go
// @desc see:https://leetcode.com/problems/maximum-strong-pair-xor-ii/description/

type Trie struct {
	children [2]*Trie
	cnt      int
}

func newTrie() *Trie {
	return &Trie{}
}

func (t *Trie) insert(x int) {
	node := t
	for i := 20; i >= 0; i-- {
		v := (x >> uint(i)) & 1
		if node.children[v] == nil {
			node.children[v] = newTrie()
		}
		node = node.children[v]
		node.cnt++
	}
}

func (t *Trie) search(x int) int {
	node := t
	ans := 0
	for i := 20; i >= 0; i-- {
		v := (x >> uint(i)) & 1
		if node.children[v^1] != nil && node.children[v^1].cnt > 0 {
			ans |= 1 << uint(i)
			node = node.children[v^1]
		} else {
			node = node.children[v]
		}
	}
	return ans
}

func (t *Trie) remove(x int) {
	node := t
	for i := 20; i >= 0; i-- {
		v := (x >> uint(i)) & 1
		node = node.children[v]
		node.cnt--
	}
}

func maximumStrongPairXor(nums []int) (ans int) {
	sort.Ints(nums)
	tree := newTrie()
	i := 0
	for _, y := range nums {
		tree.insert(y)
		for ; y > nums[i]*2; i++ {
			tree.remove(nums[i])
		}
		ans = max(ans, tree.search(y))
	}
	return ans
}
```

### Rust

> 源码：[2935 Maximum Strong Pair XOR II.rs](./2935%20Maximum%20Strong%20Pair%20XOR%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-strong-pair-xor-ii/description/

struct Trie {
    children: Vec<[usize; 2]>,
    cnt: Vec<i32>,
}

impl Trie {
    fn new() -> Self {
        Self {
            children: vec![[0, 0]],
            cnt: vec![0],
        }
    }

    fn insert(&mut self, x: i32) {
        let mut node = 0;
        for i in (0..=29).rev() {
            let v = ((x >> i) & 1) as usize;
            if self.children[node][v] == 0 {
                self.children[node][v] = self.children.len();
                self.children.push([0, 0]);
                self.cnt.push(0);
            }
            node = self.children[node][v];
            self.cnt[node] += 1;
        }
    }

    fn remove(&mut self, x: i32) {
        let mut node = 0;
        for i in (0..=29).rev() {
            let v = ((x >> i) & 1) as usize;
            node = self.children[node][v];
            self.cnt[node] -= 1;
        }
    }

    fn search(&self, x: i32) -> i32 {
        let mut node = 0;
        let mut ans = 0;
        for i in (0..=29).rev() {
            let v = ((x >> i) & 1) as usize;
            let nxt = self.children[node][v ^ 1];
            if nxt != 0 && self.cnt[nxt] > 0 {
                ans |= 1 << i;
                node = nxt;
            } else {
                node = self.children[node][v];
            }
        }
        ans
    }
}

impl Solution {
    pub fn maximum_strong_pair_xor(mut nums: Vec<i32>) -> i32 {
        nums.sort_unstable();
        let mut tree = Trie::new();
        let mut i = 0;
        let mut ans = 0;
        for &y in &nums {
            tree.insert(y);
            while (y as i64) > (nums[i] as i64) * 2 {
                tree.remove(nums[i]);
                i += 1;
            }
            ans = ans.max(tree.search(y));
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2935](https://leetcode.cn/problems/maximum-strong-pair-xor-ii/description/) · [LeetCode #2935](https://leetcode.com/problems/maximum-strong-pair-xor-ii/description/)。
