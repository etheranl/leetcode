# [1923. 最长公共子路径 (Longest Common Subpath)](https://leetcode.cn/problems/longest-common-subpath/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`二分查找`、`后缀数组`、`哈希函数`、`滚动哈希`
>
> [力扣中文题面](https://leetcode.cn/problems/longest-common-subpath/description/) · [LeetCode 英文题面](https://leetcode.com/problems/longest-common-subpath/description/) | 源码：[JavaScript](./1923%20Longest%20Common%20Subpath.js) · [Go](./1923%20Longest%20Common%20Subpath.go) · [Rust](./1923%20Longest%20Common%20Subpath.rs)

## 题目描述

<p>一个国家由 <code>n</code> 个编号为 <code>0</code> 到 <code>n - 1</code> 的城市组成。在这个国家里，<strong>每两个</strong> 城市之间都有一条道路连接。</p>

<p>总共有 <code>m</code> 个编号为 <code>0</code> 到 <code>m - 1</code> 的朋友想在这个国家旅游。他们每一个人的路径都会包含一些城市。每条路径都由一个整数数组表示，每个整数数组表示一个朋友按顺序访问过的城市序列。同一个城市在一条路径中可能 <strong>重复</strong> 出现，但同一个城市在一条路径中不会连续出现。</p>

<p>给你一个整数 <code>n</code> 和二维数组 <code>paths</code> ，其中 <code>paths[i]</code> 是一个整数数组，表示第 <code>i</code> 个朋友走过的路径，请你返回 <strong>每一个</strong> 朋友都走过的 <strong>最长公共子路径</strong> 的长度，如果不存在公共子路径，请你返回 <code>0</code> 。</p>

<p>一个 <strong>子路径</strong> 指的是一条路径中连续的城市序列。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>n = 5, paths = [[0,1,<strong>2,3</strong>,4],
                     [<strong>2,3</strong>,4],
                     [4,0,1,<strong>2,3</strong>]]
<b>输出：</b>2
<b>解释：</b>最长公共子路径为 [2,3] 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>n = 3, paths = [[0],[1],[2]]
<b>输出：</b>0
<b>解释：</b>三条路径没有公共子路径。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<b>输入：</b>n = 5, paths = [[<strong>0</strong>,1,2,3,4],
                     [4,3,2,1,<strong>0</strong>]]
<b>输出：</b>1
<b>解释：</b>最长公共子路径为 [0]，[1]，[2]，[3] 和 [4] 。它们长度都为 1 。</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 <= n <= 10<sup>5</sup></code></li>
	<li><code>m == paths.length</code></li>
	<li><code>2 <= m <= 10<sup>5</sup></code></li>
	<li><code>sum(paths[i].length) <= 10<sup>5</sup></code></li>
	<li><code>0 <= paths[i][j] < n</code></li>
	<li><code>paths[i]</code> 中同一个城市不会连续重复出现。</li>
</ul>

## 解题思路（中文）

### 方法一：字符串哈希

> **思考**
>
> 公共子路径越长越难同时出现，长度具有单调性；但路径总长可达 $10^5$，不能对每个长度做二次比较。
>
> 对长度 $k$ 做二分，用滚动哈希把每条路径的长度为 $k$ 的子段映射为整数，再统计同时出现在全部 $m$ 条路径中的哈希。存在则尝试更长。
>
> 预处理幂与前缀哈希后，单次判定近似线性，总时间多一个对数因子。

**字符串哈希**是把一个任意长度的字符串映射成一个非负整数，并且其冲突的概率几乎为 0。字符串哈希用于计算字符串哈希值，快速判断两个字符串是否相等。

取一固定值 BASE，把字符串看作是 BASE 进制数，并分配一个大于 0 的数值，代表每种字符。一般来说，我们分配的数值都远小于 BASE。例如，对于小写字母构成的字符串，可以令 a=1, b=2, ..., z=26。取一固定值 MOD，求出该 BASE 进制对 M 的余数，作为该字符串的 hash 值。

一般来说，取 BASE=131 或者 BASE=13331，此时 hash 值产生的冲突概率极低。只要两个字符串 hash 值相同，我们就认为两个字符串是相等的。通常 MOD 取 2^64，C++ 里，可以直接使用 unsigned long long 类型存储这个 hash 值，在计算时不处理算术溢出问题，产生溢出时相当于自动对 2^64 取模，这样可以避免低效取模运算。

除了在极特殊构造的数据上，上述 hash 算法很难产生冲突，一般情况下上述 hash 算法完全可以出现在题目的标准答案中。我们还可以多取一些恰当的 BASE 和 MOD 的值（例如大质数），多进行几组 hash 运算，当结果都相同时才认为原字符串相等，就更加难以构造出使这个 hash 产生错误的数据。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> A longer common subpath is harder to realize, so the feasible length is monotone. Comparing raw segments for every length is too slow on total length $10^5$.
>
> Binary-search $k$ and rolling-hash every window of length $k$ on each path. If some hash appears in all $m$ paths, a longer $k$ may exist.
>
> Prefix hashes and powers make each check nearly linear, times a logarithmic number of searches.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入城数 n 与多条路径 paths"]) --> A["按最短路径长度设二分上界 r，下界 l=0"]
    A --> B{"l ≤ r?"}
    B -->|"否"| Z(["返回最长公共子路径长度 r"])
    B -->|"是"| C["取 mid=(l+r)/2，对每条路径用双哈希计算长度 mid 的子段哈希集"]
    C --> D{"所有路径的哈希集合是否存在公共交集?"}
    D -->|"是"| E["可行尝试更长: l=mid+1"]
    D -->|"否"| F["无公共子段缩短: r=mid-1"]
    E --> B
    F --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1923 Longest Common Subpath.js](./1923%20Longest%20Common%20Subpath.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/longest-common-subpath/description/
 */

/**
 * @param {number} n
 * @param {number[][]} paths
 * @return {number}
 */
var longestCommonSubpath = function(n, paths) {
  if (paths.length === 0) return 0;

  paths.sort((a, b) => a.length - b.length);

  let left = 0;
  let right = paths[0].length;

  while (left <= right) {
    const mid = Math.floor((left + right) / 2);

    if (checkCommonSubpathExists(paths, mid)) {
      left = mid + 1;
    } else {
      right = mid - 1;
    }
  }

  return right;
};

function checkCommonSubpathExists(paths, length) {
  if (length === 0) return true;

  const firstPath = paths[0];

  if (firstPath.length < length) return false;

  const prime = 1000000007;
  const base = 100003;

  let highestPower = 1;
  for (let i = 0; i < length - 1; i++) {
    highestPower = (highestPower * base) % prime;
  }

  let hashToPositions = new Map();

  let hash = 0;
  for (let i = 0; i < length; i++) {
    hash = (hash * base + firstPath[i]) % prime;
  }

  if (!hashToPositions.has(hash)) {
    hashToPositions.set(hash, []);
  }
  hashToPositions.get(hash).push(0);

  for (let i = 1; i <= firstPath.length - length; i++) {
    hash = ((hash - firstPath[i - 1] * highestPower % prime + prime)
           % prime * base + firstPath[i + length - 1]) % prime;

    if (!hashToPositions.has(hash)) {
      hashToPositions.set(hash, []);
    }
    hashToPositions.get(hash).push(i);
  }

  for (let pathIdx = 1; pathIdx < paths.length; pathIdx++) {
    const path = paths[pathIdx];

    if (path.length < length) return false;

    const newHashToPositions = new Map();
    hash = 0;
    for (let i = 0; i < length; i++) {
      hash = (hash * base + path[i]) % prime;
    }

    if (hashToPositions.has(hash)) {
      const positions = hashToPositions.get(hash);
      for (const pos of positions) {
        let isMatch = true;
        for (let j = 0; j < length; j++) {
          if (firstPath[pos + j] !== path[j]) {
            isMatch = false;
            break;
          }
        }

        if (isMatch) {
          if (!newHashToPositions.has(hash)) {
            newHashToPositions.set(hash, []);
          }
          newHashToPositions.get(hash).push(pos);
          break;
        }
      }
    }

    for (let i = 1; i <= path.length - length; i++) {
      hash = ((hash - path[i - 1] * highestPower % prime + prime)
              % prime * base + path[i + length - 1]) % prime;

      if (hashToPositions.has(hash)) {
        const positions = hashToPositions.get(hash);
        for (const pos of positions) {
          let isMatch = true;
          for (let j = 0; j < length; j++) {
            if (firstPath[pos + j] !== path[i + j]) {
              isMatch = false;
              break;
            }
          }

          if (isMatch) {
            if (!newHashToPositions.has(hash)) {
              newHashToPositions.set(hash, []);
            }
            newHashToPositions.get(hash).push(pos);
            break;
          }
        }
      }
    }

    if (newHashToPositions.size === 0) return false;

    hashToPositions = newHashToPositions;
  }

  return hashToPositions.size > 0;
}
```

### Go

> 源码：[1923 Longest Common Subpath.go](./1923%20Longest%20Common%20Subpath.go)

```go
// @desc see:https://leetcode.com/problems/longest-common-subpath/description/

import (
	"index/suffixarray"
	"reflect"
	"sort"
	"unsafe"
)
func longestCommonSubpath(_ int, paths [][]int) (ans int) {
	a := []int{}
	minLen := int(1e9) // 二分右边界
	for _, p := range paths {
		minLen = min(minLen, len(p))
		a = append(a, 1e9) // 用一个不存在 paths 中的数拼接所有路径
		a = append(a, p...)
	}
	n, m := len(a), len(paths)

	// 标记每个元素属于哪条路径
	ids := make([]int, n)
	id := -1
	for i, v := range a {
		if v == 1e9 {
			id++
			ids[i] = m
		} else {
			ids[i] = id
		}
	}

	// 构建 a 的后缀数组和高度数组
	s := make([]byte, 0, n*4)
	for _, v := range a {
		s = append(s, byte(v>>24), byte(v>>16), byte(v>>8), byte(v))
	}
	_sa := *(*[]int32)(unsafe.Pointer(reflect.ValueOf(suffixarray.New(s)).Elem().FieldByName("sa").Field(0).UnsafeAddr()))
	sa := make([]int32, 0, n)
	for _, v := range _sa {
		if v&3 == 0 {
			sa = append(sa, v>>2)
		}
	}
	rank := make([]int, n)
	for i := range rank {
		rank[sa[i]] = i
	}
	height := make([]int, n)
	h := 0
	for i, rk := range rank {
		if h > 0 {
			h--
		}
		if rk > 0 {
			for j := int(sa[rk-1]); i+h < n && j+h < n && a[i+h] == a[j+h]; h++ {
			}
		}
		height[rk] = h
	}

	// 二分求答案
	return sort.Search(minLen, func(limit int) bool {
		limit++
		vis := make([]int, m)
		for i := 1; i < n; i++ {
			if height[i] < limit {
				continue
			}
			cnt := 0
			for st := i; i < n && height[i] >= limit; i++ {
				// 检查 sa[i] 和 sa[i-1]
				if j := ids[sa[i]]; j < m && vis[j] != st {
					vis[j] = st
					cnt++
				}
				if j := ids[sa[i-1]]; j < m && vis[j] != st {
					vis[j] = st
					cnt++
				}
			}
			// 连续 m 个属于不同路径的后缀长度均不小于 limit
			if cnt == m {
				return false
			}
		}
		return true
	})
}

func min(a, b int) int {
	if a < b {
		return a
	}
	return b
}
```

### Rust

> 源码：[1923 Longest Common Subpath.rs](./1923%20Longest%20Common%20Subpath.rs)

```rust
// @desc see:https://leetcode.com/problems/longest-common-subpath/description/

impl Solution {
    pub fn longest_common_subpath(n: i32, paths: Vec<Vec<i32>>) -> i32 {
        0
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Go 题解实现参考自 [EndlessCheng/codeforces-go](https://github.com/EndlessCheng/codeforces-go)。
- Rust 题解实现参考自 [tan-wei/leetcode-rust](https://github.com/tan-wei/leetcode-rust)。
- 题目来源：[力扣中文 #1923](https://leetcode.cn/problems/longest-common-subpath/description/) · [LeetCode #1923](https://leetcode.com/problems/longest-common-subpath/description/)。
