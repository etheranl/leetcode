# [3845. 最大子数组异或值 (Maximum Subarray XOR with Bounded Range)](https://leetcode.cn/problems/maximum-subarray-xor-with-bounded-range/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`位运算`、`字典树`、`队列`、`数组`、`前缀和`、`滑动窗口`、`单调队列`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-subarray-xor-with-bounded-range/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-subarray-xor-with-bounded-range/description/) | 源码：[JavaScript](./3845%20Maximum%20Subarray%20XOR%20with%20Bounded%20Range.js) · [Go](./3845%20Maximum%20Subarray%20XOR%20with%20Bounded%20Range.go) · [Rust](./3845%20Maximum%20Subarray%20XOR%20with%20Bounded%20Range.rs)

## 题目描述

<p>给你一个非负整数数组 <code>nums</code> 和一个整数 <code>k</code>。</p>

<p>你需要选择 <code>nums</code> 的一个&nbsp;<strong>子数组</strong>，使得该子数组中元素的&nbsp;<strong>最大值&nbsp;</strong>与&nbsp;<strong>最小值&nbsp;</strong>之间的差值不超过 <code>k</code>。这个子数组的&nbsp;<strong>值&nbsp;</strong>定义为子数组中所有元素按位异或（XOR）的结果。</p>

<p>返回一个整数，表示所选子数组可能获得的<strong>&nbsp;最大值&nbsp;</strong>。</p>

<p><strong>子数组&nbsp;</strong>是数组中任意连续、<strong>非空</strong> 的元素序列。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [5,4,5,6], k = 2</span></p>

<p><strong>输出：</strong> <span class="example-io">7</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>选择子数组 <code>[5, <u><strong>4, 5, 6</strong></u>]</code>。</li>
	<li>该子数组中最大值与最小值的差为 <code>6 - 4 = 2 &lt;= k</code>。</li>
	<li>该子数组的值为 <code>4 XOR 5 XOR 6 = 7</code>。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [5,4,5,6], k = 1</span></p>

<p><strong>输出：</strong> <span class="example-io">6</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>选择子数组 <code>[5, 4, 5, <u><strong>6</strong></u>]</code>。</li>
	<li>该子数组中最大值与最小值的差为 <code>6 - 6 = 0 &lt;= k</code>。</li>
	<li>该子数组的值为 6。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 4 * 10<sup>4</sup></code></li>
	<li><code>0 &lt;= nums[i] &lt; 2<sup>15</sup></code></li>
	<li><code>0 &lt;= k &lt; 2<sup>15</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 子数组须满足 $\max-\min \le k$，并最大化子数组异或。 $n \le 4 \times 10^4$，值域小于 $2^{15}$。
>
> 子数组异或等于两端前缀异或之差。固定右端后，合法左端构成一个 $\max-\min$ 受限的窗口，需在该窗口的前缀中查最大异或。
>
> 单调队列维护窗口最值以收缩左端；二进制 trie 按前缀异或插入、删除，并贪心走相反位查询最大异或。
>
> 右端递增时窗口与 trie 同步滑动，每个前缀进出一次。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> A subarray must satisfy $\max-\min \le k$ while maximizing its XOR. $n \le 4 \times 10^4$ and values lie below $2^{15}$.
>
> A subarray XOR is the XOR of two prefix XORs. For a fixed right end the legal left ends form a $\max-\min$ window, inside which we query the best prefix XOR.
>
> Monotonic deques shrink the window; a binary trie inserts and deletes prefix XORs and greedily takes the opposite bit.
>
> As the right end advances, the window and the trie slide together; each prefix enters and leaves once.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums 与极差上限 k"]) --> A["计算前缀异或数组 prefix 并初始化 01-Trie"]
    A --> B["右端推进并用双单调队列收缩左边界保持 max - min ≤ k"]
    B --> C["同步将划出左界的前缀从 01-Trie 删除计数"]
    C --> D["在合法窗口内的 01-Trie 上贪心走相反位查最大异或"]
    D --> E["将当前 prefix[r+1] 插入 01-Trie"]
    E --> B
    B -->|"遍历完成"| Z(["返回最大合法子数组异或值"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3845 Maximum Subarray XOR with Bounded Range.js](./3845%20Maximum%20Subarray%20XOR%20with%20Bounded%20Range.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-subarray-xor-with-bounded-range/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var maxXor = function(nums, k) {
  const n = nums.length;
  const prefix = new Int32Array(n + 1);
  for (let i = 0; i < n; i++) {
    prefix[i + 1] = prefix[i] ^ nums[i];
  }
  const cnt = new Int32Array(1 << 16);
  const update = (val, delta) => {
    let u = 1;
    for (let bit = 14; bit >= 0; bit--) {
      u = (u << 1) | ((val >> bit) & 1);
      cnt[u] += delta;
    }
  };
  const query = (val) => {
    let u = 1, res = 0;
    for (let bit = 14; bit >= 0; bit--) {
      const b = (val >> bit) & 1;
      const opp = (u << 1) | (b ^ 1);
      if (cnt[opp] > 0) {
        res |= 1 << bit;
        u = opp;
      } else {
        u = (u << 1) | b;
      }
    }
    return res;
  };

  const maxQ = new Int32Array(n);
  const minQ = new Int32Array(n);
  let maxH = 0, maxT = 0;
  let minH = 0, minT = 0;
  let left = 0, ans = 0;
  update(0, 1);

  for (let right = 0; right < n; right++) {
    const x = nums[right];
    while (maxT > maxH && nums[maxQ[maxT - 1]] <= x) maxT--;
    while (minT > minH && nums[minQ[minT - 1]] >= x) minT--;
    maxQ[maxT++] = right;
    minQ[minT++] = right;
    while (nums[maxQ[maxH]] - nums[minQ[minH]] > k) {
      if (maxQ[maxH] === left) maxH++;
      if (minQ[minH] === left) minH++;
      update(prefix[left], -1);
      left++;
    }
    const cand = query(prefix[right + 1]);
    if (cand > ans) ans = cand;
    update(prefix[right + 1], 1);
  }
  return ans;
};
```

### Go

> 源码：[3845 Maximum Subarray XOR with Bounded Range.go](./3845%20Maximum%20Subarray%20XOR%20with%20Bounded%20Range.go)

```go
// @desc see:https://leetcode.com/problems/maximum-subarray-xor-with-bounded-range/description/

type xorTrieNode struct {
	children [2]*xorTrieNode
	count    int
}

func updateTrie(root *xorTrieNode, value, delta int) {
	cur := root
	for bit := 14; bit >= 0; bit-- {
		b := (value >> bit) & 1
		if cur.children[b] == nil {
			cur.children[b] = &xorTrieNode{}
		}
		cur = cur.children[b]
		cur.count += delta
	}
}

func getMaxXor(root *xorTrieNode, value int) int {
	cur := root
	ans := 0
	for bit := 14; bit >= 0; bit-- {
		b := (value >> bit) & 1
		opp := 1 - b
		if cur.children[opp] != nil && cur.children[opp].count > 0 {
			ans |= 1 << bit
			cur = cur.children[opp]
		} else {
			cur = cur.children[b]
		}
	}
	return ans
}

func maxXor(nums []int, k int) int {
	n := len(nums)
	prefix := make([]int, n+1)
	for i, x := range nums {
		prefix[i+1] = prefix[i] ^ x
	}
	root := &xorTrieNode{}
	maxq, minq := []int{}, []int{}
	left, ans := 0, 0
	updateTrie(root, prefix[0], 1)
	for right, x := range nums {
		for len(maxq) > 0 && nums[maxq[len(maxq)-1]] <= x {
			maxq = maxq[:len(maxq)-1]
		}
		for len(minq) > 0 && nums[minq[len(minq)-1]] >= x {
			minq = minq[:len(minq)-1]
		}
		maxq = append(maxq, right)
		minq = append(minq, right)
		for nums[maxq[0]]-nums[minq[0]] > k {
			if maxq[0] == left {
				maxq = maxq[1:]
			}
			if minq[0] == left {
				minq = minq[1:]
			}
			updateTrie(root, prefix[left], -1)
			left++
		}
		ans = max(ans, getMaxXor(root, prefix[right+1]))
		updateTrie(root, prefix[right+1], 1)
	}
	return ans
}
```

### Rust

> 源码：[3845 Maximum Subarray XOR with Bounded Range.rs](./3845%20Maximum%20Subarray%20XOR%20with%20Bounded%20Range.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-subarray-xor-with-bounded-range/description/

use std::collections::VecDeque;

impl Solution {
    pub fn max_xor(nums: Vec<i32>, k: i32) -> i32 {
        struct Trie {
            ch: Vec<[usize; 2]>,
            cnt: Vec<i32>,
            max_bit: usize,
        }

        impl Trie {
            fn new(max_bit: usize) -> Self {
                Self {
                    ch: vec![[0, 0]],
                    cnt: vec![0],
                    max_bit,
                }
            }

            fn update(&mut self, val: i32, delta: i32) {
                let mut cur = 0;
                for bit in (0..=self.max_bit).rev() {
                    let b = ((val >> bit) & 1) as usize;
                    if self.ch[cur][b] == 0 {
                        self.ch[cur][b] = self.ch.len();
                        self.ch.push([0, 0]);
                        self.cnt.push(0);
                    }
                    cur = self.ch[cur][b];
                    self.cnt[cur] += delta;
                }
            }

            fn query(&self, val: i32) -> i32 {
                let mut cur = 0;
                let mut ans = 0;
                for bit in (0..=self.max_bit).rev() {
                    let b = ((val >> bit) & 1) as usize;
                    let opp = 1 - b;
                    let nxt = self.ch[cur][opp];
                    if nxt != 0 && self.cnt[nxt] > 0 {
                        ans |= 1 << bit;
                        cur = nxt;
                    } else {
                        cur = self.ch[cur][b];
                    }
                }
                ans
            }
        }

        let n = nums.len();
        let mut prefix = vec![0i32; n + 1];
        let mut or_all = 0u32;
        for (i, &x) in nums.iter().enumerate() {
            prefix[i + 1] = prefix[i] ^ x;
            or_all |= x as u32;
        }
        let max_bit = (32 - or_all.leading_zeros() as usize)
            .saturating_sub(1)
            .max(14);

        let mut trie = Trie::new(max_bit);
        let mut maxq = VecDeque::new();
        let mut minq = VecDeque::new();
        let mut left = 0usize;
        let mut ans = 0i32;

        trie.update(prefix[0], 1);
        for (right, &x) in nums.iter().enumerate() {
            while let Some(&back) = maxq.back() {
                if nums[back] <= x {
                    maxq.pop_back();
                } else {
                    break;
                }
            }
            while let Some(&back) = minq.back() {
                if nums[back] >= x {
                    minq.pop_back();
                } else {
                    break;
                }
            }
            maxq.push_back(right);
            minq.push_back(right);

            while nums[*maxq.front().unwrap()] as i64 - nums[*minq.front().unwrap()] as i64
                > k as i64
            {
                if *maxq.front().unwrap() == left {
                    maxq.pop_front();
                }
                if *minq.front().unwrap() == left {
                    minq.pop_front();
                }
                trie.update(prefix[left], -1);
                left += 1;
            }

            ans = ans.max(trie.query(prefix[right + 1]));
            trie.update(prefix[right + 1], 1);
        }

        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3845](https://leetcode.cn/problems/maximum-subarray-xor-with-bounded-range/description/) · [LeetCode #3845](https://leetcode.com/problems/maximum-subarray-xor-with-bounded-range/description/)。
