# [3998. 使用子序列排序转换二进制字符串 (Transform Binary String Using Subsequence Sort)](https://leetcode.cn/problems/transform-binary-string-using-subsequence-sort/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`Algorithms`
>
> [力扣中文题面](https://leetcode.cn/problems/transform-binary-string-using-subsequence-sort/description/) · [LeetCode 英文题面](https://leetcode.com/problems/transform-binary-string-using-subsequence-sort/description/) | 源码：[JavaScript](./3998%20Transform%20Binary%20String%20Using%20Subsequence%20Sort.js) · [Go](./3998%20Transform%20Binary%20String%20Using%20Subsequence%20Sort.go) · [Rust](./3998%20Transform%20Binary%20String%20Using%20Subsequence%20Sort.rs)

## 题目描述

<p>给你一个二进制字符串 <code>s</code>。</p>

<p>另给定一个字符串数组 <code>strs</code>，其中每个 <code>strs[i]</code> 的长度都与 <code>s</code> <strong>相同</strong>，并且仅由字符 <code>'0'</code>、<code>'1'</code> 和 <code>'?'</code> 组成。每个 <code>'?'</code> 都可以替换为 <code>'0'</code> 或 <code>'1'</code>。</p>

<p>你可以执行以下操作任意次（也可以不执行）：</p>

<ul>
	<li>选择 <code>s</code> 的任意一个<strong>&nbsp;子序列</strong> <code>sub</code>。</li>
	<li>将 <code>sub</code> 按<strong>&nbsp;非递减</strong>&nbsp;顺序排序。</li>
	<li>用排序后的 <code>sub</code> 替换 <code>s</code> 中被选中的&nbsp;<strong>子序列</strong>，其余字符保持不变。</li>
</ul>

<p>返回一个布尔数组 <code>ans</code>。如果可以将 <code>strs[i]</code> 中的所有 <code>'?'</code> 替换为 <code>'0'</code> 或 <code>'1'</code>，并使用上述操作将 <code>s</code> 转换为替换后的字符串，则 <code>ans[i]</code> 为 <code>true</code>；否则为 <code>false</code>。</p>

<p><strong>子序列</strong>&nbsp;是指通过删除一个序列中的某些元素或不删除任何元素，并且不改变剩余元素相对顺序后得到的序列。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "101", strs = ["1?1","0?1","0?0"]</span></p>

<p><strong>输出：</strong> <span class="example-io">[true,true,false]</span></p>

<p><strong>解释：</strong></p>

<table style="border: 1px solid black;">
	<tbody>
		<tr>
			<th style="border: 1px solid black;"><code>i</code></th>
			<th style="border: 1px solid black;"><code>strs[i]</code></th>
			<th style="border: 1px solid black;">替换方式</th>
			<th style="border: 1px solid black;">替换后的 <code>strs[i]</code></th>
			<th style="border: 1px solid black;">操作</th>
			<th style="border: 1px solid black;">结果</th>
		</tr>
		<tr>
			<td style="border: 1px solid black;">0</td>
			<td style="border: 1px solid black;"><code>"1?1"</code></td>
			<td style="border: 1px solid black;"><code>? → 0</code></td>
			<td style="border: 1px solid black;"><code>"101"</code></td>
			<td style="border: 1px solid black;">与 <code>s</code> 相同。</td>
			<td style="border: 1px solid black;"><code>true</code></td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;"><code>"0?1"</code></td>
			<td style="border: 1px solid black;"><code>? → 1</code></td>
			<td style="border: 1px solid black;"><code>"011"</code></td>
			<td style="border: 1px solid black;">选择 <code>s</code> 中下标为 <code>[0..2]</code> 的子序列，得到 <code>"101"</code>。<br />
			将 <code>"101"</code> 排序后得到 <code>"011" = strs[i]</code>。</td>
			<td style="border: 1px solid black;"><code>true</code></td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;"><code>"0?0"</code></td>
			<td style="border: 1px solid black;"><code>? → 0</code> 或 <code>1</code></td>
			<td style="border: 1px solid black;"><code>"000"</code> 或 <code>"010"</code></td>
			<td style="border: 1px solid black;">无法实现。</td>
			<td style="border: 1px solid black;"><code>false</code></td>
		</tr>
	</tbody>
</table>

<p>因此，<code>ans = [true, true, false]</code>。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "1100", strs = ["0011","11?1","1?1?"]</span></p>

<p><strong>输出：</strong> <span class="example-io">[true,false,true]</span></p>

<p><strong>解释：</strong></p>

<table style="border: 1px solid black;">
	<tbody>
		<tr>
			<th style="border: 1px solid black;"><code>i</code></th>
			<th style="border: 1px solid black;"><code>strs[i]</code></th>
			<th style="border: 1px solid black;">替换方式</th>
			<th style="border: 1px solid black;">替换后的 <code>strs[i]</code></th>
			<th style="border: 1px solid black;">操作</th>
			<th style="border: 1px solid black;">结果</th>
		</tr>
		<tr>
			<td style="border: 1px solid black;">0</td>
			<td style="border: 1px solid black;"><code>"0011"</code></td>
			<td style="border: 1px solid black;">-</td>
			<td style="border: 1px solid black;"><code>"0011"</code></td>
			<td style="border: 1px solid black;">选择 <code>s</code> 中下标为 <code>[0..3]</code> 的子序列，得到 <code>"1100"</code>。<br />
			将 <code>"1100"</code> 排序后得到 <code>"0011" = strs[i]</code>。</td>
			<td style="border: 1px solid black;"><code>true</code></td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;"><code>"11?1"</code></td>
			<td style="border: 1px solid black;"><code>? → 0</code></td>
			<td style="border: 1px solid black;"><code>"1101"</code></td>
			<td style="border: 1px solid black;">无法实现。</td>
			<td style="border: 1px solid black;"><code>false</code></td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;"><code>"1?1?"</code></td>
			<td style="border: 1px solid black;">第一个 <code>? → 0</code><br />
			第二个 <code>? → 0</code></td>
			<td style="border: 1px solid black;"><code>"1010"</code></td>
			<td style="border: 1px solid black;">选择 <code>s</code> 中下标为 <code>[1, 2]</code> 的子序列，得到 <code>"10"</code>。<br />
			将 <code>"10"</code> 排序后得到 <code>"01"</code>，因此 <code>s = "1<u>01</u>0"</code>。</td>
			<td style="border: 1px solid black;"><code>true</code></td>
		</tr>
	</tbody>
</table>

<p>因此，<code>ans = [true, false, true]</code>。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "1010", strs = ["0011"]</span></p>

<p><strong>输出：</strong> <span class="example-io">[true]</span></p>

<p><strong>解释：</strong></p>

<table style="border: 1px solid black;">
	<tbody>
		<tr>
			<th style="border: 1px solid black;"><code>i</code></th>
			<th style="border: 1px solid black;"><code>strs[i]</code></th>
			<th style="border: 1px solid black;">替换方式</th>
			<th style="border: 1px solid black;">替换后的 <code>strs[i]</code></th>
			<th style="border: 1px solid black;">操作</th>
			<th style="border: 1px solid black;">结果</th>
		</tr>
		<tr>
			<td style="border: 1px solid black;">0</td>
			<td style="border: 1px solid black;"><code>"0011"</code></td>
			<td style="border: 1px solid black;">-</td>
			<td style="border: 1px solid black;"><code>"0011"</code></td>
			<td style="border: 1px solid black;">选择 <code>s</code> 中下标为 <code>[0, 2, 3]</code> 的子序列，得到 <code>"110"</code>。<br />
			将 <code>"110"</code> 排序后得到 <code>"011"</code>，因此 <code>s = "0<u>0</u>11" = strs[i]</code>。</td>
			<td style="border: 1px solid black;"><code>true</code></td>
		</tr>
	</tbody>
</table>

<p>因此，<code>ans = [true]</code>。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n == s.length &lt;= 2000</code></li>
	<li><code>s[i]</code> 为 <code>'0'</code> 或 <code>'1'</code>。</li>
	<li><code>1 &lt;= strs.length &lt;= 2000</code></li>
	<li><code>strs[i].length == n</code></li>
	<li><code>strs[i]</code> 仅由 <code>'0'</code>、<code>'1'</code> 和 <code>'?'</code> 组成。</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 子序列排序只能把所选位置变成非降的 $0$、 $1$，等价于在这些位置上把 $0$ 尽量左移。目标串中的 `?` 可任填，故对每个模式判断是否存在一种填法，使 $s$ 能通过若干次「把一些 $1$ 右移过 $0$」变成它。
>
> $0$ 的个数必须匹配（`?` 灵活），且 $s$ 中每个 $1$ 的位置不能比目标中对应 $1$ 更靠右到无法通过左移 $0$ 调整。仓库中该题尚无实现代码，思考止于「子序列排序 = 0 左移，再与模式匹配」。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Sorting a subsequence of a binary string only left-shifts $0$s among the chosen positions. A `?` in the pattern is free, so each pattern is feasible iff some filling can be reached by repeatedly left-shifting $0$s in $s$.
>
> The number of $0$s must match (with `?` flexible), and no $1$ in $s$ may sit too far right of its counterpart. This directory has no implemented solution yet; the walkthrough stops at “subsequence sort = move zeros left, then match the pattern”.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 s 与模式列表 strs"]) --> A["预处理 s 的前缀 1 个数 prefix 与总数 total"]
    A --> B{"遍历每个模式串 t?"}
    B -->|"否"| Z(["返回布尔结果数组 result"])
    B -->|"是"| C["初始化合法 1 计数区间 left = 0, right = 0"]
    C --> D["按位更新 left 与 min(right + 非0增量, prefix[j+1])"]
    D --> E{"未出现 left 大于 right 且 left ≤ total ≤ right?"}
    E -->|"是"| F["记录 result[i] = true"]
    E -->|"否"| G["记录 result[i] = false"]
    F --> B
    G --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3998 Transform Binary String Using Subsequence Sort.js](./3998%20Transform%20Binary%20String%20Using%20Subsequence%20Sort.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/transform-binary-string-using-subsequence-sort/description/
 */

/**
 * @param {string} s
 * @param {string[]} strs
 * @return {boolean[]}
 */
var transformStr = function(s, strs) {
    const n = s.length;
    const prefix = new Int32Array(n + 1);
    for (let i = 0; i < n; i++) {
        prefix[i + 1] = prefix[i] + (s.charCodeAt(i) === 49 ? 1 : 0);
    }
    const total = prefix[n];
    const result = new Array(strs.length);
    for (let i = 0; i < strs.length; i++) {
        const t = strs[i];
        let left = 0;
        let right = 0;
        for (let j = 0; j < n; j++) {
            const ch = t.charCodeAt(j);
            if (ch === 49) left++;
            const nr = right + (ch !== 48 ? 1 : 0);
            right = nr < prefix[j + 1] ? nr : prefix[j + 1];
            if (left > right) break;
        }
        result[i] = left <= total && total <= right;
    }
    return result;
};
```

### Go

> 源码：[3998 Transform Binary String Using Subsequence Sort.go](./3998%20Transform%20Binary%20String%20Using%20Subsequence%20Sort.go)

```go
// @desc see:https://leetcode.com/problems/transform-binary-string-using-subsequence-sort/description/

import "strings"
func transformStr1(s string, strs []string) []bool {
	total0 := strings.Count(s, "0")
	ans := make([]bool, len(strs))

next:
	for idx, str := range strs {
		cnt0 := strings.Count(str, "0")
		cntQ := strings.Count(str, "?")
		// str 中的 '0' 的个数在闭区间 [cnt0, cnt0+cntQ] 中，total0 必须在这个范围内
		if total0 < cnt0 || total0 > cnt0+cntQ {
			continue
		}

		// 把前 total0-cnt0 个 '?' 改成 '0'
		t := []byte(str)
		for i, ch := range t {
			if cnt0 == total0 {
				break
			}
			if ch == '?' {
				t[i] = '0'
				cnt0++
			}
		}

		// 判断能否把 s 变成 t
		i, j := 0, 0
		for range total0 {
			// 找下一个 s[i] = '0'
			for s[i] != '0' {
				i++
			}

			// 找下一个 t[j] = '0'
			for t[j] != '0' {
				j++
			}

			// s 中的 '0' 无法右移，所以无法把 s 变成 t
			if i < j {
				continue next
			}

			i++
			j++
		}

		ans[idx] = true
	}

	return ans
}

func transformStr2(s string, strs []string) []bool {
	total0 := strings.Count(s, "0")
	ans := make([]bool, len(strs))

next:
	for idx, t := range strs {
		cnt0 := strings.Count(t, "0")
		cntQ := strings.Count(t, "?")
		// str 中的 '0' 的个数在闭区间 [cnt0, cnt0+cntQ] 中，total0 必须在这个范围内
		if total0 < cnt0 || total0 > cnt0+cntQ {
			continue
		}

		// 判断能否把 s 变成 t
		i, j := 0, 0
		for range total0 {
			// 找下一个 s[i] = '0'
			for s[i] != '0' {
				i++
			}

			// 找下一个 t[j] = '0'
			for t[j] == '1' || t[j] == '?' && cnt0 == total0 {
				j++
			}

			// s 中的 '0' 无法右移，所以无法把 s 变成 t
			if i < j {
				continue next
			}

			if t[j] == '?' {
				cnt0++
			}

			i++
			j++
		}

		ans[idx] = true
	}

	return ans
}

func transformStr(s string, strs []string) []bool {
	total0 := strings.Count(s, "0")
	ans := make([]bool, len(strs))

next:
	for idx, t := range strs {
		cnt0 := strings.Count(t, "0")
		cntQ := strings.Count(t, "?")
		// str 中的 '0' 的个数在闭区间 [cnt0, cnt0+cntQ] 中，total0 必须在这个范围内
		if total0 < cnt0 || total0 > cnt0+cntQ {
			continue
		}

		// 判断能否把 s 变成 t
		cntS1, cntT1 := 0, 0
		for i, x := range s {
			y := t[i]
			if y == '?' {
				if cnt0 < total0 {
					y = '0'
					cnt0++
				} else {
					y = '1'
				}
			}
			cntS1 += int(x - '0')
			cntT1 += int(y - '0')
			if cntS1 < cntT1 {
				continue next
			}
		}

		ans[idx] = true
	}

	return ans
}
```

### Rust

> 源码：[3998 Transform Binary String Using Subsequence Sort.rs](./3998%20Transform%20Binary%20String%20Using%20Subsequence%20Sort.rs)

```rust
// @desc see:https://leetcode.com/problems/transform-binary-string-using-subsequence-sort/description/

impl Solution {
    pub fn transform_str(s: String, strs: Vec<String>) -> Vec<bool> {
        let sb = s.as_bytes();
        let total0 = sb.iter().filter(|&&b| b == b'0').count();
        let mut ans = vec![false; strs.len()];

        'next: for (idx, t) in strs.iter().enumerate() {
            let tb = t.as_bytes();
            let mut cnt0 = tb.iter().filter(|&&b| b == b'0').count();
            let cnt_q = tb.iter().filter(|&&b| b == b'?').count();
            if total0 < cnt0 || total0 > cnt0 + cnt_q {
                continue;
            }

            let (mut cnt_s1, mut cnt_t1) = (0usize, 0usize);
            for (&x, &orig_y) in sb.iter().zip(tb.iter()) {
                let y = if orig_y == b'?' {
                    if cnt0 < total0 {
                        cnt0 += 1;
                        b'0'
                    } else {
                        b'1'
                    }
                } else {
                    orig_y
                };
                cnt_s1 += (x - b'0') as usize;
                cnt_t1 += (y - b'0') as usize;
                if cnt_s1 < cnt_t1 {
                    continue 'next;
                }
            }
            ans[idx] = true;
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
- 题目来源：[力扣中文 #3998](https://leetcode.cn/problems/transform-binary-string-using-subsequence-sort/description/) · [LeetCode #3998](https://leetcode.com/problems/transform-binary-string-using-subsequence-sort/description/)。
