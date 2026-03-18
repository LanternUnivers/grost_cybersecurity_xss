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
// 危険: ハッシュ値を decode してから innerHTML に入れると、
// %3Csvg...%3E のように URL エンコードされた文字列も HTML として解釈される。
// 本来どうすべきか: decode したとしても textContent へ入れる。
const hashValue = rawHashValue ? decodeHashValue(rawHashValue) : "指定なし";

const searchOutput = document.getElementById("search-output");
const hashOutput = document.getElementById("hash-output");

// 危険: URL から取った値を innerHTML にそのまま入れている。
// なぜ危険か: ブラウザが文字列を HTML として解釈し、イベント属性やタグが実行される。
// 本来どうすべきか: textContent や createElement など、HTML として解釈しない API を使う。
searchOutput.innerHTML = `現在の tab は ${tab} です`;
hashOutput.innerHTML = `現在の hash は ${hashValue} です`;
