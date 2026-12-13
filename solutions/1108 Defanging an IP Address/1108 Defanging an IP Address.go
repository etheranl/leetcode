// @desc see:https://leetcode.com/problems/defanging-an-ip-address/description/

func defangIPaddr(address string) string {
	return strings.Replace(address, ".", "[.]", -1)
}
