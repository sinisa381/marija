export const filterIt = (array, value, key) => {
	return array.filter(key
		? a => a[key] === value
		: a => Object.keys(a).some(k => a[k] === value)
	);
}