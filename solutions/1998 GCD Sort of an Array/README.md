# [1998. 数组的最大公因数排序 (GCD Sort of an Array)](https://leetcode.cn/problems/gcd-sort-of-an-array/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`并查集`、`数组`、`数学`、`最大公约数`、`数论`、`排序`、`质因数分解`、`欧几里得算法`
>
> [力扣中文题面](https://leetcode.cn/problems/gcd-sort-of-an-array/description/) · [LeetCode 英文题面](https://leetcode.com/problems/gcd-sort-of-an-array/description/) | 源码：[JavaScript](./1998%20GCD%20Sort%20of%20an%20Array.js) · [Go](./1998%20GCD%20Sort%20of%20an%20Array.go) · [Rust](./1998%20GCD%20Sort%20of%20an%20Array.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code> ，你可以在 <code>nums</code> 上执行下述操作 <strong>任意次</strong> ：</p>

<ul>
	<li>如果 <code>gcd(nums[i], nums[j]) &gt; 1</code> ，交换 <code>nums[i]</code> 和 <code>nums[j]</code> 的位置。其中 <code>gcd(nums[i], nums[j])</code> 是&nbsp;<code>nums[i]</code> 和 <code>nums[j]</code> 的最大公因数。</li>
</ul>

<p>如果能使用上述交换方式将 <code>nums</code> 按 <strong>非递减顺序</strong> 排列，返回 <code>true</code> ；否则，返回 <code>false</code> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [7,21,3]
<strong>输出：</strong>true
<strong>解释：</strong>可以执行下述操作完成对 [7,21,3] 的排序：
- 交换 7 和 21 因为 gcd(7,21) = 7 。nums = [<u><strong>21</strong></u>,<u><strong>7</strong></u>,3]
- 交换 21 和 3 因为 gcd(21,3) = 3 。nums = [<u><strong>3</strong></u>,7,<u><strong>21</strong></u>]
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [5,2,6,2]
<strong>输出：</strong>false
<strong>解释：</strong>无法完成排序，因为 5 不能与其他元素交换。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>nums = [10,5,9,3,15]
<strong>输出：</strong>true
<strong>解释：</strong>
可以执行下述操作完成对 [10,5,9,3,15] 的排序：
- 交换 10 和 15 因为 gcd(10,15) = 5 。nums = [<u><strong>15</strong></u>,5,9,3,<u><strong>10</strong></u>]
- 交换 15 和 3 因为 gcd(15,3) = 3 。nums = [<u><strong>3</strong></u>,5,9,<u><strong>15</strong></u>,10]
- 交换 10 和 15 因为 gcd(10,15) = 5 。nums = [3,5,9,<u><strong>10</strong></u>,<u><strong>15</strong></u>]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 3 * 10<sup>4</sup></code></li>
	<li><code>2 &lt;= nums[i] &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 若两数最大公因数大于 $1$ 则可交换，问能否排成非降序。传递闭包下，共享质因子的数属于同一可交换连通块。 $n$ 与值达 $10^5$，两两求 $\gcd$ 不可行。
>
> 线性筛列出每个数的质因子，并查集把数值与其质因子合并。排序后若某位置的原值与目标值不在同一连通块，则无法换到该位。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Two numbers may be swapped if their gcd exceeds $1$; we ask whether the array can become sorted. Numbers that share a prime factor lie in one swap component. Pairwise gcd is too slow for values up to $10^5$.
>
> Sieve each value's primes and union the value with those primes. After sorting, a mismatch whose two numbers are in different components cannot be swapped into place.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["预处理每个数的最小质因子 minPrime 并初始化并查集"]
    A --> B["对每个元素 x 分解质因子 p，将 x 与 p 在并查集中合并"]
    B --> C["复制并升序排序原数组得到 sortedNums"]
    C --> D["逐位比较下标 i 的 nums[i] 与 sortedNums[i]"]
    D --> E{"find(nums[i]) == find(sortedNums[i])?"}
    E -->|"否"| F(["处于不同连通块无法交换，返回 false"])
    E -->|"是"| D
    D -->|"全部匹配"| Z(["返回 true"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1998 GCD Sort of an Array.js](./1998%20GCD%20Sort%20of%20an%20Array.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/gcd-sort-of-an-array/description/
 */

/**
 * @param {number[]} nums
 * @return {boolean}
 */
var gcdSort = function(nums) {
  const maxNum = Math.max(...nums);
  const parent = new Array(maxNum + 1).fill().map((_, i) => i);
  const minPrime = new Array(maxNum + 1).fill(0);
  for (let i = 2; i <= maxNum; i++) {
    if (minPrime[i] === 0) {
      for (let j = i; j <= maxNum; j += i) {
        minPrime[j] = i;
      }
    }
  }

  const groups = new Map();
  for (const num of nums) {
    let curr = num;
    const primes = new Set();
    while (curr > 1) {
      const prime = minPrime[curr];
      primes.add(prime);
      curr /= prime;
    }
    for (const prime of primes) {
      if (!groups.has(prime)) groups.set(prime, []);
      groups.get(prime).push(num);
    }
  }

  for (const numbers of groups.values()) {
    for (let i = 1; i < numbers.length; i++) {
      union(numbers[i - 1], numbers[i], parent);
    }
  }

  const sorted = [...nums].sort((a, b) => a - b);
  for (let i = 0; i < nums.length; i++) {
    if (find(nums[i], parent) !== find(sorted[i], parent)) {
      return false;
    }
  }

  return true;

  function find(x, parent) {
    if (parent[x] !== x) parent[x] = find(parent[x], parent);
    return parent[x];
  }

  function union(x, y, parent) {
    parent[find(x, parent)] = find(y, parent);
  }
};
```

### Go

> 源码：[1998 GCD Sort of an Array.go](./1998%20GCD%20Sort%20of%20an%20Array.go)

```go
// @desc see:https://leetcode.com/problems/gcd-sort-of-an-array/description/

var p []int

func gcdSort(nums []int) bool {
	n := 100010
	p = make([]int, n)
	for i := 0; i < n; i++ {
		p[i] = i
	}
	mx := 0
	for _, num := range nums {
		mx = max(mx, num)
	}
	f := make([][]int, mx+1)
	for i := 2; i <= mx; i++ {
		if len(f[i]) > 0 {
			continue
		}
		for j := i; j <= mx; j += i {
			f[j] = append(f[j], i)
		}
	}
	for _, i := range nums {
		for _, j := range f[i] {
			p[find(i)] = find(j)
		}
	}
	s := make([]int, len(nums))
	for i, num := range nums {
		s[i] = num
	}
	sort.Ints(s)
	for i, num := range nums {
		if s[i] != num && find(s[i]) != find(num) {
			return false
		}
	}
	return true
}

func find(x int) int {
	if p[x] != x {
		p[x] = find(p[x])
	}
	return p[x]
}
```

### Rust

> 源码：[1998 GCD Sort of an Array.rs](./1998%20GCD%20Sort%20of%20an%20Array.rs)

```rust
// @desc see:https://leetcode.com/problems/gcd-sort-of-an-array/description/

use std::cell::Cell;
use std::collections::hash_map::Entry;
use std::collections::{HashMap, HashSet};
use std::hash::{BuildHasherDefault, DefaultHasher};
use std::num::NonZeroU32;
use std::ptr;

type State = (Cell<u32>, Cell<u32>);

impl Solution {
    fn get_min_factors(max: u32) -> Box<[NonZeroU32]> {
        let mut result = vec![NonZeroU32::MAX; (max + 1) as usize].into_boxed_slice();
        let middle = max.isqrt();

        for i in 2..=middle {
            let i = NonZeroU32::new(i).unwrap();
            let i_usize = i.get() as usize;

            if result[i_usize] == NonZeroU32::MAX {
                let mut j = (i.get() * i.get()) as usize;

                while let Some(state) = result.get_mut(j) {
                    if *state == NonZeroU32::MAX {
                        *state = i;
                    }

                    j += i_usize;
                }
            }
        }

        result
    }

    fn get_prime_factors(min_factors: &[NonZeroU32], mut num: u32, mut f: impl FnMut(u32)) {
        let mut min_factor = min_factors[num as usize];

        while min_factor != NonZeroU32::MAX {
            f(min_factor.get());

            loop {
                num /= min_factor;

                let next_min_factor = min_factors[num as usize];

                if next_min_factor != min_factor {
                    min_factor = next_min_factor;

                    break;
                }
            }
        }

        f(num);
    }

    fn get_node(union_find: &[State], state: &State) -> u32 {
        ((ptr::from_ref(state) as usize - union_find.as_ptr() as usize) / size_of::<State>()) as _
    }

    fn find_root_helper<'a>(union_find: &'a [State], state: &'a State) -> &'a State {
        let parent = state.0.get();

        union_find.get(parent as usize).map_or(state, |parent_state| {
            let root = Self::find_root_helper(union_find, parent_state);

            state.0.set(Self::get_node(union_find, root));

            root
        })
    }

    fn find_root(union_find: &[State], node: u32) -> &State {
        let state = &union_find[node as usize];

        Self::find_root_helper(union_find, state)
    }

    fn union(union_find: &[State], left: u32, right: u32) {
        let left_root = Self::find_root(union_find, left);
        let right_root = Self::find_root(union_find, right);

        if !ptr::eq(left_root, right_root) {
            let left_rank = left_root.1.get();
            let right_rank = right_root.1.get();

            if left_rank < right_rank {
                left_root.0.set(Self::get_node(union_find, right_root));
            } else {
                if left_rank == right_rank {
                    left_root.1.set(left_rank + 1);
                }

                right_root.0.set(Self::get_node(union_find, left_root));
            }
        }
    }

    pub fn gcd_sort(nums: Vec<i32>) -> bool {
        type StableHasher = BuildHasherDefault<DefaultHasher>;

        let nums = nums.into_iter().map(i32::cast_unsigned).collect::<Vec<_>>();
        let nums_set = nums.iter().copied().collect::<HashSet<_, StableHasher>>();
        let max_num = nums_set.iter().copied().max().unwrap();
        let min_factors = Self::get_min_factors(max_num);
        let mut factors = HashMap::<_, Vec<_>, _>::with_hasher(StableHasher::default());

        for num in nums_set {
            Self::get_prime_factors(&min_factors, num, |factor| match factors.entry(factor) {
                Entry::Occupied(entry) => entry.into_mut().push(num),
                Entry::Vacant(entry) => {
                    entry.insert(vec![num]);
                }
            });
        }

        let union_find = vec![(Cell::new(u32::MAX), Cell::new(0)); (max_num + 1) as _].into_boxed_slice();

        for group in factors.into_values() {
            let mut iter = group.iter().copied();
            let first = iter.next().unwrap();

            for num in iter {
                Self::union(&union_find, first, num);
            }
        }

        let mut nums_2 = nums.clone();

        nums_2.sort_unstable();

        nums.iter().zip(&nums_2).all(|(&lhs, &rhs)| {
            let left_root = Self::find_root(&union_find, lhs);
            let right_root = Self::find_root(&union_find, rhs);

            ptr::eq(left_root, right_root)
        })
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1998](https://leetcode.cn/problems/gcd-sort-of-an-array/description/) · [LeetCode #1998](https://leetcode.com/problems/gcd-sort-of-an-array/description/)。
