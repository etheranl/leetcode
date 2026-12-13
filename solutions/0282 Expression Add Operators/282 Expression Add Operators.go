// @desc see:https://leetcode.com/problems/expression-add-operators/description/

func addOperators(num string, target int) []string {
	var result []string
	target64 := int64(target)
	var dfs func(index int, expr string, value, last int64)
	dfs = func(index int, expr string, value, last int64) {
		if index == len(num) {
			if value == target64 {
				result = append(result, expr)
			}
			return
		}
		var cur int64
		for end := index + 1; end <= len(num); end++ {
			if end > index+1 && num[index] == '0' {
				break
			}
			cur = cur*10 + int64(num[end-1]-'0')
			str := num[index:end]
			if index == 0 {
				dfs(end, str, cur, cur)
			} else {
				dfs(end, expr+"+"+str, value+cur, cur)
				dfs(end, expr+"-"+str, value-cur, -cur)
				dfs(end, expr+"*"+str, value-last+last*cur, last*cur)
			}
		}
	}
	dfs(0, "", 0, 0)
	return result
}
