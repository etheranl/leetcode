# [1604. 警告一小时内使用相同员工卡大于等于三次的人 (Alert Using Same Key-Card Three or More Times in a One Hour Period)](https://leetcode.cn/problems/alert-using-same-key-card-three-or-more-times-in-a-one-hour-period/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`字符串`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/alert-using-same-key-card-three-or-more-times-in-a-one-hour-period/description/) · [LeetCode 英文题面](https://leetcode.com/problems/alert-using-same-key-card-three-or-more-times-in-a-one-hour-period/description/) | 源码：[JavaScript](./1604%20Alert%20Using%20Same%20Key-Card%20Three%20or%20More%20Times%20in%20a%20One%20Hour%20Period.js) · [Go](./1604%20Alert%20Using%20Same%20Key-Card%20Three%20or%20More%20Times%20in%20a%20One%20Hour%20Period.go) · [Rust](./1604%20Alert%20Using%20Same%20Key-Card%20Three%20or%20More%20Times%20in%20a%20One%20Hour%20Period.rs)

## 题目描述

<p>力扣公司的员工都使用员工卡来开办公室的门。每当一个员工使用一次他的员工卡，安保系统会记录下员工的名字和使用时间。如果一个员工在一小时时间内使用员工卡的次数大于等于三次，这个系统会自动发布一个 <strong>警告</strong>&nbsp;。</p>

<p>给你字符串数组&nbsp;<code>keyName</code>&nbsp;和&nbsp;<code>keyTime</code> ，其中&nbsp;<code>[keyName[i], keyTime[i]]</code>&nbsp;对应一个人的名字和他在&nbsp;<strong>某一天</strong> 内使用员工卡的时间。</p>

<p>使用时间的格式是 <strong>24小时制</strong>&nbsp;，形如<strong>&nbsp;"HH:MM"</strong>&nbsp;，比方说&nbsp;<code>"23:51"</code> 和&nbsp;<code>"09:49"</code>&nbsp;。</p>

<p>请你返回去重后的收到系统警告的员工名字，将它们按 <strong>字典序</strong><strong>升序&nbsp;</strong>排序后返回。</p>

<p>请注意&nbsp;<code>"10:00"</code> - <code>"11:00"</code>&nbsp;视为一个小时时间范围内，而&nbsp;<code>"22:51"</code> - <code>"23:52"</code>&nbsp;不被视为一小时时间范围内。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>keyName = ["daniel","daniel","daniel","luis","luis","luis","luis"], keyTime = ["10:00","10:40","11:00","09:00","11:00","13:00","15:00"]
<strong>输出：</strong>["daniel"]
<strong>解释：</strong>"daniel" 在一小时内使用了 3 次员工卡（"10:00"，"10:40"，"11:00"）。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>keyName = ["alice","alice","alice","bob","bob","bob","bob"], keyTime = ["12:01","12:00","18:00","21:00","21:20","21:30","23:00"]
<strong>输出：</strong>["bob"]
<strong>解释：</strong>"bob" 在一小时内使用了 3 次员工卡（"21:00"，"21:20"，"21:30"）。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= keyName.length, keyTime.length &lt;= 10<sup>5</sup></code></li>
	<li><code>keyName.length == keyTime.length</code></li>
	<li><code>keyTime</code> 格式为&nbsp;<strong>"HH:MM"&nbsp;</strong>。</li>
	<li>保证&nbsp;<code>[keyName[i], keyTime[i]]</code>&nbsp;形成的二元对&nbsp;<strong>互不相同&nbsp;</strong>。</li>
	<li><code>1 &lt;= keyName[i].length &lt;= 10</code></li>
	<li><code>keyName[i]</code>&nbsp;只包含小写英文字母。</li>
</ul>

## 解题思路（中文）

### 方法一：哈希表 + 排序

> **思考**
>
> 记录数达 $10^5$，若对每名员工枚举所有长度为 $3$ 的时间三元组，在打卡集中时仍可能落到较大常数。题目要求的是「一小时内至少三次」，等价于排序后存在间隔至多为 $60$ 分钟的连续三次打卡。
>
> 按人聚合时间并把 $\texttt{HH:MM}$ 换成分钟数后排序，则只需检查 $ts[i+2]-ts[i] \le 60$。
>
> 哈希表 $d$ 收集每人的时间列表；次数不足三次者跳过，命中警报的姓名最后再按字典序排序。

我们先用哈希表 $d$ 记录每个员工的所有打卡时间。

然后遍历哈希表，对于每个员工，我们先判断员工的打卡次数是否大于等于 3，如果不是，则跳过该员工。否则，我们将该员工的所有打卡时间按照时间先后排序，然后遍历排序后的打卡时间，判断下标距离为 $2$ 的两个时间是否在同一小时内，如果是，则将该员工加入答案数组。

最后，将答案数组按照字典序排序，即可得到答案。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 是打卡记录的数量。

## Solution Explanation (English)

### Solution 1: Hash Table + Sorting

> **Thinking**
>
> At $10^5$ records, enumerating every triple per employee is heavier than needed. “Three uses in one hour” is equivalent, after sorting, to some three consecutive times spanning at most $60$ minutes.
>
> Group times by name, convert $\texttt{HH:MM}$ to minutes, sort, and test $ts[i+2]-ts[i] \le 60$.
>
> A hash table $d$ stores each person's times; skip anyone with fewer than three stamps, then sort the alerted names lexicographically.

First, we use a hash table $d$ to record all the clock-in times of each employee.

Then we traverse the hash table. For each employee, we first check whether the number of clock-in times is greater than or equal to 3. If not, we skip this employee. Otherwise, we sort all the clock-in times of this employee in chronological order, and then traverse the sorted clock-in times to check whether the two times at a distance of 2 indices are within the same hour. If so, we add this employee to the answer array.

Finally, we sort the answer array in lexicographical order to get the answer.

The time complexity is $O(n \log n)$, and the space complexity is $O(n)$, where $n$ is the number of clock-in records.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入员工名 keyName 与时间 keyTime"]) --> A["将 HH:MM 转为当日分钟数并按员工聚合到哈希表 d"]
    A --> B["遍历每位员工的时间列表 ts"]
    B --> C{"次数 ≥ 3?"}
    C -->|"否"| B
    C -->|"是"| D["升序排序 ts，检查是否存在 ts[i+2] - ts[i] ≤ 60"]
    D --> E{"存在一小时内 3 次打卡?"}
    E -->|"是"| F["将该员工加入警报名单"]
    E -->|"否"| B
    F -->|"处理完所有员工"| Z(["警报名单按字典序排序返回"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1604 Alert Using Same Key-Card Three or More Times in a One Hour Period.js](./1604%20Alert%20Using%20Same%20Key-Card%20Three%20or%20More%20Times%20in%20a%20One%20Hour%20Period.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/alert-using-same-key-card-three-or-more-times-in-a-one-hour-period/description/
 */

/**
 * @param {string[]} keyName
 * @param {string[]} keyTime
 * @return {string[]}
 */
function alertNames(keyName, keyTime) {
    const d = {};
    for(let i = 0; i < keyName.length; ++i){
        const name = keyName[i];
        const t = keyTime[i];
        const minutes = +t.slice(0, 2) * 60 + +t.slice(3);
        if (d[name] === undefined) {
            d[name] = [];
        }
        d[name].push(minutes);
    }
    const ans = [];
    for(const name in d){
        if (d.hasOwnProperty(name)) {
            const ts = d[name];
            if (ts.length > 2) {
                ts.sort((a, b)=>a - b);
                for(let i = 0; i < ts.length - 2; ++i){
                    if (ts[i + 2] - ts[i] <= 60) {
                        ans.push(name);
                        break;
                    }
                }
            }
        }
    }
    ans.sort();
    return ans;
}
```

### Go

> 源码：[1604 Alert Using Same Key-Card Three or More Times in a One Hour Period.go](./1604%20Alert%20Using%20Same%20Key-Card%20Three%20or%20More%20Times%20in%20a%20One%20Hour%20Period.go)

```go
// @desc see:https://leetcode.com/problems/alert-using-same-key-card-three-or-more-times-in-a-one-hour-period/description/

func alertNames(keyName []string, keyTime []string) (ans []string) {
	d := map[string][]int{}
	for i, name := range keyName {
		var a, b int
		fmt.Sscanf(keyTime[i], "%d:%d", &a, &b)
		t := a*60 + b
		d[name] = append(d[name], t)
	}
	for name, ts := range d {
		n := len(ts)
		if n > 2 {
			sort.Ints(ts)
			for i := 0; i < n-2; i++ {
				if ts[i+2]-ts[i] <= 60 {
					ans = append(ans, name)
					break
				}
			}
		}
	}
	sort.Strings(ans)
	return
}
```

### Rust

> 源码：[1604 Alert Using Same Key-Card Three or More Times in a One Hour Period.rs](./1604%20Alert%20Using%20Same%20Key-Card%20Three%20or%20More%20Times%20in%20a%20One%20Hour%20Period.rs)

```rust
// @desc see:https://leetcode.com/problems/alert-using-same-key-card-three-or-more-times-in-a-one-hour-period/description/

use std::collections::HashMap;

impl Solution {
    pub fn alert_names(key_name: Vec<String>, key_time: Vec<String>) -> Vec<String> {
        let mut workers = HashMap::<_, Vec<_>>::new();

        for (name, time) in key_name.into_iter().zip(key_time) {
            let [h0, h1, _, m0, m1] = time.as_bytes().try_into().ok().unwrap();
            let time = u16::from(h0) * 600 + u16::from(h1) * 60 + u16::from(m0) * 10 + u16::from(m1);

            workers
                .entry(name)
                .and_modify(|times| times.push(time))
                .or_insert_with(|| vec![time]);
        }

        let mut result = workers
            .into_iter()
            .filter_map(|(worker, mut times)| {
                times.sort_unstable();

                let mut start = 0;
                let mut count = 0;
                let mut i = 0;

                while let Some(&time) = times.get(i) {
                    count += 1;

                    let min_left_time = time - 60;

                    while times[start] < min_left_time {
                        start += 1;
                        count -= 1;
                    }

                    if count > 2 {
                        return Some(worker);
                    }

                    i += 1;
                }

                None
            })
            .collect::<Vec<_>>();

        result.sort_unstable();

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1604](https://leetcode.cn/problems/alert-using-same-key-card-three-or-more-times-in-a-one-hour-period/description/) · [LeetCode #1604](https://leetcode.com/problems/alert-using-same-key-card-three-or-more-times-in-a-one-hour-period/description/)。
