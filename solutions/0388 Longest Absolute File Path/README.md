# [388. 文件的最长绝对路径 (Longest Absolute File Path)](https://leetcode.cn/problems/longest-absolute-file-path/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`栈`、`深度优先搜索`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/longest-absolute-file-path/description/) · [LeetCode 英文题面](https://leetcode.com/problems/longest-absolute-file-path/description/) | 源码：[JavaScript](./388%20Longest%20Absolute%20File%20Path.js) · [Go](./388%20Longest%20Absolute%20File%20Path.go) · [Rust](./388%20Longest%20Absolute%20File%20Path.rs)

## 题目描述

<p>假设有一个同时存储文件和目录的文件系统。下图展示了文件系统的一个示例：</p>

<p><img alt="" src="./images/mdir.jpg" style="height: 142px; width: 300px;" /></p>

<p>这里将 <code>dir</code> 作为根目录中的唯一目录。<code>dir</code> 包含两个子目录 <code>subdir1</code> 和 <code>subdir2</code> 。<code>subdir1</code> 包含文件 <code>file1.ext</code> 和子目录 <code>subsubdir1</code>；<code>subdir2</code> 包含子目录 <code>subsubdir2</code>，该子目录下包含文件 <code>file2.ext</code> 。</p>

<p>在文本格式中，如下所示(⟶表示制表符)：</p>

<pre>
dir
⟶ subdir1
⟶ ⟶ file1.ext
⟶ ⟶ subsubdir1
⟶ subdir2
⟶ ⟶ subsubdir2
⟶ ⟶ ⟶ file2.ext
</pre>

<p>如果是代码表示，上面的文件系统可以写为 <code>"dir\n\tsubdir1\n\t\tfile1.ext\n\t\tsubsubdir1\n\tsubdir2\n\t\tsubsubdir2\n\t\t\tfile2.ext"</code> 。<code>'\n'</code> 和 <code>'\t'</code> 分别是换行符和制表符。</p>

<p>文件系统中的每个文件和文件夹都有一个唯一的 <strong>绝对路径</strong> ，即必须打开才能到达文件/目录所在位置的目录顺序，所有路径用 <code>'/'</code> 连接。上面例子中，指向 <code>file2.ext</code> 的 <strong>绝对路径</strong> 是 <code>"dir/subdir2/subsubdir2/file2.ext"</code> 。每个目录名由字母、数字和/或空格组成，每个文件名遵循 <code>name.extension</code> 的格式，其中<meta charset="UTF-8" />&nbsp;<code>name</code>&nbsp;和<meta charset="UTF-8" />&nbsp;<code>extension</code>由字母、数字和/或空格组成。</p>

<p>给定一个以上述格式表示文件系统的字符串 <code>input</code> ，返回文件系统中&nbsp;<em>指向&nbsp;<strong>文件</strong>&nbsp;的 <strong>最长绝对路径</strong> 的长度</em>&nbsp;。 如果系统中没有文件，返回&nbsp;<code>0</code>。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/dir1.jpg" style="height: 101px; width: 200px;" />
<pre>
<strong>输入：</strong>input = "dir\n\tsubdir1\n\tsubdir2\n\t\tfile.ext"
<strong>输出：</strong>20
<strong>解释：</strong>只有一个文件，绝对路径为 "dir/subdir2/file.ext" ，路径长度 20
</pre>

<p><strong>示例 2：</strong></p>
<img alt="" src="./images/dir2.jpg" style="height: 151px; width: 300px;" />
<pre>
<strong>输入：</strong>input = "dir\n\tsubdir1\n\t\tfile1.ext\n\t\tsubsubdir1\n\tsubdir2\n\t\tsubsubdir2\n\t\t\tfile2.ext"
<strong>输出：</strong>32
<strong>解释：</strong>存在两个文件：
"dir/subdir1/file1.ext" ，路径长度 21
"dir/subdir2/subsubdir2/file2.ext" ，路径长度 32
返回 32 ，因为这是最长的路径</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>input = "a"
<strong>输出：</strong>0
<strong>解释：</strong>不存在任何文件</pre>

<p><strong>示例 4：</strong></p>

<pre>
<strong>输入：</strong>input = "file1.txt\nfile2.txt\nlongfile.txt"
<strong>输出：</strong>12
<strong>解释：</strong>根目录下有 3 个文件。
因为根目录中任何东西的绝对路径只是名称本身，所以答案是 "longfile.txt" ，路径长度为 12
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= input.length &lt;= 10<sup>4</sup></code></li>
	<li><code>input</code> 可能包含小写或大写的英文字母，一个换行符 <code>'\n'</code>，一个制表符 <code>'\t'</code>，一个点 <code>'.'</code>，一个空格 <code>' '</code>，和数字。</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 由制表符表示的目录树求最长文件绝对路径。按行模拟进目录即可，无需建整棵树。
>
> 栈保存各层目录路径长度。当前缩进浅于栈则弹出。非文件则压入「父长度+1+本名」；文件则用该长度更新答案。点号判定文件。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> A tab-indented tree; find the longest absolute file path. Simulating `cd` by line avoids building the tree.
>
> A stack stores path lengths per depth. Pop while the indent is shallower. A directory pushes parent length plus one plus its name; a file updates the answer. A dot marks a file.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入目录结构文本 input"]) --> A["初始化各层前缀长度栈 lengths = [0]"]
    A --> B["按换行符逐行读取并由制表符数量确定 depth"]
    B --> C["去掉前导制表符得到当前项名称 name"]
    C --> D{"name 中是否包含小数点?"}
    D -->|"是"| E["用 lengths[depth] + name.length 更新最长文件路径"]
    D -->|"否"| F["更新下一层目录前缀 lengths[depth + 1]"]
    E --> B
    F --> B
    B --> Z(["遍历结束返回最长文件绝对路径长度"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[388 Longest Absolute File Path.js](./388%20Longest%20Absolute%20File%20Path.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/longest-absolute-file-path/description/
 */

/**
 * @param {string} input
 * @return {number}
 */
var lengthLongestPath = function (input) {
  const lengths = [0];
  let best = 0;
  for (const line of input.split('\n')) {
    const depth = line.lastIndexOf('\t') + 1, name = line.slice(depth);
    if (name.includes('.')) best = Math.max(best, lengths[depth] + name.length);
    else lengths[depth + 1] = lengths[depth] + name.length + 1;
  }
  return best;
};
```

### Go

> 源码：[388 Longest Absolute File Path.go](./388%20Longest%20Absolute%20File%20Path.go)

```go
// @desc see:https://leetcode.com/problems/longest-absolute-file-path/description/

func lengthLongestPath(input string) int {
	i, n := 0, len(input)
	ans := 0
	var stk []int
	for i < n {
		ident := 0
		for ; input[i] == '\t'; i++ {
			ident++
		}

		cur, isFile := 0, false
		for ; i < n && input[i] != '\n'; i++ {
			cur++
			if input[i] == '.' {
				isFile = true
			}
		}
		i++

		// popd
		for len(stk) > 0 && len(stk) > ident {
			stk = stk[:len(stk)-1]
		}

		if len(stk) > 0 {
			cur += stk[len(stk)-1] + 1
		}

		// pushd
		if !isFile {
			stk = append(stk, cur)
			continue
		}

		ans = max(ans, cur)
	}
	return ans
}
```

### Rust

> 源码：[388 Longest Absolute File Path.rs](./388%20Longest%20Absolute%20File%20Path.rs)

```rust
// @desc see:https://leetcode.com/problems/longest-absolute-file-path/description/

impl Solution {
    pub fn length_longest_path(input: String) -> i32 {
        let mut result = 0;
        let mut lengths = vec![0];

        for line in input.lines() {
            let name = line.trim_start_matches('\t');
            let depth = line.len() - name.len();

            if name.contains('.') {
                result = result.max(lengths[depth] + name.len());
            } else {
                let length = lengths[depth] + name.len() + 1;

                if let Some(slot) = lengths.get_mut(depth + 1) {
                    *slot = length;
                } else {
                    lengths.push(length);
                }
            }
        }

        result as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #388](https://leetcode.cn/problems/longest-absolute-file-path/description/) · [LeetCode #388](https://leetcode.com/problems/longest-absolute-file-path/description/)。
