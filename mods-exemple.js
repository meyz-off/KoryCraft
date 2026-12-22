export const name = "Mon premier mod";
export function activate(api) {
  api.notify("Mon mod est activé !");
  api.on("mine", ({ block }) => {
    if (block === "Pierre") api.addItem("Terre", 1);
  });
}
