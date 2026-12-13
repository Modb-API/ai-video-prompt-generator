"use strict";
const $ = (id) => document.getElementById(id),
  form = document.querySelector("form"),
  inputs = [...form.querySelectorAll("input,textarea,select")];
const json = (obj) => JSON.stringify(obj, null, 2);
function validModel(model) {
  if (!/^[a-zA-Z0-9][a-zA-Z0-9._/-]{0,149}$/.test(model))
    throw Error("请核对模型 ID。");
}
let sequence = 0;

async function compute([a, b, c, d, e, f, g, h, i]) {
  const shots = d.split("\n").map((l) => l.split("|").map((x) => x.trim()));
  if (
    shots.some(
      (x) =>
        x.length !== 4 ||
        x.some((y) => !y) ||
        !/^\d{1,4}$/.test(x[0]) ||
        +x[0] <= 0,
    )
  )
    throw Error("每行需要 1–9999 的整数权重、景别、运镜与动作。");
  const total = shots.reduce((v, s) => v + Number(s[0]), 0);
  let pos = 0,
    sum = 0;
  const script = shots.map(([w, lens, move, action], i) => {
    sum += +w;
    const end = Math.round((b * sum) / total);
    if (end <= pos) throw Error("镜头不足一秒，请增加时长或调整权重。");
    const line = `${pos}–${end}s · ${lens} / ${move}\n${action}`;
    pos = end;
    return line;
  });
  return [
    `${shots.length} 镜 · ${b}s · ${c}`,
    a +
      "\n\n" +
      script.join("\n\n") +
      "\n\n连续性：保持主体外观、光源方向与上一镜结束姿势。",
  ];
}
async function render() {
  const run = ++sequence;
  $("status").textContent = "";
  try {
    if (
      !form.checkValidity() ||
      inputs.some((x) => x.required && x.type === "textarea" && !x.value.trim())
    )
      throw Error("请填写必填项，并检查数字范围。");
    const [title, result, note = ""] = await compute(
      inputs.map((x) => (x.type === "number" ? x.valueAsNumber : x.value)),
    );
    if (run !== sequence) return;
    $("headline").textContent = title;
    $("output").textContent = result;
    $("tip").textContent = note;
    $("copy").disabled = false;
  } catch (error) {
    if (run !== sequence) return;
    $("headline").textContent = "请检查输入";
    $("output").textContent = error.message;
    $("tip").textContent = "";
    $("copy").disabled = true;
  }
}
form.addEventListener("input", render);
form.addEventListener("reset", () => queueMicrotask(render));
form.addEventListener("submit", (event) => event.preventDefault());
$("copy").onclick = async () => {
  try {
    await navigator.clipboard.writeText($("output").textContent);
    $("status").textContent = "已复制";
  } catch {
    const range = document.createRange();
    range.selectNodeContents($("output"));
    getSelection().removeAllRanges();
    getSelection().addRange(range);
    $("status").textContent = "已选中，请手动复制";
  }
};
render();
