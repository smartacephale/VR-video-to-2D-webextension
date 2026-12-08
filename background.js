const api = typeof browser !== "undefined" ? browser : chrome;

api.runtime.onMessage.addListener((msg, sender) => {
  if (!msg || typeof msg !== "object") return;
  if (
    msg.type === "vr2d-status" &&
    sender &&
    sender.tab &&
    typeof sender.tab.id === "number"
  ) {
    const key = `tabStatus:${sender.tab.id}`;
    api.storage.session?.set?.({ [key]: msg.payload }).catch(() => {});
  }
});
