const params = new URLSearchParams(window.location.search);
const tab = params.get("tab") || "指定なし";
const rawHashValue = window.location.hash.slice(1);
const decodeHashValue = (value) => {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
};
const hashValue = rawHashValue ? decodeHashValue(rawHashValue) : "指定なし";

const searchOutput = document.getElementById("search-output");
const hashOutput = document.getElementById("hash-output");

// 安全: textContent は文字列を HTML として解釈しない。
// なぜ安全か: <img> や <svg> が DOM ノードとして生成されず、単なる文字列として表示される。
// 補足: HTML を組み立てたい場合も、createElement と append で安全に部品を作る。
searchOutput.textContent = `現在の tab は ${tab} です`;
hashOutput.textContent = `現在の hash は ${hashValue} です`;
