# [3999. 字符串变换后的最少分组数 (Minimum Number of String Groups Through Transformations)](https://leetcode.cn/problems/minimum-number-of-string-groups-through-transformations/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`哈希表`、`双指针`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-number-of-string-groups-through-transformations/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-number-of-string-groups-through-transformations/description/) | 源码：[JavaScript](./3999%20Minimum%20Number%20of%20String%20Groups%20Through%20Transformations.js) · [Go](./3999%20Minimum%20Number%20of%20String%20Groups%20Through%20Transformations.go) · [Rust](./3999%20Minimum%20Number%20of%20String%20Groups%20Through%20Transformations.rs)

## 题目描述

<p>给你一个字符串数组 <code>words</code>。</p>

<p>定义对字符串 <code>s</code> 的一次<strong>&nbsp;变换</strong>&nbsp;如下：</p>

<ul>
	<li>令 <code>E</code> 为 <code>s</code> 中位于偶数下标处字符组成的<strong>&nbsp;子序列</strong>。</li>
	<li>令 <code>O</code> 为 <code>s</code> 中位于奇数下标处字符组成的<strong>&nbsp;子序列</strong>。</li>
	<li>分别将 <code>E</code> 和 <code>O</code> 向右循环移动<strong>&nbsp;任意</strong>&nbsp;个位置，移动次数可以为 0。</li>
	<li>将移动后的 <code>E</code> 中的字符依次放回偶数下标，将移动后的 <code>O</code> 中的字符依次放回奇数下标，从而重新构造字符串。</li>
</ul>

<p>如果一个字符串可以通过&nbsp;<strong>一次</strong>&nbsp;变换得到另一个字符串，则称这两个字符串&nbsp;<strong>等价</strong>&nbsp;。</p>

<p>将 <code>words</code> 划分为&nbsp;<strong>最少</strong>&nbsp;数量的组，并满足：</p>

<ul>
	<li>每个字符串<strong>&nbsp;恰好&nbsp;</strong>属于一个组。</li>
	<li>同一组中的任意两个字符串都&nbsp;<strong>等价</strong>。</li>
</ul>

<p>返回一个整数，表示所需的&nbsp;<strong>最少</strong>&nbsp;分组数量。</p>

<p><strong>子序列</strong>&nbsp;是指通过删除一个序列中的某些元素或不删除任何元素，并且不改变剩余元素相对顺序后得到的序列。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">words = ["ntgwz","zwntg"]</span></p>

<p><strong>输出：</strong> <span class="example-io">1</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>对于 <code>"ntgwz"</code>，偶数下标字符组成的子序列为 <code>"ngz"</code>，奇数下标字符组成的子序列为 <code>"tw"</code>。</li>
	<li>将 <code>"ngz"</code> 向右循环移动 1 位，得到 <code>"zng"</code>；将 <code>"tw"</code> 向右循环移动 1 位，得到 <code>"wt"</code>。</li>
	<li>重新构造字符串后，得到 <code>"zwntg"</code>。</li>
	<li>因此，这两个字符串等价，可以划分到同一组中。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">words = ["abc","cab","bac","acb","bca","cba"]</span></p>

<p><strong>输出：</strong> <span class="example-io">3</span></p>

<p><strong>解释：</strong></p>

<p>这些字符串可以划分为以下各组：</p>

<ul>
	<li><code>["abc","cba"]</code></li>
	<li><code>["cab","bac"]</code></li>
	<li><code>["acb","bca"]</code></li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">words = ["leet","abb","bab","deed","edde","code","bba"]</span></p>

<p><strong>输出：</strong> <span class="example-io">5</span></p>

<p><strong>解释：</strong></p>

<p>这些字符串可以划分为以下各组：</p>

<ul>
	<li><code>["abb","bba"]</code></li>
	<li><code>["deed","edde"]</code></li>
	<li><code>["leet"]</code></li>
	<li><code>["bab"]</code></li>
	<li><code>["code"]</code></li>
</ul>

<p>每组中的任意两个字符串都等价。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= words.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= words[i].length &lt;= 5 * 10<sup>5</sup></code></li>
	<li>所有 <code>words[i].length</code> 之和不超过 <code>5 * 10<sup>5</sup></code>。</li>
	<li><code>words[i]</code> 仅由小写英文字母组成。</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 一次变换分别循环移位偶下标子序列与奇下标子序列。两个串等价当且仅当它们的偶数位多重集相同且奇数位多重集相同——循环移位不改变多重集，且任意循环可达到同一多重集的任何轮换，对长度较短的一侧通常还要核对是否真能旋成。
>
> 若只比较排序后的偶串与奇串，则等价类由这两串的排序元组刻画，分组数等于不同元组个数。仓库中该题尚无实现代码，思考止于「偶/奇子序列的循环移位不变量」。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> One transform rotates the even-index subsequence and the odd-index subsequence independently. Two strings are equivalent only if those two multisets match — rotation preserves the multiset, and a rotation can realize any cyclic shift.
>
> If comparing the sorted even and odd strings is sufficient, each class is a pair of sorted tuples and the number of groups is the number of distinct pairs. This directory has no implemented solution yet; the walkthrough stops at that even/odd rotation invariant.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串数组 words"]) --> A["初始化去重集合 seen"]
    A --> B{"遍历单词 w?"}
    B -->|"否"| Z(["返回分组数 seen.size"])
    B -->|"是"| C["将 w 按奇偶下标拆分为偶子串与奇子串"]
    C --> D["双指针最小表示法分别求两子串最小循环移位"]
    D --> E["拼接规范化奇偶串键存入 seen"]
    E --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3999 Minimum Number of String Groups Through Transformations.js](./3999%20Minimum%20Number%20of%20String%20Groups%20Through%20Transformations.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-number-of-string-groups-through-transformations/description/
 */

/**
 * @param {string[]} words
 * @return {number}
 */
var minimumGroups = function(words) {
    const leastRotation = (s) => {
        const n = s.length;
        let i = 0;
        let j = 1;
        let k = 0;
        while (i < n && j < n && k < n) {
            const idx1 = i + k >= n ? i + k - n : i + k;
            const idx2 = j + k >= n ? j + k - n : j + k;
            const a = s.charCodeAt(idx1);
            const b = s.charCodeAt(idx2);
            if (a === b) {
                k++;
            } else {
                if (a > b) {
                    i += k + 1;
                } else {
                    j += k + 1;
                }
                if (i === j) j++;
                k = 0;
            }
        }
        return i < j ? i : j;
    };

    const canonical = (s) => {
        if (s.length <= 1) return s;
        const pos = leastRotation(s);
        return s.slice(pos) + s.slice(0, pos);
    };

    const seen = new Set();
    for (let idx = 0; idx < words.length; idx++) {
        const w = words[idx];
        const even = [];
        const odd = [];
        for (let i = 0; i < w.length; i++) {
            if ((i & 1) === 0) {
                even.push(w[i]);
            } else {
                odd.push(w[i]);
            }
        }
        seen.add(canonical(even.join('')) + '#' + canonical(odd.join('')));
    }
    return seen.size;
};
```

### Go

> 源码：[3999 Minimum Number of String Groups Through Transformations.go](./3999%20Minimum%20Number%20of%20String%20Groups%20Through%20Transformations.go)

```go
// @desc see:https://leetcode.com/problems/minimum-number-of-string-groups-through-transformations/description/

// 返回 s 的字典序最小的循环同构串
// 时间复杂度 O(|s|)，证明见代码末尾的注释
func smallestRepresentation(s []byte) []byte {
	n := len(s)
	s = append(s, s...)
	i := 0 // 始终指向当前最小子串的首字母下标
	j := 1 // 指向需要和 i 比较的子串的首字母下标
	for j < n {
		// 暴力比较：是 i 开头的字典序小，还是 j 开头的字典序小？
		k := 0
		for k < n && s[i+k] == s[j+k] {
			k++
		}
		if k >= n {
			// s 是个周期字符串，周期为 j-i
			// j+d 开头的子串等于 i+d 开头的子串，而这些子串我们之前已经排除了，继续遍历不会找到更小的
			break
		}

		if s[i+k] < s[j+k] { // 注：如果求字典序最大，改成 >
			// 比如从 i 开始是 "aaab"，从 j 开始是 "aaac"
			// 从 i 开始比从 j 开始更小（排除 j）
			// 此外：
			// 从 i+1 开始比从 j+1 开始更小，所以从 j+1 开始不可能是答案，排除
			// 从 i+2 开始比从 j+2 开始更小，所以从 j+2 开始不可能是答案，排除
			// ……
			// 从 i+k 开始比从 j+k 开始更小，所以从 j+k 开始不可能是答案，排除
			// 所以下一个「可能是答案」的开始位置是 j+k+1
			j += k + 1
		} else {
			// 从 j 开始比从 i 开始更小，更新 i=j（也意味着我们排除了 i）
			// 此外：
			// 从 j+1 开始比从 i+1 开始更小，所以从 i+1 开始不可能是答案，排除
			// 从 j+2 开始比从 i+2 开始更小，所以从 i+2 开始不可能是答案，排除
			// ……
			// 从 j+k 开始比从 i+k 开始更小，所以从 i+k 开始不可能是答案，排除
			// 所以把 j 跳到 i+k+1，不过这可能比 j+1 小，所以与 j+1 取 max
			// 综上所述，下一个「可能是答案」的开始位置是 max(j+1, i+k+1)
			i, j = j, max(j, i+k)+1
		}
		// 每次要么排除 k+1 个与 i 相关的位置（这样的位置至多 n 个），要么排除 k+1 个与 j 相关的位置（这样的位置至多 n 个）
		// 所以上面关于 k 的循环，∑k <= 2n，所以二重循环的总循环次数是 O(n) 的
	}
	return s[i : i+n]
}

func minimumGroups(words []string) (ans int) {
	set := map[string]struct{}{}

	for _, word := range words {
		// 按照下标的奇偶性分组
		groups := [2][]byte{}
		for i, ch := range word {
			groups[i%2] = append(groups[i%2], byte(ch))
		}

		// 分别计算偶数组和奇数组的最小表示
		s := smallestRepresentation(groups[0])
		t := smallestRepresentation(groups[1])

		set[string(append(s, t...))] = struct{}{}
	}

	return len(set)
}
```

### Rust

> 源码：[3999 Minimum Number of String Groups Through Transformations.rs](./3999%20Minimum%20Number%20of%20String%20Groups%20Through%20Transformations.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-number-of-string-groups-through-transformations/description/

use std::collections::HashSet;

impl Solution {
    fn smallest_representation(s: &[u8]) -> Vec<u8> {
        let n = s.len();
        if n == 0 {
            return Vec::new();
        }
        let mut ss = Vec::with_capacity(2 * n);
        ss.extend_from_slice(s);
        ss.extend_from_slice(s);

        let (mut i, mut j) = (0usize, 1usize);
        while j < n {
            let mut k = 0usize;
            while k < n && ss[i + k] == ss[j + k] {
                k += 1;
            }
            if k >= n {
                break;
            }
            if ss[i + k] < ss[j + k] {
                j += k + 1;
            } else {
                let next_j = j.max(i + k) + 1;
                i = j;
                j = next_j;
            }
        }
        ss[i..i + n].to_vec()
    }

    pub fn minimum_groups(words: Vec<String>) -> i32 {
        let mut set: HashSet<(Vec<u8>, Vec<u8>)> = HashSet::new();
        for word in words {
            let mut groups = [Vec::new(), Vec::new()];
            for (i, &ch) in word.as_bytes().iter().enumerate() {
                groups[i % 2].push(ch);
            }
            let s = Self::smallest_representation(&groups[0]);
            let t = Self::smallest_representation(&groups[1]);
            set.insert((s, t));
        }
        set.len() as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- Go 题解实现参考自 [EndlessCheng/codeforces-go](https://github.com/EndlessCheng/codeforces-go)。
- 题目来源：[力扣中文 #3999](https://leetcode.cn/problems/minimum-number-of-string-groups-through-transformations/description/) · [LeetCode #3999](https://leetcode.com/problems/minimum-number-of-string-groups-through-transformations/description/)。
