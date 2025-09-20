const form: HTMLFormElement = document.querySelector("form") as HTMLFormElement;
const inp1: HTMLInputElement = document.querySelector(
  "#inp1"
) as HTMLInputElement;
const inp2: HTMLInputElement = document.querySelector(
  "#inp2"
) as HTMLInputElement;

function calc(boy: number, vazn: number) {
  const boy2: number = boy / 100;
  const boy3: number = boy2 * boy2;
  return vazn / boy3;
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const boy: number = parseFloat(inp1.value);
  const vazn: number = parseInt(inp2.value);
  const bmi: number = Number(calc(boy, vazn).toFixed(1));
  if (bmi <= 18.5) {
    console.log("underweight");
  }
});
