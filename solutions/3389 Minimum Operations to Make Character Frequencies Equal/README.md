# [3389. 使字符频率相等的最少操作次数 (Minimum Operations to Make Character Frequencies Equal)](https://leetcode.cn/problems/minimum-operations-to-make-character-frequencies-equal/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`哈希表`、`字符串`、`动态规划`、`计数`、`枚举`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-operations-to-make-character-frequencies-equal/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-operations-to-make-character-frequencies-equal/description/) | 源码：[JavaScript](./3389%20Minimum%20Operations%20to%20Make%20Character%20Frequencies%20Equal.js) · [Go](./3389%20Minimum%20Operations%20to%20Make%20Character%20Frequencies%20Equal.go) · [Rust](./3389%20Minimum%20Operations%20to%20Make%20Character%20Frequencies%20Equal.rs)

## 题目描述

<p>给你一个字符串&nbsp;<code>s</code>&nbsp;。</p>

<p>如果字符串 <code>t</code>&nbsp;中的字符出现次数相等，那么我们称&nbsp;<code>t</code>&nbsp;为 <strong>好的</strong>&nbsp;。</p>

<p>你可以执行以下操作 <strong>任意次</strong>&nbsp;：</p>

<ul>
	<li>从&nbsp;<code>s</code>&nbsp;中删除一个字符。</li>
	<li>往&nbsp;<code>s</code>&nbsp;中添加一个字符。</li>
	<li>将&nbsp;<code>s</code>&nbsp;中一个字母变成字母表中下一个字母。</li>
</ul>

<p><b>注意</b>&nbsp;，第三个操作不能将&nbsp;<code>'z'</code>&nbsp;变为&nbsp;<code>'a'</code>&nbsp;。</p>

<p>请你返回将 <code>s</code>&nbsp;变 <strong>好</strong>&nbsp;的 <strong>最少</strong>&nbsp;操作次数。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>s = "acab"</span></p>

<p><span class="example-io"><b>输出：</b>1</span></p>

<p><b>解释：</b></p>

<p>删掉一个字符&nbsp;<code>'a'</code>&nbsp;，<code>s</code>&nbsp;变为好的。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>s = "wddw"</span></p>

<p><span class="example-io"><b>输出：</b>0</span></p>

<p><strong>解释：</strong></p>

<p><code>s</code>&nbsp;一开始就是好的，所以不需要执行任何操作。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>s = "aaabc"</span></p>

<p><span class="example-io"><b>输出：</b>2</span></p>

<p><strong>解释：</strong></p>

<p>通过以下操作，将&nbsp;<code>s</code>&nbsp;变好：</p>

<ul>
	<li>将一个&nbsp;<code>'a'</code>&nbsp;变为&nbsp;<code>'b'</code>&nbsp;。</li>
	<li>往 <code>s</code>&nbsp;中插入一个&nbsp;<code>'c'</code>&nbsp;。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 2&nbsp;* 10<sup>4</sup></code></li>
	<li><code>s</code>&nbsp;只包含小写英文字母。</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 通过增删改字母使 $26$ 个频率要么为 $0$ 要么同为某个 $t$。 $|s| \le 2 \times 10^4$，可枚举目标 $t$，再对排序后的频率做分配。
>
> 改一个字母等价于从某频次挪到另一频次，增删则单独计价。对每个 $t$ 用 DP 或贪心把当前频率匹配到「保留 $t$ 或清零」。
>
> 取所有 $t$ 的最小操作数。 $t$ 不超过最大频率，枚举量可接受。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> By inserting, deleting, or changing letters we want every frequency to be $0$ or a common $t$. With $|s| \le 2 \times 10^4$ we try each $t$ and assign the $26$ counts.
>
> A change moves one count to another; inserts and deletes are charged separately. For a fixed $t$ we match each frequency to “keep $t$ or drop to zero”.
>
> The answer is the best $t$. $t$ need not exceed the largest frequency, so the enumeration is small.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s"]) --> A["统计 26 个字母出现频次 cnt"]
    A --> B["枚举目标出现次数 t ∈ [0, maxCnt]"]
    B --> C["从字母 a 到 z 跑 DP 计算转为 0 或 t 的代价"]
    C --> D["允许将多余字符转为相邻下一个字母复用"]
    D --> E["记录所有目标 t 下的最小总操作数"]
    E --> Z(["返回全局最少操作次数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3389 Minimum Operations to Make Character Frequencies Equal.js](./3389%20Minimum%20Operations%20to%20Make%20Character%20Frequencies%20Equal.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-operations-to-make-character-frequencies-equal/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
var makeStringGood = function(s) {
  const n = s.length;
  const cnt = new Int32Array(26);
  for (let i = 0; i < n; i++) {
    cnt[s.charCodeAt(i) - 97]++;
  }

  let mn = n;
  let mx = 0;
  for (let i = 0; i < 26; i++) {
    if (cnt[i] > 0) {
      if (cnt[i] < mn) mn = cnt[i];
      if (cnt[i] > mx) mx = cnt[i];
    }
  }

  let res = n;
  for (let f = mn; f <= mx; f++) {
    let dp1 = 0;
    let dp2 = 0;
    for (let i = 0; i < 26; i++) {
      const c = cnt[i];
      if (c === 0) continue;
      let newDp1;
      let newDp2;
      const bestPrev = dp1 < dp2 ? dp1 : dp2;
      if (c >= f) {
        newDp1 = n;
        newDp2 = bestPrev + (c - f);
      } else {
        const prevC = i > 0 ? cnt[i - 1] : 0;
        const free = prevC >= f ? prevC - f : prevC;
        const need = f - c;
        const opt1 = bestPrev + need;
        const opt2 = dp2 + (need > free ? need - free : 0);
        newDp1 = opt1 < opt2 ? opt1 : opt2;
        newDp2 = bestPrev + c;
      }
      dp1 = newDp1;
      dp2 = newDp2;
    }
    const cur = dp1 < dp2 ? dp1 : dp2;
    if (cur < res) res = cur;
  }
  return res;
};
```

### Go

> 源码：[3389 Minimum Operations to Make Character Frequencies Equal.go](./3389%20Minimum%20Operations%20to%20Make%20Character%20Frequencies%20Equal.go)

```go
// @desc see:https://leetcode.com/problems/minimum-operations-to-make-character-frequencies-equal/description/

import "slices"
func makeStringGood(s string) int {
	cnt := [26]int{}
	for _, b := range s {
		cnt[b-'a']++
	}

	targets := map[int]struct{}{}
	targets[cnt[0]] = struct{}{}
	for i := 1; i < len(cnt); i++ {
		x, y := cnt[i-1], cnt[i]
		targets[y] = struct{}{}
		targets[x+y] = struct{}{}
		targets[(x+y)/2] = struct{}{}
		targets[(x+y+1)/2] = struct{}{}
	}

	ans := len(s) // target = 0 时的答案
	f := [27]int{}
	for target := range targets {
		f[25] = min(cnt[25], abs(cnt[25]-target))
		for i := 24; i >= 0; i-- {
			x := cnt[i]
			if x == 0 {
				f[i] = f[i+1]
				continue
			}
			// 单独操作 x（变成 target 或 0）
			f[i] = f[i+1] + min(x, abs(x-target))
			// x 变成 target 或 0，y 变成 target
			y := cnt[i+1]
			if 0 < y && y < target { // 只有当 y 需要变大时，才去执行第三种操作
				if x > target { // x 变成 target
					f[i] = min(f[i], f[i+2]+max(x-target, target-y))
				} else { // x 变成 0
					f[i] = min(f[i], f[i+2]+max(x, target-y))
				}
			}
		}
		ans = min(ans, f[0])
	}
	return ans
}

func abs(x int) int { if x < 0 { return -x }; return x }

func makeStringGoodAC(s string) int {
	cnt := [26]int{}
	for _, b := range s {
		cnt[b-'a']++
	}
	m := slices.Max(cnt[:])

	ans := len(s) // target = 0 时的答案
	f := [27]int{}
	for target := 1; target <= m; target++ {
		f[25] = min(cnt[25], abs(cnt[25]-target))
		for i := 24; i >= 0; i-- {
			x := cnt[i]
			if x == 0 {
				f[i] = f[i+1]
				continue
			}
			// 单独操作 x（变成 target 或 0）
			f[i] = f[i+1] + min(x, abs(x-target))
			// x 变成 target 或 0，y 变成 target
			y := cnt[i+1]
			if 0 < y && y < target { // 只有当 y 需要变大时，才去执行第三种操作
				if x > target { // x 变成 target
					f[i] = min(f[i], f[i+2]+max(x-target, target-y))
				} else { // x 变成 0
					f[i] = min(f[i], f[i+2]+max(x, target-y))
				}
			}
		}
		ans = min(ans, f[0])
	}
	return ans
}

func makeStringGood2(s string) int {
	n := len(s)
	cnt := [26]int{}
	for _, b := range s {
		cnt[b-'a']++
	}
	mx := slices.Max(cnt[:])

	ans := n
	for target := 0; target <= mx; target++ {
		calcOp := func(v int) int { return min(v, abs(target-v)) }
		memo := [26]int{}
		for i := range memo {
			memo[i] = -1
		}
		var dfs func(int) int
		dfs = func(i int) (res int) {
			if i >= 26 {
				return
			}
			p := &memo[i]
			if *p != -1 {
				return *p
			}
			defer func() { *p = res }()
			x := cnt[i]
			if x == 0 {
				return dfs(i + 1)
			}
			if i == 25 {
				return dfs(i+1) + calcOp(x)
			}
			y := cnt[i+1]
			mn := calcOp(x) + calcOp(y)
			// 只有当 y 需要变大时，才去执行第三种操作
			if y < target {
				if x > target { // x 夹带着第三种操作，变成 target
					mn = min(mn, max(x-target, target-y))
				} else { // x 夹带着第三种操作，变成 0
					mn = min(mn, max(x, target-y))
				}
			}
			return min(dfs(i+1)+calcOp(x), dfs(i+2)+mn)
		}
		ans = min(ans, dfs(0))
	}
	return ans
}
```

### Rust

> 源码：[3389 Minimum Operations to Make Character Frequencies Equal.rs](./3389%20Minimum%20Operations%20to%20Make%20Character%20Frequencies%20Equal.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-operations-to-make-character-frequencies-equal/description/

impl Solution {
    pub fn make_string_good(s: String) -> i32 {
        let mut cnt = [0i32; 26];
        for b in s.bytes() {
            cnt[(b - b'a') as usize] += 1;
        }

        let mut targets = Vec::with_capacity(105);
        targets.push(cnt[0]);
        for i in 1..26 {
            let (x, y) = (cnt[i - 1], cnt[i]);
            targets.push(y);
            targets.push(x + y);
            targets.push((x + y) / 2);
            targets.push((x + y + 1) / 2);
        }
        targets.sort_unstable();
        targets.dedup();

        let mut ans = s.len() as i32;
        let mut f = [0i32; 27];
        for target in targets {
            f[25] = cnt[25].min((cnt[25] - target).abs());
            for i in (0..25).rev() {
                let x = cnt[i];
                if x == 0 {
                    f[i] = f[i + 1];
                    continue;
                }
                let mut best = f[i + 1] + x.min((x - target).abs());
                let y = cnt[i + 1];
                if y > 0 && y < target {
                    if x > target {
                        best = best.min(f[i + 2] + (x - target).max(target - y));
                    } else {
                        best = best.min(f[i + 2] + x.max(target - y));
                    }
                }
                f[i] = best;
            }
            ans = ans.min(f[0]);
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- Go 题解实现参考自 [EndlessCheng/codeforces-go](https://github.com/EndlessCheng/codeforces-go)。
- 题目来源：[力扣中文 #3389](https://leetcode.cn/problems/minimum-operations-to-make-character-frequencies-equal/description/) · [LeetCode #3389](https://leetcode.com/problems/minimum-operations-to-make-character-frequencies-equal/description/)。
