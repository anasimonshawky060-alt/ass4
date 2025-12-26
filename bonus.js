var longestCommonPrefix = function (strs) {
  if (strs.length === 0)
     return "";

  let x = strs[0];

  for (let i = 1; i < strs.length; i++) {
    while (!strs[i].startsWith(x)) {
      x = x.slice(0, -1);
      if (x === "") 
        return "";
    }
  }

  return ;
};